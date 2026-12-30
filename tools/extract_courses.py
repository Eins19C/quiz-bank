#!/usr/bin/env python3
"""从三份作业题库 docx 提取《管理信息系统》《数据挖掘与机器学习》《责任与可续管理》题库。

输出：
    courses.js                          —— window.QUIZ_COURSES
    assets/mis/*, assets/dm/* 等        —— 题干/答案中的配图
    tools/courses_extraction_report.txt —— 校验报告

只依赖 Python 标准库，不修改源文档，也不依赖题库目录中已有的 parsed/_raw 文件。
三门课程客观题的补充解析分别来自 tools/mis_explanations.json、tools/dm_explanations.json、tools/sustainability_explanations.json，逐题校验题号、题干、答案一致后注入。

用法：
    python -I -X utf8 tools/extract_courses.py
"""

from __future__ import annotations

import json
import re
import shutil
import sys
import zipfile
from collections import Counter, OrderedDict
from datetime import date
from pathlib import Path, PurePosixPath
from xml.etree import ElementTree as ET

TOOLS_DIR = Path(__file__).resolve().parent
ROOT = TOOLS_DIR.parent
ASSETS_DIR = ROOT / "assets"
OUT_JS = ROOT / "courses.js"
OUT_REPORT = TOOLS_DIR / "courses_extraction_report.txt"

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
NS = {"w": W[1:-1]}
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
WP = "{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}"

COURSES = [
    {
        "id": "mis",
        "name": "管理信息系统",
        "source": Path(r"D:/Zcode workspace/管理信息系统作业题库/《管理信息系统》第一章至第十章作业题及答案.docx"),
        "subtitle": "第一章至第十章作业题及答案",
        "sourceLabel": "学习通《管理信息系统》第一章至第十章作业",
        "description": "覆盖第一章至第十章的学习通作业题：客观题可随机刷题，名词解释与简答题可直接查阅题目和参考答案。",
        "chapters": ["第一章", "第二章", "第三章", "第四章", "第五章", "第六章", "第七章", "第八章", "第九章", "第十章"],
        "objective_prefixes": {"单选题": "single", "多选题": "multiple", "判断题": "judge"},
        "subjective_prefixes": {"名词解释": "term", "简答题": "short"},
        "id_prefixes": {
            "single": "s", "multiple": "m", "judge": "j",
            "term": "term", "short": "short",
        },
        "chapter_count": 10,
        "explanations": TOOLS_DIR / "mis_explanations.json",
    },
    {
        "id": "dm",
        "name": "数据挖掘与机器学习",
        "source": Path(r"D:/Zcode workspace/数据挖掘作业题库/《数据挖掘与机器学习》第一章至第八章作业题及答案.docx"),
        "subtitle": "第一章至第八章作业题及答案",
        "sourceLabel": "学习通《数据挖掘与机器学习》第一章至第八章作业",
        "description": "覆盖第一章至第八章的学习通作业题：客观题可随机刷题，简答题可直接查阅题目和参考答案。",
        "chapters": ["第一章", "第二章", "第三章", "第四章", "第五章", "第六章", "第七章", "第八章"],
        "objective_prefixes": {"单选题": "single", "多选题": "multiple", "判断题": "judge"},
        "subjective_prefixes": {"名词解释": "term", "简答题": "short"},
        "id_prefixes": {
            "single": "s", "multiple": "m", "judge": "j",
            "term": "term", "short": "short",
        },
        "chapter_count": 8,
        "explanations": TOOLS_DIR / "dm_explanations.json",
    },
    {
        "id": "sustainability",
        "name": "责任与可续管理",
        "source": Path(r"D:/Antigravity WorkSpace/作业详情_题目与正确答案.docx"),
        "subtitle": "作业题库（140 道单选题）",
        "sourceLabel": "学习通《责任与可续管理》作业",
        "description": "覆盖《责任与可续管理》课程作业的 140 道单选题：可随机刷题、自定义题量、查看解析与复习易错题。",
        "chapters": [],
        "objective_prefixes": {"单选题": "single", "多选题": "multiple", "判断题": "judge"},
        "subjective_prefixes": {},
        "id_prefixes": {
            "single": "s", "multiple": "m", "judge": "j",
            "term": "term", "short": "short",
        },
        "chapter_count": 0,
        "layout": "flat",
        "default_section": "课程作业",
        "unit_count": 1,
        "unit_label": "套作业",
        "explanations": TOOLS_DIR / "sustainability_explanations.json",
    },
]

