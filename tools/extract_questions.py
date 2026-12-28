#!/usr/bin/env python3
"""从《随堂测题目与答案汇总.docx》提取题库并生成 questions.js 与校验报告。

本脚本只依赖 Python 标准库（zipfile + ElementTree），不会修改源文档。

用法：
    python -I -X utf8 tools/extract_questions.py
    python -I -X utf8 tools/extract_questions.py "D:/path/to/题目.docx"
"""

from __future__ import annotations

import json
import re
import sys
import zipfile
from collections import Counter, OrderedDict
from datetime import date
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = Path(r"D:/cxdownload/随堂测/随堂测/随堂测题目与答案汇总.docx")
OUT_JS = ROOT / "questions.js"
OUT_REPORT = Path(__file__).resolve().parent / "extraction_report.txt"

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
NS = {"w": W[1:-1]}

QUESTION_RE = re.compile(r"^(\d+)\s*[\.、．]\s*(.*)$", re.S)
TYPE_HEADING_RE = re.compile(r"^[一二三四五六七八九十]+、\s*(单选题|多选题|判断题)")
OPTION_RE = re.compile(r"^([A-Z])\s*[\.、．]\s*(.*)$", re.S)
ANSWER_RE = re.compile(r"答案\s*[：:]\s*([^\n\r]+)")
EXPLANATION_RE = re.compile(r"解析\s*[：:]\s*(.*)", re.S)

TYPE_MAP = {"单选题": "single", "多选题": "multiple", "判断题": "judge"}
TYPE_LABELS = {"single": "单选题", "multiple": "多选题", "judge": "判断题"}

JUDGE_OPTIONS = [
    {"key": "√", "text": "正确"},
    {"key": "×", "text": "错误"},
]