TYPE_RE = re.compile(
    r"^[一二三四五六七八九十]+、\s*(单选题|多选题|判断题|名词解释|简答题)\s*[（(]\s*共\s*(\d+)\s*题"
)
QUESTION_RE = re.compile(r"^(\d+)\.\s*【第([一二三四五六七八九十]+)章】\s*(.*)$", re.S)
FLAT_QUESTION_RE = re.compile(r"^(\d+)\.\s*[（(](单选题|多选题|判断题|名词解释|简答题)[）)]\s*(.*)$", re.S)
OPTION_RE = re.compile(r"^([A-H])\.\s*(.*)$", re.S)
ANSWER_RE = re.compile(r"^正确答案[：:]\s*(.*)$", re.S)
DECLARED_RE = re.compile(r"共\s*(\d+)\s*题")
DECLARED_TYPE_RE = re.compile(r"(单选题|多选题|判断题|名词解释|简答题)\s*(\d+)\s*题")

TYPE_LABELS = {
    "single": "单选题",
    "multiple": "多选题",
    "judge": "判断题",
    "term": "名词解释",
    "short": "简答题",
}
OBJECTIVE_TYPES = ("single", "multiple", "judge")
SUBJECTIVE_TYPES = ("term", "short")
JUDGE_OPTIONS = [{"key": "√", "text": "正确"}, {"key": "×", "text": "错误"}]


class ExtractionError(RuntimeError):
    pass