# 原文档中解析的选项字母与题面错位（多由旧版选项顺序遗留），这里按题面做最小化校正。
# 只修正指代错误，不改变答案、知识点与解析主体；每条修订都会写入校验报告。
ADJUSTMENTS = {
    ("学习通测试卷", "single", 4): {
        "explanation": [
            (
                "A 是切比雪夫距离（p = ∞），B 是欧氏距离（p = 2）。",
                "A 是切比雪夫距离（p = ∞），C 是欧氏距离（p = 2）。",
            )
        ],
        "note": "解析中欧氏距离对应的选项字母 B 改为 C",
    },
    ("学习通测试卷", "single", 7): {
        "explanation": [
            (
                "A 未考虑相关性；C 的兰氏距离不考虑特征间相关性。",
                "A、B 均未考虑特征间的相关性，只有马氏距离通过协方差矩阵 Σ 处理特征相关性。",
            )
        ],
        "note": "解析中兰氏距离对应的选项字母 C 改为 B",
    },
    ("学习通测试卷", "single", 8): {
        "explanation": [
            (
                "D 的等式形式不是距离公理，只是三角不等式取等号的特例。",
                "A 的等式形式 d_ij = d_ik + d_kj 不是距离公理，只是三角不等式取等号的特例。",
            )
        ],
        "note": "解析中“可加性”对应的选项字母 D 改为 A",
    },
    ("学习通测试卷", "single", 9): {
        "explanation": [
            (
                "A 是穷举法的性质；D 描述的是智能优化方法（遗传、蚁群等）。",
                "A 描述的是智能优化方法（遗传、蚁群等），B 是穷举法的性质，D 为错误干扰项。",
            )
        ],
        "note": "解析中穷举法与智能优化方法对应的选项字母纠正为 B 与 A",
    },
    ("学习通测试卷", "single", 10): {
        "explanation": [
            (
                "B 是 KNN，C 是 C4.5，D 是随机森林。",
                "A 对应 KNN（Cover 和 Hart，1967），B 对应随机森林（Breiman），C 对应 C4.5（Quinlan）。",
            )
        ],
        "note": "解析中 KNN、随机森林、C4.5 对应的选项字母纠正为 A、B、C",
    },
    ("学习通测试卷", "single", 15): {
        "explanation": [
            (
                "B 描述的是特征变换/构造，C 是标准化，D 是样本筛选而非特征筛选。",
                "A 描述的是归一化（压缩到 [0,1]），B 描述的是特征变换/构造，D 是样本筛选而非特征筛选。",
            )
        ],
        "note": "解析中归一化、特征变换对应的选项字母纠正为 A、B",
    },
    ("学习通测试卷", "single", 17): {
        "explanation": [
            (
                "C、D 是对噪声的处理方式，会掩盖系统性问题。",
                "A、B、D 是对噪声的处理方式，会掩盖系统性问题。",
            )
        ],
        "note": "解析中“对噪声的处理方式”对应的选项字母纠正为 A、B、D",
    },
    ("学习通测试卷", "single", 18): {
        "explanation": [
            (
                "A 建中心化数据库，B 建虚拟数据库，D 是缩减数据规模，均不符。",
                "C 建中心化数据库，B 建虚拟数据库，D 是缩减数据规模，均不符。",
            )
        ],
        "note": "解析中“建中心化数据库”对应的选项字母 A 改为 C",
    },
    ("学习通测试卷", "single", 23): {
        "explanation": [
            (
                "A、B、D 恰好是其缺点（无显式学习、高维大样本计算复杂、不均衡时稀有类准确率低）。",
                "A、B、C 恰好是其缺点（无显式学习、高维大样本计算复杂、不均衡时稀有类准确率低）。",
            )
        ],
        "note": "解析中 KNN 缺点对应的选项字母 D 改为 C",
    },
    ("学习通测试卷", "single", 24): {
        "explanation": [
            (
                "D 是 ID3/C4.5 的特征使用限制；CART 中同一特征可多次使用（对应不同划分）。",
                "A 是 ID3/C4.5 的特征使用限制；CART 中同一特征可多次使用（对应不同划分）。",
            )
        ],
        "note": "解析中“同一特征最多使用一次”对应的选项字母 D 改为 A",
    },
    ("学习通测试卷", "single", 27): {
        "stem": [
            (
                "贝叶斯网络 B = 的两个组成部分是？",
                "贝叶斯网络 B = ⟨G, Θ⟩ 的两个组成部分是？",
            )
        ],
        "note": "恢复题干中被丢失的记号 ⟨G, Θ⟩",
    },
    ("学习通测试卷", "single", 28): {
        "explanation": [
            ("A 是普通线性回归的用途。", "B 是普通线性回归的用途。")
        ],
        "note": "解析中普通线性回归对应的选项字母 A 改为 B",
    },
    ("学习通测试卷", "multiple", 2): {
        "explanation": [
            (
                "D 错误：异常值（离群点）是与众不同的点",
                "C 错误：异常值（离群点）是与众不同的点",
            )
        ],
        "note": "解析中“噪声与异常值是同义词”对应的错误选项字母 D 改为 C",
    },
    ("学习通测试卷", "multiple", 3): {
        "explanation": [
            (
                "A–D 均为教材对两种剪枝方式及 REP 方法的准确描述。E 错误：REP 是最简单的后剪枝方法",
                "A、B、D、E 均为教材对两种剪枝方式及 REP 方法的准确描述。C 错误：REP 是最简单的后剪枝方法",
            )
        ],
        "note": "解析中正确/错误选项字母按题面对齐：A、B、D、E 正确，C 错误",
    },
    ("学习通测试卷", "multiple", 4): {
        "explanation": [
            (
                "E 错误，边界平滑程度随 K 增大而提高。",
                "A 错误，边界平滑程度随 K 增大而提高。",
            )
        ],
        "note": "解析中错误选项字母 E 改为 A",
    },
    ("学习通测试卷", "multiple", 6): {
        "explanation": [("故 E 错误——", "故 B 错误——")],
        "note": "解析中错误选项字母 E 改为 B",
    },
    ("学习通测试卷", "multiple", 7): {
        "explanation": [("E 错误。", "C 错误。")],
        "note": "解析中错误选项字母 E 改为 C",
    },
    ("学习通测试卷", "multiple", 9): {
        "explanation": [
            (
                "E 错误，方法选择应因地制宜，简单线性方法常常足够。",
                "B 错误，方法选择应因地制宜，简单线性方法常常足够。",
            )
        ],
        "note": "解析中错误选项字母 E 改为 B",
    },
    ("学习通测试卷", "multiple", 10): {
        "explanation": [("D、E 为干扰项。", "B、D 为干扰项。")],
        "note": "解析中干扰项字母 D、E 改为 B、D（E 为正确选项）",
    },
}