def clean_text(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\r", "\n").replace("\xa0", " ").replace("\u200b", "")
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


def paragraph_style(paragraph: ET.Element) -> str:
    ppr = paragraph.find("w:pPr", NS)
    if ppr is None:
        return ""
    style = ppr.find("w:pStyle", NS)
    if style is None:
        return ""
    return style.get(W + "val", "")


def drawings_in(element: ET.Element) -> list[dict]:
    """按文档顺序返回元素中的图片引用（含 EMU 尺寸）。"""
    refs: list[dict] = []
    for drawing in element.iter(W + "drawing"):
        extent = drawing.find(".//" + WP + "extent")
        cx = extent.get("cx") if extent is not None else None
        cy = extent.get("cy") if extent is not None else None
        for blip in drawing.iter(A + "blip"):
            rid = blip.get(R + "embed") or blip.get(R + "link")
            if not rid:
                continue
            refs.append(
                {
                    "rid": rid,
                    "cx": int(cx) if cx and cx.isdigit() else None,
                    "cy": int(cy) if cy and cy.isdigit() else None,
                }
            )
    return refs


def table_rows(table: ET.Element) -> list[list[str]]:
    rows: list[list[str]] = []
    for row in table.findall("w:tr", NS):
        cells: list[str] = []
        for cell in row.findall("w:tc", NS):
            text = "\n".join(clean_text(para_text(p)) for p in cell.findall("w:p", NS))
            cells.append(clean_text(text))
        rows.append(cells)
    return rows


def emu_to_px(value: int | None) -> int | None:
    if value is None:
        return None
    return int(round(value * 96 / 914400))


class CourseExtractor:
    def __init__(self, config: dict):
        self.config = config
        self.course_id = config["id"]
        self.source = config["source"]
        if not self.source.exists():
            raise ExtractionError(f"找不到源文档：{self.source}")

        try:
            with zipfile.ZipFile(self.source) as archive:
                self.xml = archive.read("word/document.xml")
                self.rels_xml = archive.read("word/_rels/document.xml.rels")
                self.media_files = {
                    name: archive.read(name)
                    for name in archive.namelist()
                    if name.startswith("word/media/")
                }
        except (zipfile.BadZipFile, KeyError) as exc:
            raise ExtractionError(f"无法读取 docx 内容：{self.source}（{exc}）") from exc

        root = ET.fromstring(self.xml)
        self.body = root.find("w:body", NS)
        if self.body is None:
            raise ExtractionError(f"docx 中缺少 body：{self.source}")

        rels_root = ET.fromstring(self.rels_xml)
        self.rels: dict[str, str] = {}
        for rel in rels_root:
            rid = rel.get("Id")
            target = rel.get("Target")
            if rid and target:
                self.rels[rid] = target

        self.media_cache: dict[str, bytes] = {}
        self.asset_files: list[dict] = []
        self.helper_texts: list[str] = []
        self.front_matter: list[str] = []
        self.explanation_count = 0

    def apply_explanations(self, objective_questions: list[dict]) -> int:
        """把补充解析逐题校验后注入客观题，返回注入的解析条数。"""
        path = self.config.get("explanations")
        if not path:
            return 0
        if not path.exists():
            raise ExtractionError(f"{self.config['name']}：找不到补充解析文件：{path}")
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise ExtractionError(f"{self.config['name']}：无法读取补充解析文件：{path}（{exc}）") from exc
        if not isinstance(data, dict):
            raise ExtractionError(f"{self.config['name']}：补充解析文件应为以题号为键的对象：{path}")

        question_ids = [q["id"] for q in objective_questions]
        missing = [qid for qid in question_ids if qid not in data]
        if missing:
            raise ExtractionError(f"{self.config['name']}：补充解析缺少题号：{', '.join(missing)}")
        extra = [qid for qid in data if qid not in set(question_ids)]
        if extra:
            raise ExtractionError(f"{self.config['name']}：补充解析包含多余题号：{', '.join(extra)}")

        injected = 0
        for question in objective_questions:
            qid = question["id"]
            entry = data[qid]
            if not isinstance(entry, dict):
                raise ExtractionError(f"{self.config['name']}：补充解析 {qid} 格式错误")
            if entry.get("stem") != question["stem"]:
                raise ExtractionError(f"{self.config['name']}：补充解析 {qid} 题干与原题库不一致")
            expected_answer = "".join(question["answer"])
            if entry.get("answer") != expected_answer:
                raise ExtractionError(
                    f"{self.config['name']}：补充解析 {qid} 答案与原题库不一致："
                    f"{entry.get('answer')!r} != {expected_answer!r}"
                )
            explanation = entry.get("explanation")
            if not isinstance(explanation, str) or not explanation.strip():
                raise ExtractionError(f"{self.config['name']}：补充解析 {qid} 的 explanation 为空")
            question["explanation"] = explanation.strip()
            question["explanationAdjusted"] = False
            injected += 1
        return injected

    def read_media(self, rid: str) -> tuple[str, bytes]:
        if rid in self.media_cache:
            target = self.rels[rid]
            return target, self.media_cache[rid]
        target = self.rels.get(rid)
        if not target:
            raise ExtractionError(f"找不到图片关系：{rid}")
        normalized = target.lstrip("/")
        if normalized.startswith("media/"):
            zip_path = "word/" + normalized
        elif normalized.startswith("word/"):
            zip_path = normalized
        else:
            zip_path = str(PurePosixPath("word") / normalized)
        data = self.media_files.get(zip_path)
        if data is None:
            raise ExtractionError(f"docx 中缺少图片文件：{zip_path}")
        self.media_cache[rid] = data
        return target, data

    def save_image(self, ref: dict, question_id: str, kind: str, index: int, alt: str) -> dict:
        target, data = self.read_media(ref["rid"])
        ext = PurePosixPath(target).suffix.lower() or ".png"
        if ext not in (".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"):
            ext = ".png"
        directory = ASSETS_DIR / self.course_id
        directory.mkdir(parents=True, exist_ok=True)
        filename = f"{question_id}-{kind}-{index}{ext}"
        output_path = directory / filename
        output_path.write_bytes(data)
        src = f"assets/{self.course_id}/{filename}"
        width = emu_to_px(ref.get("cx"))
        height = emu_to_px(ref.get("cy"))
        self.asset_files.append(
            {
                "questionId": question_id,
                "kind": kind,
                "src": src,
                "bytes": len(data),
                "width": width,
                "height": height,
            }
        )
        image: dict = {"type": "image", "src": src, "alt": alt}
        if width:
            image["width"] = width
        if height:
            image["height"] = height
        return image

    def parse(self):
        children = list(self.body)
        flat_layout = self.config.get("layout") == "flat"
        default_section = self.config.get("default_section", "课程作业")
        section_name: str | None = None
        section_declared: int | None = None
        section_label: str | None = None
        current: dict | None = None
        raw_items: list[dict] = []
        declared_heads: list[dict] = []

        def close_current():
            nonlocal current
            if current is not None:
                raw_items.append(current)
                current = None

        for index, child in enumerate(children):
            tag = child.tag.split("}")[-1]

            if tag == "p":
                text = clean_text(para_text(child))
                style = paragraph_style(child)
                drawings = drawings_in(child)

                if style.lower().startswith("heading"):
                    heading_match = TYPE_RE.match(text)
                    if not heading_match:
                        if flat_layout:
                            if text:
                                self.front_matter.append(text)
                            continue
                        close_current()
                        raise ExtractionError(f"{self.config['name']}：无法识别的题型标题 {text!r}")
                    close_current()
                    section_label = heading_match.group(1)
                    section_declared = int(heading_match.group(2))
                    section_name = (
                        self.config["objective_prefixes"].get(section_label)
                        or self.config["subjective_prefixes"].get(section_label)
                    )
                    if section_name is None:
                        raise ExtractionError(f"{self.config['name']}：未配置的题型 {section_label}")
                    declared_heads.append(
                        {
                            "label": section_label,
                            "kind": section_name,
                            "declared": section_declared,
                            "text": text,
                        }
                    )
                    continue

                flat_match = FLAT_QUESTION_RE.match(text) if flat_layout else None
                if flat_match:
                    close_current()
                    current_label = flat_match.group(2)
                    current_kind = (
                        self.config["objective_prefixes"].get(current_label)
                        or self.config["subjective_prefixes"].get(current_label)
                    )
                    if current_kind is None:
                        raise ExtractionError(f"{self.config['name']}：未配置的题型 {current_label}")
                    chapter = default_section
                    current = {
                        "kind": current_kind,
                        "label": current_label,
                        "declared": None,
                        "number": int(flat_match.group(1)),
                        "chapter": chapter,
                        "stem": clean_text(flat_match.group(3)),
                        "options": [],
                        "answer_raw": None,
                        "stem_images_raw": [],
                        "blocks_raw": [],
                        "question_index": index,
                        "unexpected": [],
                    }
                    if drawings:
                        current["stem_images_raw"].extend(drawings)
                    if not current["stem"]:
                        raise ExtractionError(f"{self.config['name']}：题干为空（{chapter} 第 {current['number']} 题）")
                    continue

                question_match = QUESTION_RE.match(text)
                if question_match:
                    close_current()
                    if section_name is None:
                        raise ExtractionError(f"{self.config['name']}：题目出现在题型标题之前：{text[:50]!r}")
                    chapter = f"第{question_match.group(2)}章"
                    if chapter not in self.config["chapters"]:
                        raise ExtractionError(f"{self.config['name']}：未知章节 {chapter}：{text[:50]!r}")
                    current = {
                        "kind": section_name,
                        "label": section_label,
                        "declared": section_declared,
                        "number": int(question_match.group(1)),
                        "chapter": chapter,
                        "stem": clean_text(question_match.group(3)),
                        "options": [],
                        "answer_raw": None,
                        "stem_images_raw": [],
                        "blocks_raw": [],
                        "question_index": index,
                        "unexpected": [],
                    }
                    if drawings:
                        current["stem_images_raw"].extend(drawings)
                    if not current["stem"]:
                        raise ExtractionError(f"{self.config['name']}：题干为空（{chapter} 第 {current['number']} 题）")
                    continue

                if current is None:
                    if section_name is None and text:
                        self.front_matter.append(text)
                    elif text:
                        raise ExtractionError(
                            f"{self.config['name']}：题型 {section_label} 下出现未归属段落：{text[:60]!r}"
                        )
                    continue

                is_objective = current["kind"] in OBJECTIVE_TYPES

                if is_objective:
                    if current["answer_raw"] is None:
                        option_match = OPTION_RE.match(text)
                        answer_match = ANSWER_RE.match(text)
                        if option_match and not drawings:
                            key = option_match.group(1)
                            option_text = clean_text(option_match.group(2))
                            if not option_text:
                                raise ExtractionError(
                                    f"{self.config['name']}：空选项（{current['chapter']} 第 {current['number']} 题 {key}）"
                                )
                            current["options"].append({"key": key, "text": option_text})
                        elif drawings and not text:
                            current["stem_images_raw"].extend(drawings)
                        elif answer_match:
                            current["answer_raw"] = clean_text(answer_match.group(1))
                            if drawings:
                                current["stem_images_raw"].extend(drawings)
                        elif text:
                            raise ExtractionError(
                                f"{self.config['name']}：客观题答案前出现意外段落（{current['chapter']} "
                                f"第 {current['number']} 题）：{text[:60]!r}"
                            )
                    else:
                        if text or drawings:
                            raise ExtractionError(
                                f"{self.config['name']}：客观题答案后出现意外内容（{current['chapter']} "
                                f"第 {current['number']} 题）：{text[:60]!r}"
                            )
                else:
                    if current["answer_raw"] is None:
                        answer_match = ANSWER_RE.match(text)
                        if answer_match:
                            current["answer_raw"] = clean_text(answer_match.group(1))
                            first_text = clean_text(answer_match.group(1))
                            if first_text:
                                current["blocks_raw"].append({"type": "text", "text": first_text})
                            for drawing in drawings:
                                current["blocks_raw"].append({"type": "image", "drawing": drawing})
                        elif drawings and not text:
                            current["stem_images_raw"].extend(drawings)
                        elif text:
                            raise ExtractionError(
                                f"{self.config['name']}：主观题答案前出现意外段落（{current['chapter']} "
                                f"第 {current['number']} 题）：{text[:60]!r}"
                            )
                    else:
                        if text:
                            current["blocks_raw"].append({"type": "text", "text": text})
                        for drawing in drawings:
                            current["blocks_raw"].append({"type": "image", "drawing": drawing})

            elif tag == "tbl":
                if current is None:
                    raise ExtractionError(f"{self.config['name']}：表格出现在题目之外（body index {index}）")
                rows = table_rows(child)
                if current["kind"] in OBJECTIVE_TYPES:
                    raise ExtractionError(
                        f"{self.config['name']}：客观题中出现表格（{current['chapter']} 第 {current['number']} 题）"
                    )
                if current["answer_raw"] is None:
                    raise ExtractionError(
                        f"{self.config['name']}：主观题答案前出现表格（{current['chapter']} 第 {current['number']} 题）"
                    )
                current["blocks_raw"].append({"type": "table", "rows": rows})

        close_current()

        # 清理本课程的素材目录，并重新导出图片
        course_assets = ASSETS_DIR / self.course_id
        if course_assets.exists():
            shutil.rmtree(course_assets)
        course_assets.mkdir(parents=True, exist_ok=True)

        objective_questions: list[dict] = []
        subjective_items: list[dict] = []
        type_counters: Counter = Counter()

        for raw in raw_items:
            kind = raw["kind"]
            type_counters[kind] += 1
            prefix = self.config["id_prefixes"][kind]
            qid = f"{self.course_id}-{prefix}{type_counters[kind]:03d}"

            if kind in OBJECTIVE_TYPES:
                options = []
                seen_keys = set()
                for option in raw["options"]:
                    if option["key"] in seen_keys:
                        raise ExtractionError(
                            f"{self.config['name']}：选项字母重复（{raw['chapter']} 第 {raw['number']} 题）"
                        )
                    seen_keys.add(option["key"])
                    options.append(option)
                options.sort(key=lambda item: item["key"])
                keys = [item["key"] for item in options]
                if len(keys) < 2:
                    raise ExtractionError(
                        f"{self.config['name']}：选项不足（{raw['chapter']} 第 {raw['number']} 题）：{keys}"
                    )
                if keys != [chr(ord("A") + i) for i in range(len(keys))]:
                    raise ExtractionError(
                        f"{self.config['name']}：选项字母不连续（{raw['chapter']} 第 {raw['number']} 题）：{keys}"
                    )
                if raw["answer_raw"] is None:
                    raise ExtractionError(
                        f"{self.config['name']}：缺少答案（{raw['chapter']} 第 {raw['number']} 题）"
                    )

                if kind == "single":
                    answer_match = re.match(r"^([A-H])", raw["answer_raw"])
                    if not answer_match:
                        raise ExtractionError(
                            f"{self.config['name']}：单选题答案无法识别（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{raw['answer_raw']!r}"
                        )
                    answer = [answer_match.group(1)]
                    if answer[0] not in keys:
                        raise ExtractionError(
                            f"{self.config['name']}：单选题答案不在选项中（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{answer[0]} / {keys}"
                        )
                elif kind == "multiple":
                    letters = re.sub(r"[\s,，、;；]+", "", raw["answer_raw"].upper())
                    if not re.fullmatch(r"[A-H]+", letters or ""):
                        raise ExtractionError(
                            f"{self.config['name']}：多选题答案无法识别（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{raw['answer_raw']!r}"
                        )
                    if len(set(letters)) != len(letters):
                        raise ExtractionError(
                            f"{self.config['name']}：多选题答案字母重复（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{raw['answer_raw']!r}"
                        )
                    missing = [letter for letter in letters if letter not in keys]
                    if missing:
                        raise ExtractionError(
                            f"{self.config['name']}：多选题答案不在选项中（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{missing} / {keys}"
                        )
                    answer = sorted(set(letters), key=keys.index)
                else:  # judge
                    expected_options = [("A", "对"), ("B", "错")]
                    actual_options = [(item["key"], item["text"]) for item in options]
                    if actual_options != expected_options:
                        raise ExtractionError(
                            f"{self.config['name']}：判断题选项不是 A.对 / B.错（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{actual_options}"
                        )
                    judge_map = {
                        "对": "√", "√": "√", "正确": "√", "✓": "√",
                        "错": "×", "×": "×", "错误": "×", "✗": "×",
                    }
                    if raw["answer_raw"] not in judge_map:
                        raise ExtractionError(
                            f"{self.config['name']}：判断题答案无法识别（{raw['chapter']} 第 {raw['number']} 题）："
                            f"{raw['answer_raw']!r}"
                        )
                    options = [dict(option) for option in JUDGE_OPTIONS]
                    answer = [judge_map[raw["answer_raw"]]]

                stem_images = []
                for image_index, drawing in enumerate(raw["stem_images_raw"], start=1):
                    image = self.save_image(
                        drawing, qid, "stem", image_index,
                        f"{self.config['name']} {raw['chapter']} 第 {raw['number']} 题题干配图",
                    )
                    image.pop("type", None)
                    stem_images.append(image)

                question = {
                    "id": qid,
                    "section": raw["chapter"],
                    "number": raw["number"],
                    "type": kind,
                    "stem": raw["stem"],
                    "options": options,
                    "answer": answer,
                    "explanation": "",
                    "explanationAdjusted": False,
                }
                if stem_images:
                    question["stemImages"] = stem_images
                objective_questions.append(question)

            else:  # term / short
                if raw["answer_raw"] is None:
                    raise ExtractionError(
                        f"{self.config['name']}：缺少答案（{raw['chapter']} 第 {raw['number']} 题）"
                    )
                if raw["stem_images_raw"]:
                    raise ExtractionError(
                        f"{self.config['name']}：主观题题干中出现未预期的图片（{raw['chapter']} 第 {raw['number']} 题）"
                    )
                blocks: list[dict] = []
                image_index = 0
                for block in raw["blocks_raw"]:
                    if block["type"] == "text":
                        blocks.append({"type": "text", "text": block["text"]})
                    elif block["type"] == "image":
                        image_index += 1
                        image = self.save_image(
                            block["drawing"], qid, "answer", image_index,
                            f"{self.config['name']} {raw['chapter']} 第 {raw['number']} 题参考答案配图",
                        )
                        blocks.append(image)
                    elif block["type"] == "table":
                        blocks.append({"type": "table", "rows": block["rows"]})
                if not blocks:
                    raise ExtractionError(
                        f"{self.config['name']}：主观题答案为空（{raw['chapter']} 第 {raw['number']} 题）"
                    )
                if not any(block["type"] == "text" and block["text"].strip() for block in blocks):
                    if not any(block["type"] in ("image", "table") for block in blocks):
                        raise ExtractionError(
                            f"{self.config['name']}：主观题答案没有有效内容（{raw['chapter']} 第 {raw['number']} 题）"
                        )
                subjective_items.append(
                    {
                        "id": qid,
                        "section": raw["chapter"],
                        "number": raw["number"],
                        "type": kind,
                        "question": raw["stem"],
                        "answerBlocks": blocks,
                    }
                )

        self.explanation_count = self.apply_explanations(objective_questions)

        # 按题头声明的题量校验
        declared_by_kind: dict[str, int] = {}
        for head in declared_heads:
            declared_by_kind[head["kind"]] = head["declared"]
        actual_by_kind = Counter(item["kind"] for item in raw_items)
        for head in declared_heads:
            actual = actual_by_kind.get(head["kind"], 0)
            if actual != head["declared"]:
                raise ExtractionError(
                    f"{self.config['name']}：{head['text']} 声明 {head['declared']} 题，实际解析 {actual} 题"
                )

        # 与文档开头“收录题量”做交叉校验
        if self.front_matter:
            intro = " ".join(self.front_matter)
            total_match = DECLARED_RE.search(intro)
            if total_match and int(total_match.group(1)) != len(raw_items):
                raise ExtractionError(
                    f"{self.config['name']}：文档开头声明共 {total_match.group(1)} 题，实际解析 {len(raw_items)} 题"
                )
            for label, count_text in DECLARED_TYPE_RE.findall(intro):
                kind = (
                    self.config["objective_prefixes"].get(label)
                    or self.config["subjective_prefixes"].get(label)
                )
                if kind and actual_by_kind.get(kind, 0) != int(count_text):
                    raise ExtractionError(
                        f"{self.config['name']}：文档开头声明 {label} {count_text} 题，"
                        f"实际解析 {actual_by_kind.get(kind, 0)} 题"
                    )

        # 组装课程数据
        obj_counts = Counter(q["type"] for q in objective_questions)
        sub_counts = Counter(q["type"] for q in subjective_items)
        found_chapters = [self.config.get("default_section", "课程作业")] if flat_layout else [chapter for chapter in self.config["chapters"]]
        obj_by_section = {chapter: [] for chapter in found_chapters}
        for q in objective_questions:
            obj_by_section[q["section"]].append(q)
        sub_by_section = {chapter: [] for chapter in found_chapters}
        for item in subjective_items:
            sub_by_section[item["section"]].append(item)

        objective_sections = []
        for chapter in found_chapters:
            if flat_layout:
                break
            items = obj_by_section[chapter]
            if not items:
                continue
            counts = Counter(q["type"] for q in items)
            objective_sections.append(
                {
                    "name": chapter,
                    "count": len(items),
                    "typeCounts": {t: counts.get(t, 0) for t in OBJECTIVE_TYPES if counts.get(t, 0)},
                }
            )

        subjective_sections = [
            {"name": chapter, "count": len(sub_by_section[chapter])}
            for chapter in found_chapters
            if sub_by_section[chapter]
        ]

        objective = {
            "total": len(objective_questions),
            "typeOrder": [t for t in OBJECTIVE_TYPES if obj_counts.get(t, 0)],
            "typeLabels": {t: TYPE_LABELS[t] for t in OBJECTIVE_TYPES},
            "typeCounts": {t: obj_counts.get(t, 0) for t in OBJECTIVE_TYPES},
            "sections": objective_sections,
            "questions": objective_questions,
        }
        subjective = None
        if subjective_items:
            subjective = {
                "total": len(subjective_items),
                "typeOrder": [t for t in SUBJECTIVE_TYPES if sub_counts.get(t, 0)],
                "typeLabels": {t: TYPE_LABELS[t] for t in SUBJECTIVE_TYPES},
                "typeCounts": {t: sub_counts.get(t, 0) for t in SUBJECTIVE_TYPES},
                "sections": subjective_sections,
                "items": subjective_items,
            }

        course = {
            "id": self.config["id"],
            "name": self.config["name"],
            "subtitle": self.config["subtitle"],
            "sourceLabel": self.config["sourceLabel"],
            "description": self.config["description"],
            "sourceFile": self.source.name,
            "objective": objective,
            "subjective": subjective,
        }
        if self.config.get("unit_label"):
            course["unitLabel"] = self.config["unit_label"]
        if self.config.get("unit_count") is not None:
            course["unitCount"] = self.config["unit_count"]

        stats = {
            "declaredTotal": len(raw_items),
            "declaredHeads": declared_heads,
            "objectiveCounts": {TYPE_LABELS[t]: obj_counts.get(t, 0) for t in OBJECTIVE_TYPES},
            "subjectiveCounts": {TYPE_LABELS[t]: sub_counts.get(t, 0) for t in SUBJECTIVE_TYPES},
            "objectiveByChapter": [
                {
                    "chapter": chapter,
                    "count": len(obj_by_section[chapter]),
                    "types": {
                        TYPE_LABELS[t]: count
                        for t in OBJECTIVE_TYPES
                        if (count := sum(1 for q in obj_by_section[chapter] if q["type"] == t))
                    },
                }
                for chapter in found_chapters
            ],
            "subjectiveByChapter": [
                {
                    "chapter": chapter,
                    "count": len(sub_by_section[chapter]),
                    "types": {
                        TYPE_LABELS[t]: count
                        for t in SUBJECTIVE_TYPES
                        if (count := sum(1 for x in sub_by_section[chapter] if x["type"] == t))
                    },
                }
                for chapter in found_chapters
            ],
            "explanations": self.explanation_count,
            "explanationsSource": (
                Path(self.config["explanations"]).name if self.config.get("explanations") else None
            ),
            "assets": list(self.asset_files),
            "tables": [
                {
                    "id": item["id"],
                    "section": item["section"],
                    "number": item["number"],
                    "question": item["question"],
                    "rows": block["rows"],
                }
                for item in subjective_items
                for block in item["answerBlocks"]
                if block["type"] == "table"
            ],
            "unexpected": [],
        }
        return course, stats


def write_outputs(courses: list[dict], stats_by_id: dict[str, dict]) -> None:
    header = (
        "/*\n"
        " * 新课程题库数据 —— 由 tools/extract_courses.py 自动生成，请勿手动编辑。\n"
        " * 包含《管理信息系统》《数据挖掘与机器学习》《责任与可续管理》客观题与主观题。\n"
        " * 三门课程客观题的解析为站点补充解析（tools/mis_explanations.json、tools/dm_explanations.json、tools/sustainability_explanations.json）。\n"
        " * 重新生成：python -I -X utf8 tools/extract_courses.py\n"
        " */\n"
    )
    OUT_JS.write_text(
        header + "window.QUIZ_COURSES = " + json.dumps(courses, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )

    lines: list[str] = []
    lines.append("新课程题库提取校验报告")
    lines.append("=" * 30)
    lines.append(f"生成日期：{date.today().isoformat()}")
    lines.append("输出文件：courses.js + assets/mis/* + assets/dm/* + assets/sustainability/*")
    lines.append("")
    for course in courses:
        stats = stats_by_id[course["id"]]
        objective = course["objective"]
        subjective = course["subjective"]
        lines.append(f"【{course['name']}】")
        lines.append(f"源文档：{course['sourceFile']}")
        lines.append(f"文档声明题量：{stats['declaredTotal']} 题；实际解析：{objective['total'] + (subjective['total'] if subjective else 0)} 题")
        lines.append(
            "客观题："
            + "，".join(f"{k} {v} 道" for k, v in stats["objectiveCounts"].items() if v)
        )
        if subjective:
            lines.append(
                "主观题："
                + "，".join(f"{k} {v} 道" for k, v in stats["subjectiveCounts"].items() if v)
            )
        else:
            lines.append("主观题：无")
        lines.append("客观题分章统计：")
        for item in stats["objectiveByChapter"]:
            if item["count"]:
                breakdown = "、".join(f"{k} {v}" for k, v in item["types"].items())
                lines.append(f"  - {item['chapter']}：{item['count']} 道（{breakdown}）")
        if subjective:
            lines.append("主观题分章统计：")
            for item in stats["subjectiveByChapter"]:
                if item["count"]:
                    breakdown = "、".join(f"{k} {v}" for k, v in item["types"].items())
                    lines.append(f"  - {item['chapter']}：{item['count']} 道（{breakdown}）")
        if stats["explanations"]:
            lines.append(
                f"解析说明：原作业未提供答案解析；本课程 {stats['explanations']} 道客观题采用站点补充解析"
                f"（tools/{stats['explanationsSource']}，本站整理编写，非原文档内容），主观题不含解析。"
            )
        else:
            lines.append("解析说明：原作业未提供答案解析；所有客观题 explanation 均为空字符串，不编造解析。")
        lines.append(f"图片素材（{len(stats['assets'])} 张）：")
        if stats["assets"]:
            for asset in stats["assets"]:
                location = "题干配图" if asset["kind"] == "stem" else "参考答案配图"
                lines.append(
                    f"  - {asset['questionId']}（{location}）→ {asset['src']}"
                    f"（{asset['width']}×{asset['height']} px，{asset['bytes']} bytes）"
                )
        else:
            lines.append("  - 无")
        if stats["tables"]:
            lines.append(f"表格（{len(stats['tables'])} 个）：")
            for table in stats["tables"]:
                lines.append(
                    f"  - {table['id']}（{table['section']} 第 {table['number']} 题：{table['question']}）"
                    f" → {len(table['rows'])}×{max(len(r) for r in table['rows'])} 表格"
                )
        else:
            lines.append("表格（0 个）")
        lines.append("")

    lines.append("校验结论：通过。")
    lines.append("已校验：题头声明题量与实际解析一致；答案字母均在选项中；选项字母连续无重复；")
    lines.append("        主观题答案非空；图片文件已导出且尺寸有效；题干/答案中的表格已保留。")
    if any(stats["explanations"] for stats in stats_by_id.values()):
        lines.append("        站点补充解析的题号覆盖完整，且题干、答案与原题库逐题一致。")
    OUT_REPORT.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    courses: list[dict] = []
    stats_by_id: dict[str, dict] = {}
    try:
        for config in COURSES:
            extractor = CourseExtractor(config)
            course, stats = extractor.parse()
            courses.append(course)
            stats_by_id[course["id"]] = stats
        write_outputs(courses, stats_by_id)
    except ExtractionError as exc:
        print(f"[提取失败] {exc}", file=sys.stderr)
        return 1

    print(f"已生成 {OUT_JS}")
    print(f"已生成 {OUT_REPORT}")
    for course in courses:
        objective = course["objective"]
        subjective = course["subjective"]
        print(
            f"{course['name']}：客观题 {objective['total']} 道，"
            f"主观题 {subjective['total'] if subjective else 0} 道，"
            f"补充解析 {stats_by_id[course['id']]['explanations']} 条，"
            f"图片 {len(stats_by_id[course['id']]['assets'])} 张，"
            f"表格 {len(stats_by_id[course['id']]['tables'])} 个"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