class ExtractionError(RuntimeError):
    pass


def clean_text(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\r", "\n").replace("\xa0", " ")
    lines = [line.strip() for line in text.split("\n")]
    return "\n".join(lines).strip()


def para_text(paragraph: ET.Element) -> str:
    parts: list[str] = []
    for node in paragraph.iter():
        tag = node.tag.split("}")[-1]
        if tag == "t" and node.text:
            parts.append(node.text)
        elif tag == "tab":
            parts.append("\t")
        elif tag in ("br", "cr"):
            parts.append("\n")
    return "".join(parts)


def table_cells(table: ET.Element) -> list[str]:
    cells: list[str] = []
    for row in table.findall("w:tr", NS):
        for cell in row.findall("w:tc", NS):
            text = "\n".join(para_text(p) for p in cell.findall("w:p", NS))
            cells.append(clean_text(text))
    return cells


def read_body(source: Path) -> ET.Element:
    if not source.exists():
        raise ExtractionError(f"找不到源文档：{source}")
    try:
        with zipfile.ZipFile(source) as archive:
            xml = archive.read("word/document.xml")
    except (zipfile.BadZipFile, KeyError) as exc:
        raise ExtractionError(f"无法读取 docx 内容：{exc}") from exc
    root = ET.fromstring(xml)
    body = root.find("w:body", NS)
    if body is None:
        raise ExtractionError("docx 中缺少 word/document.xml 的 body")
    return body


def style_name(paragraph: ET.Element) -> str:
    ppr = paragraph.find("w:pPr", NS)
    if ppr is None:
        return ""
    style = ppr.find("w:pStyle", NS)
    if style is None:
        return ""
    return style.get(W + "val", "")


def parse_document(source: Path):
    body = read_body(source)
    front_matter: list[str] = []
    sections: "OrderedDict[str, dict]" = OrderedDict()
    questions: list[dict] = []
    warnings: list[str] = []

    section = ""
    qtype = ""
    current: dict | None = None

    def finalize_question(raw: dict) -> None:
        paras = raw["paras"]
        first = paras[0]
        match = QUESTION_RE.match(first)
        if not match:
            raise ExtractionError(f"题号解析失败：{first!r}")
        number = int(match.group(1))
        first_rest = clean_text(match.group(2))
        rest = [clean_text(p) for p in paras[1:] if clean_text(p)]

        topic = ""
        if (
            rest
            and len(first_rest) <= 32
            and "？" not in first_rest
            and "?" not in first_rest
            and rest[0].rstrip().endswith(("？", "?"))
        ):
            topic = first_rest
            stem = "\n".join(rest)
        else:
            stem = "\n".join([first_rest] + rest)

        raw_options = raw.get("options")
        raw_answer_text = raw.get("answer_text")
        if raw_answer_text is None:
            raise ExtractionError(
                f"缺少答案表：{raw['section']} / {TYPE_LABELS.get(raw['type'], raw['type'])} 第 {number} 题"
            )

        options: list[dict] = []
        empty_option_cells = 0
        if raw_options is not None:
            seen_keys: set[str] = set()
            for cell in raw_options:
                if not cell:
                    empty_option_cells += 1
                    continue
                opt_match = OPTION_RE.match(cell)
                if not opt_match:
                    raise ExtractionError(
                        f"选项格式无法识别：{raw['section']} 第 {number} 题 -> {cell[:60]!r}"
                    )
                key = opt_match.group(1)
                text = clean_text(opt_match.group(2))
                if key in seen_keys:
                    raise ExtractionError(
                        f"选项字母重复：{raw['section']} 第 {number} 题 -> {key}"
                    )
                seen_keys.add(key)
                if not text:
                    empty_option_cells += 1
                    continue
                options.append({"key": key, "text": text})
            options.sort(key=lambda item: item["key"])

        answer_match = ANSWER_RE.search(raw_answer_text)
        if not answer_match:
            raise ExtractionError(
                f"答案格式无法识别：{raw['section']} 第 {number} 题 -> {raw_answer_text[:80]!r}"
            )
        answer_raw = clean_text(answer_match.group(1))
        explanation_match = EXPLANATION_RE.search(raw_answer_text)
        explanation = clean_text(explanation_match.group(1)) if explanation_match else ""

        resolved_type = raw["type"]
        if not resolved_type:
            # 兜底推断：优先判断题，其次看答案字母数量。
            if not options and answer_raw in ("√", "×", "✓", "✗"):
                resolved_type = "judge"
            elif re.fullmatch(r"[A-Za-z]+", answer_raw) and len(answer_raw) > 1:
                resolved_type = "multiple"
            else:
                resolved_type = "single"

        if resolved_type == "judge":
            if options:
                raise ExtractionError(
                    f"判断题不应带选项表：{raw['section']} 第 {number} 题"
                )
            normalized = {
                "√": "√", "✓": "√", "对": "√", "正确": "√", "T": "√", "TRUE": "√",
                "×": "×", "✗": "×", "错": "×", "错误": "×", "F": "×", "FALSE": "×",
            }.get(answer_raw.upper() if answer_raw.isascii() else answer_raw)
            if normalized is None:
                raise ExtractionError(
                    f"判断题答案无法识别：{raw['section']} 第 {number} 题 -> {answer_raw!r}"
                )
            final_options = [dict(option) for option in JUDGE_OPTIONS]
            final_answer = [normalized]
        else:
            if not options:
                raise ExtractionError(
                    f"缺少选项：{raw['section']} / {TYPE_LABELS[resolved_type]} 第 {number} 题"
                )
            keys = [option["key"] for option in options]
            if resolved_type == "single":
                if not re.fullmatch(r"[A-Z]", answer_raw):
                    raise ExtractionError(
                        f"单选题答案不是单个字母：{raw['section']} 第 {number} 题 -> {answer_raw!r}"
                    )
                if answer_raw not in keys:
                    raise ExtractionError(
                        f"单选题答案不在选项中：{raw['section']} 第 {number} 题 -> {answer_raw!r} / {keys}"
                    )
                final_answer = [answer_raw]
            else:
                letters = re.sub(r"[\s,，、;；]+", "", answer_raw.upper())
                if not letters or not re.fullmatch(r"[A-Z]+", letters):
                    raise ExtractionError(
                        f"多选题答案格式无法识别：{raw['section']} 第 {number} 题 -> {answer_raw!r}"
                    )
                if len(set(letters)) != len(letters):
                    raise ExtractionError(
                        f"多选题答案字母重复：{raw['section']} 第 {number} 题 -> {answer_raw!r}"
                    )
                missing = [letter for letter in letters if letter not in keys]
                if missing:
                    raise ExtractionError(
                        f"多选题答案不在选项中：{raw['section']} 第 {number} 题 -> {missing} / {keys}"
                    )
                final_answer = sorted(set(letters), key=keys.index)
            final_options = options

        if empty_option_cells:
            if not (
                resolved_type == "multiple"
                and empty_option_cells == 1
                and len(final_options) >= 2
            ):
                warnings.append(
                    f"{raw['section']} / {TYPE_LABELS.get(resolved_type, resolved_type)} 第 {number} 题："
                    f"文档中有 {empty_option_cells} 个空选项单元格，已省略（现有选项 "
                    f"{''.join(o['key'] for o in final_options)}）。"
                )

        questions.append(
            {
                "id": f"q{len(questions) + 1:02d}",
                "section": raw["section"],
                "number": number,
                "type": resolved_type,
                "topic": topic,
                "stem": stem,
                "options": final_options,
                "answer": final_answer,
                "explanation": explanation,
                "explanationAdjusted": False,
                "stemAdjusted": False,
            }
        )

    def close_current() -> None:
        nonlocal current
        if current is not None:
            finalize_question(current)
            current = None

    for child in body:
        tag = child.tag.split("}")[-1]
        if tag == "p":
            text = clean_text(para_text(child))
            if not text:
                continue
            style = style_name(child)
            if style.lower().startswith("heading"):
                close_current()
                section = text
                qtype = ""
                sections.setdefault(section, {"count": 0, "types": Counter()})
                continue

            type_match = TYPE_HEADING_RE.match(text)
            if type_match:
                close_current()
                qtype = TYPE_MAP[type_match.group(1)]
                continue

            question_match = QUESTION_RE.match(text)
            if question_match:
                close_current()
                if not section:
                    raise ExtractionError(f"题目出现在章节标题之前：{text!r}")
                if not qtype:
                    warnings.append(
                        f"{section}：题目 {text[:24]!r} 之前没有题型标题，将按答案自动推断。"
                    )
                current = {
                    "section": section,
                    "type": qtype,
                    "paras": [text],
                    "options": None,
                    "answer_text": None,
                }
                continue

            if current is not None:
                if current["options"] is None and current["answer_text"] is None:
                    current["paras"].append(text)
                else:
                    warnings.append(
                        f"{section}：答案之后出现未归属段落：{text[:40]!r}"
                    )
            elif section:
                warnings.append(f"{section}：出现未归属段落：{text[:40]!r}")
            else:
                front_matter.append(text)

        elif tag == "tbl":
            if current is None:
                raise ExtractionError("出现没有对应题目的表格")
            cells = table_cells(child)
            joined = "\n".join(cells)
            if "答案" in joined or "解析" in joined:
                if current["answer_text"] is not None:
                    raise ExtractionError(
                        f"同一题出现多个答案表：{current['section']} {current['paras'][0][:30]!r}"
                    )
                current["answer_text"] = joined
            else:
                if current["options"] is not None:
                    raise ExtractionError(
                        f"同一题出现多个选项表：{current['section']} {current['paras'][0][:30]!r}"
                    )
                if current["answer_text"] is not None:
                    raise ExtractionError(
                        f"答案表之后出现选项表：{current['section']} {current['paras'][0][:30]!r}"
                    )
                current["options"] = cells

    close_current()

    if not questions:
        raise ExtractionError("没有解析到任何题目")

    # 应用原文档错位校正（严格匹配旧文本，文档变化时立即报错而不是悄悄失效）
    adjustment_log: list[str] = []
    for question in questions:
        key = (question["section"], question["type"], question["number"])
        spec = ADJUSTMENTS.get(key)
        if not spec:
            continue
        for field, replacements in spec.items():
            if field == "note":
                continue
            for old, new in replacements:
                if old not in question[field]:
                    raise ExtractionError(
                        f"校正规则未能匹配：{key} 的 {field} 中找不到 {old!r}"
                    )
                question[field] = question[field].replace(old, new, 1)
                if field == "explanation":
                    question["explanationAdjusted"] = True
                elif field == "stem":
                    question["stemAdjusted"] = True
        adjustment_log.append(
            f"{question['id']}（{question['section']} / "
            f"{TYPE_LABELS[question['type']]} 第 {question['number']} 题，{spec.get('note', '')}）"
        )

    # 校验与统计
    expected_total = None
    for line in front_matter[:4]:
        count_match = re.search(r"(\d+)\s*题", line)
        if count_match:
            expected_total = int(count_match.group(1))
            break
    if expected_total is not None and expected_total != len(questions):
        raise ExtractionError(
            f"题数不一致：文档开头写 {expected_total} 题，实际解析到 {len(questions)} 题"
        )

    ids = [question["id"] for question in questions]
    if len(ids) != len(set(ids)):
        raise ExtractionError("题目 ID 重复")

    for question in questions:
        sections.setdefault(question["section"], {"count": 0, "types": Counter()})
        sections[question["section"]]["count"] += 1
        sections[question["section"]]["types"][question["type"]] += 1

    for question in questions:
        if question["type"] == "single":
            if len(question["options"]) < 2:
                raise ExtractionError(f"{question['id']} 单选题选项不足")
        elif question["type"] == "multiple":
            if len(question["options"]) < 2:
                raise ExtractionError(f"{question['id']} 多选题选项不足")
            if len(question["answer"]) < 1:
                raise ExtractionError(f"{question['id']} 多选题没有答案")
        elif question["type"] == "judge":
            if [option["key"] for option in question["options"]] != ["√", "×"]:
                raise ExtractionError(f"{question['id']} 判断题选项异常")
        else:
            raise ExtractionError(f"{question['id']} 未知题型 {question['type']}")

    for question in questions:
        if not question["stem"]:
            raise ExtractionError(f"{question['id']} 题干为空")
        for option in question["options"]:
            if not option["text"]:
                raise ExtractionError(f"{question['id']} 存在空选项")

    type_counts = Counter(question["type"] for question in questions)
    missing_explanations = [
        question for question in questions if not question["explanation"]
    ]

    meta = {
        "title": front_matter[0] if len(front_matter) > 0 else "随堂测题目与答案汇总",
        "subtitle": front_matter[1] if len(front_matter) > 1 else "",
        "intro": front_matter[2] if len(front_matter) > 2 else "",
        "sourceFile": source.name,
        "total": len(questions),
        "typeOrder": ["single", "multiple", "judge"],
        "typeLabels": TYPE_LABELS,
        "typeCounts": {key: type_counts.get(key, 0) for key in ("single", "multiple", "judge")},
        "sections": [
            {
                "name": name,
                "count": info["count"],
                "typeCounts": {
                    key: info["types"].get(key, 0)
                    for key in ("single", "multiple", "judge")
                    if info["types"].get(key, 0)
                },
            }
            for name, info in sections.items()
        ],
    }

    return meta, questions, warnings, missing_explanations, adjustment_log, front_matter


def write_outputs(meta, questions, warnings, missing, adjustments, source: Path) -> None:
    js = (
        "/*\n"
        " * 随堂测题库数据 —— 由 tools/extract_questions.py 自动生成，请勿手动编辑。\n"
        f" * 来源：{source.name}\n"
        " * 重新生成：python -I -X utf8 tools/extract_questions.py\n"
        " */\n"
        f"window.QUIZ_META = {json.dumps(meta, ensure_ascii=False, indent=2)};\n\n"
        f"window.QUIZ_QUESTIONS = {json.dumps(questions, ensure_ascii=False, indent=2)};\n"
    )
    OUT_JS.write_text(js, encoding="utf-8")

    lines: list[str] = []
    lines.append("随堂测题库提取校验报告")
    lines.append("=" * 28)
    lines.append(f"源文档：{source}")
    lines.append(f"生成日期：{date.today().isoformat()}")
    lines.append(f"输出文件：{OUT_JS.name}")
    lines.append("")
    lines.append(f"总题数：{meta['total']}")
    lines.append(
        "题型分布："
        + "，".join(
            f"{meta['typeLabels'][key]} {meta['typeCounts'][key]} 道"
            for key in ("single", "multiple", "judge")
        )
    )
    lines.append("")
    lines.append("分节统计：")
    for section in meta["sections"]:
        type_text = "、".join(
            f"{meta['typeLabels'][key]} {count} 道"
            for key, count in section["typeCounts"].items()
        )
        lines.append(f"  - {section['name']}：{section['count']} 道（{type_text}）")
    lines.append("")
    lines.append(f"答案完整性：{len(questions)} / {len(questions)} 题均有可判定答案")
    lines.append(
        f"解析情况：{len(questions) - len(missing)} 题有解析，{len(missing)} 题原文档未提供解析"
    )
    if missing:
        lines.append("无解析题目：")
        for item in missing:
            lines.append(
                f"  - {item['id']} {item['section']} · {meta['typeLabels'][item['type']]} "
                f"第 {item['number']} 题：{item['stem'].splitlines()[0][:44]}"
            )
    lines.append("")
    lines.append(f"内容校正（{len(adjustments)} 处）：")
    if adjustments:
        for line in adjustments:
            lines.append(f"  - {line}")
    lines.append("")
    lines.append(f"提取提示（{len(warnings)} 条）：")
    if warnings:
        for line in warnings:
            lines.append(f"  - {line}")
    else:
        lines.append("  - 无")
    lines.append("")
    lines.append("结论：通过。题数、选项、答案、ID 唯一性校验全部通过。")
    OUT_REPORT.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SOURCE
    try:
        meta, questions, warnings, missing, adjustments, _front = parse_document(source)
        write_outputs(meta, questions, warnings, missing, adjustments, source)
    except ExtractionError as exc:
        print(f"[提取失败] {exc}", file=sys.stderr)
        return 1

    print(f"已生成 {OUT_JS}")
    print(f"已生成 {OUT_REPORT}")
    print(
        f"共 {meta['total']} 题："
        + "，".join(
            f"{meta['typeLabels'][key]} {meta['typeCounts'][key]} 道"
            for key in ("single", "multiple", "judge")
        )
    )
    print(f"解析：{len(questions) - len(missing)} 题有，{len(missing)} 题无；内容校正 {len(adjustments)} 处")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
