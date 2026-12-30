/*
 * 新课程题库数据 —— 由 tools/extract_courses.py 自动生成，请勿手动编辑。
 * 包含《管理信息系统》《数据挖掘与机器学习》《责任与可续管理》客观题与主观题。
 * 三门课程客观题的解析为站点补充解析（tools/mis_explanations.json、tools/dm_explanations.json、tools/sustainability_explanations.json）。
 * 重新生成：python -I -X utf8 tools/extract_courses.py
 */
window.QUIZ_COURSES = [
  {
    "id": "mis",
    "name": "管理信息系统",
    "subtitle": "第一章至第十章作业题及答案",
    "sourceLabel": "学习通《管理信息系统》第一章至第十章作业",
    "description": "覆盖第一章至第十章的学习通作业题：客观题可随机刷题，名词解释与简答题可直接查阅题目和参考答案。",
    "sourceFile": "《管理信息系统》第一章至第十章作业题及答案.docx",
    "objective": {
      "total": 299,
      "typeOrder": [
        "single",
        "multiple"
      ],
      "typeLabels": {
        "single": "单选题",
        "multiple": "多选题",
        "judge": "判断题"
      },
      "typeCounts": {
        "single": 249,
        "multiple": 50,
        "judge": 0
      },
      "sections": [
        {
          "name": "第一章",
          "count": 30,
          "typeCounts": {
            "single": 25,
            "multiple": 5
          }
        },
        {
          "name": "第二章",
          "count": 35,
          "typeCounts": {
            "single": 30,
            "multiple": 5
          }
        },
        {
          "name": "第三章",
          "count": 30,
          "typeCounts": {
            "single": 25,
            "multiple": 5
          }
        },
        {
          "name": "第四章",
          "count": 25,
          "typeCounts": {
            "single": 20,
            "multiple": 5
          }
        },
        {
          "name": "第五章",
          "count": 30,
          "typeCounts": {
            "single": 25,
            "multiple": 5
          }
        },
        {
          "name": "第六章",
          "count": 50,
          "typeCounts": {
            "single": 45,
            "multiple": 5
          }
        },
        {
          "name": "第七章",
          "count": 21,
          "typeCounts": {
            "single": 16,
            "multiple": 5
          }
        },
        {
          "name": "第八章",
          "count": 25,
          "typeCounts": {
            "single": 20,
            "multiple": 5
          }
        },
        {
          "name": "第九章",
          "count": 22,
          "typeCounts": {
            "single": 17,
            "multiple": 5
          }
        },
        {
          "name": "第十章",
          "count": 31,
          "typeCounts": {
            "single": 26,
            "multiple": 5
          }
        }
      ],
      "questions": [
        {
          "id": "mis-s001",
          "section": "第一章",
          "number": 1,
          "type": "single",
          "stem": "按照重要程度，管理信息可划分为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "战略信息、战术信息、作业信息"
            },
            {
              "key": "B",
              "text": "外部信息、内部信息"
            },
            {
              "key": "C",
              "text": "一次信息、二次信息、三次信息"
            },
            {
              "key": "D",
              "text": "数字信息、图像信息、声音信息"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "按管理层次和重要程度，管理信息可分为战略信息、战术信息和作业信息。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s002",
          "section": "第一章",
          "number": 2,
          "type": "single",
          "stem": "信息（ ）。",
          "options": [
            {
              "key": "A",
              "text": "是形成知识的基础"
            },
            {
              "key": "B",
              "text": "是数据的基础"
            },
            {
              "key": "C",
              "text": "是经过加工后的数据"
            },
            {
              "key": "D",
              "text": "具有完全性"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "信息是经过加工、对管理活动有意义的内容，是形成知识的基础；B 颠倒了数据与信息的关系，D 错在“完全性”。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s003",
          "section": "第一章",
          "number": 3,
          "type": "single",
          "stem": "与传统的管理信息系统相比，战略信息系统（ ）。",
          "options": [
            {
              "key": "A",
              "text": "更注重企业的外部环境"
            },
            {
              "key": "B",
              "text": "更注重企业内部信息的挖掘"
            },
            {
              "key": "C",
              "text": "只处理企业的外部信息"
            },
            {
              "key": "D",
              "text": "提供关于外部环境的信息"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "战略信息系统面向企业高层战略决策，更关注外部环境和长期竞争信息，而不只是处理内部或外部信息。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s004",
          "section": "第一章",
          "number": 4,
          "type": "single",
          "stem": "以下关于企业信息系统近年来发展变化的说法全面的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "规模扩大、局部细化、面向社会"
            },
            {
              "key": "B",
              "text": "自动化程度提高、定量功能增多"
            },
            {
              "key": "C",
              "text": "开发水平提高、开发成本下降"
            },
            {
              "key": "D",
              "text": "品种不断出新，更新换代速度加快"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "近年来企业信息系统呈现规模扩大、功能局部细化、面向社会协同等综合发展趋势，A 概括最全面。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s005",
          "section": "第一章",
          "number": 5,
          "type": "single",
          "stem": "管理信息系统的发展与使用将（ ）。",
          "options": [
            {
              "key": "A",
              "text": "导致企业组织结构的改变"
            },
            {
              "key": "B",
              "text": "提高企业的竞争能力"
            },
            {
              "key": "C",
              "text": "提高中层管理者参与管理的程度"
            },
            {
              "key": "D",
              "text": "A、B和C"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "管理信息系统的应用会推动组织结构改变、提升企业竞争能力并提高中层管理者参与管理的程度，A、B、C 均正确。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s006",
          "section": "第一章",
          "number": 6,
          "type": "single",
          "stem": "组织中信息流表现为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "它是独立存在的，与其他管理活动无关"
            },
            {
              "key": "B",
              "text": "信息流伴随物流，实现组织中各项活动的管理、调节和控制"
            },
            {
              "key": "C",
              "text": "信息流伴随资金流，实现组织中各项活动的管理、调节和控制"
            },
            {
              "key": "D",
              "text": "信息流伴随物流、资金流、事务流，实现组织中各项活动的管理、调节和控制"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "组织中的信息流伴随物流、资金流和事务流，贯穿并调节、控制各项管理活动。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s007",
          "section": "第一章",
          "number": 7,
          "type": "single",
          "stem": "企业信息系统促使和支持企业组织结构发生变化，提高了企业的灵活应变能力和竞争力。对此的有关描述不正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业增加了信息管理部门，使部门级管理力量得到加强"
            },
            {
              "key": "B",
              "text": "中间层次减少，使分支机构和下层管理人员决策权利和能力得到加强"
            },
            {
              "key": "C",
              "text": "企业上下之间联络通路缩短，经营计划能更快捷地得到贯彻执行"
            },
            {
              "key": "D",
              "text": "企业横向之间联系得到加强，遇到问题能快速沟通拿出对策"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "信息系统促使企业组织结构扁平化，减少中间层次并加强上下及横向沟通；A 所称“强化部门级管理力量”不符合这一变化。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s008",
          "section": "第一章",
          "number": 8,
          "type": "single",
          "stem": "管理信息系统对决策的支持主要表现在数据驱动型决策方面，对此的有关描述不正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "信息系统应具有更先进的知识挖掘和知识学习功能"
            },
            {
              "key": "B",
              "text": "管理者的直觉和经验更加重要"
            },
            {
              "key": "C",
              "text": "信息系统应具备实时辅助决策的能力"
            },
            {
              "key": "D",
              "text": "改变了组织内部权力的结构"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据驱动型决策强调信息系统实时提供数据支持和知识挖掘，管理者的直觉与经验不再是主要依据，B 描述不正确。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s009",
          "section": "第一章",
          "number": 9,
          "type": "single",
          "stem": "管理信息系统是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据处理系统"
            },
            {
              "key": "B",
              "text": "计算机应用系统"
            },
            {
              "key": "C",
              "text": "对信息进行管理的人和计算机相结合的系统"
            },
            {
              "key": "D",
              "text": "业务处理系统"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "管理信息系统不是单纯的数据处理或计算机应用系统，而是对信息进行管理的人和计算机相结合的系统。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s010",
          "section": "第一章",
          "number": 10,
          "type": "single",
          "stem": "我们将信息资源看作战略资源，因此加大开发和利用的力度。认为信息资源是战略资源，以下（ ）等理由可以加以说明。",
          "options": [
            {
              "key": "A",
              "text": "信息是无穷尽的资源"
            },
            {
              "key": "B",
              "text": "信息的资源转化性质对于社会可持续发展具有重要的战略意义"
            },
            {
              "key": "C",
              "text": "信息的易复制性质使我们能大批量传播信息"
            },
            {
              "key": "D",
              "text": "信息的易传递性质使我们能快速传播信息"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "信息资源被视为战略资源，主要在于其资源转化性质对社会可持续发展具有重要战略意义；无穷尽、易复制、易传递不足以成为核心理由。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s011",
          "section": "第一章",
          "number": 11,
          "type": "single",
          "stem": "云计算为企业提供的便利主要表现在（ ）。",
          "options": [
            {
              "key": "A",
              "text": "为决策提供数据来源"
            },
            {
              "key": "B",
              "text": "对数据进行挖掘从而获得知识和洞察力"
            },
            {
              "key": "C",
              "text": "提供了依靠外部资源进行数据管理和数据分析的服务模式"
            },
            {
              "key": "D",
              "text": "促进企业与顾客的沟通"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "云计算为企业提供依靠外部资源进行数据管理和数据分析的服务模式，这是其带来的主要便利。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s012",
          "section": "第一章",
          "number": 12,
          "type": "single",
          "stem": "管理信息是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "加工后反映和控制管理活动的数据"
            },
            {
              "key": "B",
              "text": "客观世界的实际记录"
            },
            {
              "key": "C",
              "text": "数据处理的基础"
            },
            {
              "key": "D",
              "text": "管理者的指令"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "管理信息是经过加工、能够反映和控制管理活动的数据。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s013",
          "section": "第一章",
          "number": 13,
          "type": "single",
          "stem": "大数据价值密度低，是指（ ）。",
          "options": [
            {
              "key": "A",
              "text": "大数据具有多元异构性"
            },
            {
              "key": "B",
              "text": "大数据中有价值数据的比例小"
            },
            {
              "key": "C",
              "text": "大数据的积累速度快"
            },
            {
              "key": "D",
              "text": "大数据的变化速率高"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "价值密度低是指海量大数据中有价值信息的比例较小，需要从大量数据中挖掘价值。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s014",
          "section": "第一章",
          "number": 14,
          "type": "single",
          "stem": "信息管理正在向（ ）发展。",
          "options": [
            {
              "key": "A",
              "text": "决策管理"
            },
            {
              "key": "B",
              "text": "数据管理"
            },
            {
              "key": "C",
              "text": "ERP"
            },
            {
              "key": "D",
              "text": "知识管理"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "信息管理的发展方向是从数据管理、信息管理走向知识管理，强调知识的获取、共享与创新。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s015",
          "section": "第一章",
          "number": 15,
          "type": "single",
          "stem": "数据（ ）。",
          "options": [
            {
              "key": "A",
              "text": "就是信息"
            },
            {
              "key": "B",
              "text": "经过解释成为信息"
            },
            {
              "key": "C",
              "text": "必须经过加工才成为信息"
            },
            {
              "key": "D",
              "text": "不经过加工也可以被称作信息"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据本身只是客观记录，经过解释并赋予意义后才成为信息。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s016",
          "section": "第一章",
          "number": 16,
          "type": "single",
          "stem": "关于客观事实的信息（ ）。",
          "options": [
            {
              "key": "A",
              "text": "必须全部得到才能做决策"
            },
            {
              "key": "B",
              "text": "有可能全部得到"
            },
            {
              "key": "C",
              "text": "不可能全部得到"
            },
            {
              "key": "D",
              "text": "是不分主次的"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "受认识和获取条件限制，关于客观事实的信息不可能全部得到，决策只能依据有限信息进行。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s017",
          "section": "第一章",
          "number": 17,
          "type": "single",
          "stem": "作业信息系统由以下几部分组成。（ ）",
          "options": [
            {
              "key": "A",
              "text": "办公自动化系统、决策支持系统、电子数据处理系统"
            },
            {
              "key": "B",
              "text": "业务处理系统、过程控制系统、办公自动化系统"
            },
            {
              "key": "C",
              "text": "执行信息系统、业务处理系统、信息报告系统"
            },
            {
              "key": "D",
              "text": "战略信息系统、电子数据处理系统、业务处理系统"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "作业信息系统主要由业务处理系统、过程控制系统和办公自动化系统组成。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s018",
          "section": "第一章",
          "number": 18,
          "type": "single",
          "stem": "数据资料中含信息量的大小，是由（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据资料中数据的多少来确定的"
            },
            {
              "key": "B",
              "text": "数据资料的多少来确定的"
            },
            {
              "key": "C",
              "text": "消除不确定程度来确定的"
            },
            {
              "key": "D",
              "text": "数据资料的可靠程度来确定的"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "信息量的大小由消除不确定性的程度决定，消除的不确定性越多，信息量越大。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s019",
          "section": "第一章",
          "number": 19,
          "type": "single",
          "stem": "信息（ ）。",
          "options": [
            {
              "key": "A",
              "text": "不是商品"
            },
            {
              "key": "B",
              "text": "就是数据"
            },
            {
              "key": "C",
              "text": "是一种资源"
            },
            {
              "key": "D",
              "text": "是消息"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "信息与物质、能量一样，是一种重要的资源。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s020",
          "section": "第一章",
          "number": 20,
          "type": "single",
          "stem": "计算机输入的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据，输出的还是数据"
            },
            {
              "key": "B",
              "text": "信息，输出的还是信息"
            },
            {
              "key": "C",
              "text": "数据，输出的是信息"
            },
            {
              "key": "D",
              "text": "信息，输出的是数据"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "计算机输入的是数据，处理后输出的仍是数据形式的结果，需要经过解释才成为信息。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s021",
          "section": "第一章",
          "number": 21,
          "type": "single",
          "stem": "关于信息概念的内涵，以下哪种说法是不准确的?（ ）",
          "options": [
            {
              "key": "A",
              "text": "信息是对客观世界各种事物的特征的反映"
            },
            {
              "key": "B",
              "text": "信息是可以通信的"
            },
            {
              "key": "C",
              "text": "信息是记录客观事物的、可鉴别的符号"
            },
            {
              "key": "D",
              "text": "信息是经过加工以后，对客观世界产生影响的数据"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "信息是对客观事物特征的反映，可以通信，并能对客观世界产生影响；“记录客观事物的、可鉴别的符号”是数据的特征，描述不准确。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s022",
          "section": "第一章",
          "number": 22,
          "type": "single",
          "stem": "关于信息的性质，主要表现在（ ）。",
          "options": [
            {
              "key": "A",
              "text": "事实性、时效性、完备性、等级性、变换性、价值性"
            },
            {
              "key": "B",
              "text": "事实性、时效性、不完备性、等级性、变换性、价值性"
            },
            {
              "key": "C",
              "text": "事实性、时效性、一致性、等级性、变换性、价值性"
            },
            {
              "key": "D",
              "text": "事实性、时效性、不完备性、等级性、不变性、价值性"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "信息的性质主要包括事实性、时效性、不完备性、等级性、变换性和价值性。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s023",
          "section": "第一章",
          "number": 23,
          "type": "single",
          "stem": "大数据的属性特征是指（ ）。",
          "options": [
            {
              "key": "A",
              "text": "体量大、不确定性、价值密度低、变化速率高"
            },
            {
              "key": "B",
              "text": "体量大、多样性、价值密度高、变化速率高"
            },
            {
              "key": "C",
              "text": "体量大、多样性、价值密度低、变化速率高"
            },
            {
              "key": "D",
              "text": "体量大、多样性、价值密度低、变化速率低"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "大数据的特征通常概括为体量大、多样性、价值密度低、变化速率高，即 4V 特征。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s024",
          "section": "第一章",
          "number": 24,
          "type": "single",
          "stem": "按照不同级别管理者对管理信息的需要，通常把管理信息分为以下三级：（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业级、工厂级、车间级"
            },
            {
              "key": "B",
              "text": "工厂级、车间级、工段级"
            },
            {
              "key": "C",
              "text": "厂级、处级、科级"
            },
            {
              "key": "D",
              "text": "战略级、策略级、作业级"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "按不同级别管理者的需要，管理信息通常分为战略级、策略级和作业级三级。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s025",
          "section": "第一章",
          "number": 25,
          "type": "single",
          "stem": "企业中使用了管理信息系统后，中层管理人员（ ）。",
          "options": [
            {
              "key": "A",
              "text": "将不再被需要"
            },
            {
              "key": "B",
              "text": "可集中精力去做分析工作"
            },
            {
              "key": "C",
              "text": "可继续做原来的工作"
            },
            {
              "key": "D",
              "text": "可从事其他工作"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "使用管理信息系统后，中层管理人员可从繁琐事务中解脱，集中精力从事分析与决策工作。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s026",
          "section": "第二章",
          "number": 26,
          "type": "single",
          "stem": "战略管理层所需信息的特性是( )。",
          "options": [
            {
              "key": "A",
              "text": "精度高、使用频率低、主要来自外部"
            },
            {
              "key": "B",
              "text": "精度低、使用频率低、主要来自内部"
            },
            {
              "key": "C",
              "text": "精度低、使用频率低、主要来自外部"
            },
            {
              "key": "D",
              "text": "精度低、使用频率高、主要来自内部"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "战略管理层决策面向长远和外部环境，所需信息精度低、使用频率低、主要来自外部。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s027",
          "section": "第二章",
          "number": 27,
          "type": "single",
          "stem": "管理控制属于( )。",
          "options": [
            {
              "key": "A",
              "text": "中期计划范围"
            },
            {
              "key": "B",
              "text": "长远计划范围"
            },
            {
              "key": "C",
              "text": "战略计划范围"
            },
            {
              "key": "D",
              "text": "作业计划范围"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "管理控制层主要面向战术性决策，属于中期计划范围。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s028",
          "section": "第二章",
          "number": 28,
          "type": "single",
          "stem": "管理信息系统的结构是指( )。",
          "options": [
            {
              "key": "A",
              "text": "管理信息系统的物理结构"
            },
            {
              "key": "B",
              "text": "管理信息系统的组成及各组成之间的关系"
            },
            {
              "key": "C",
              "text": "管理信息系统的软件结构"
            },
            {
              "key": "D",
              "text": "管理信息系统的硬件结构"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "管理信息系统的结构是指系统的组成以及各组成部分之间的相互关系。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s029",
          "section": "第二章",
          "number": 29,
          "type": "single",
          "stem": "管理信息系统是一个( )。",
          "options": [
            {
              "key": "A",
              "text": "网络系统"
            },
            {
              "key": "B",
              "text": "计算机系统"
            },
            {
              "key": "C",
              "text": "操作系统"
            },
            {
              "key": "D",
              "text": "人机系统"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "管理信息系统由人和计算机等共同构成，是一个人机系统。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s030",
          "section": "第二章",
          "number": 30,
          "type": "single",
          "stem": "从管理决策问题的性质来看，在运行控制层上的决策大多属于( )的问题。",
          "options": [
            {
              "key": "A",
              "text": "结构化"
            },
            {
              "key": "B",
              "text": "半结构化"
            },
            {
              "key": "C",
              "text": "非结构化"
            },
            {
              "key": "D",
              "text": "以上都有"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "运行控制层处理日常、重复、规则明确的问题，其决策大多属于结构化决策。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s031",
          "section": "第二章",
          "number": 31,
          "type": "single",
          "stem": "从管理决策问题的性质来看，在战略管理层上的决策大多属于( )的问题。",
          "options": [
            {
              "key": "A",
              "text": "结构化"
            },
            {
              "key": "B",
              "text": "半结构化"
            },
            {
              "key": "C",
              "text": "非结构化"
            },
            {
              "key": "D",
              "text": "以上都有"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "战略管理层面临长远、外部且不确定性高的问题，其决策大多属于非结构化决策。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s032",
          "section": "第二章",
          "number": 32,
          "type": "single",
          "stem": "对管理信息系统进行综合，我们可以了解到，管理信息系统是由多个功能子系统组成的，这些功能子系统又可以分为业务处理、运行控制、管理控制和( )几个主要信息处理部分。",
          "options": [
            {
              "key": "A",
              "text": "财务管理"
            },
            {
              "key": "B",
              "text": "信息管理"
            },
            {
              "key": "C",
              "text": "人力资源管理"
            },
            {
              "key": "D",
              "text": "战略管理"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "管理信息系统的功能子系统可分为业务处理、运行控制、管理控制和战略管理等主要信息处理部分。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s033",
          "section": "第二章",
          "number": 33,
          "type": "single",
          "stem": "( )是管理信息系统环境中最重要的因素之一，决定着管理信息系统应用的目标和规模。",
          "options": [
            {
              "key": "A",
              "text": "组织规模"
            },
            {
              "key": "B",
              "text": "管理的规范化程度"
            },
            {
              "key": "C",
              "text": "生产过程的特征"
            },
            {
              "key": "D",
              "text": "组织的系统性"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "组织规模是管理信息系统环境中最重要的因素之一，决定着系统应用的目标和规模。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s034",
          "section": "第二章",
          "number": 34,
          "type": "single",
          "stem": "从信息处理的工作量来看，信息处理所需资源的数量随管理任务的层次而变化，层次越高，所需信息量( )。",
          "options": [
            {
              "key": "A",
              "text": "越大"
            },
            {
              "key": "B",
              "text": "越小"
            },
            {
              "key": "C",
              "text": "不大不小"
            },
            {
              "key": "D",
              "text": "不一定"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "管理层次越高，信息越综合，所需的信息处理量和信息量越小。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s035",
          "section": "第二章",
          "number": 35,
          "type": "single",
          "stem": "开发管理信息系统的最大难点在于( )难以获得。",
          "options": [
            {
              "key": "A",
              "text": "系统数据"
            },
            {
              "key": "B",
              "text": "系统信息"
            },
            {
              "key": "C",
              "text": "系统人才"
            },
            {
              "key": "D",
              "text": "系统需求"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "开发管理信息系统的最大难点在于系统需求难以准确获得，需求不明确会导致后续开发偏离目标。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s036",
          "section": "第二章",
          "number": 36,
          "type": "single",
          "stem": "金字塔型的管理信息系统结构的底部为( )的处理和决策。",
          "options": [
            {
              "key": "A",
              "text": "结构化"
            },
            {
              "key": "B",
              "text": "半结构化"
            },
            {
              "key": "C",
              "text": "非结构化"
            },
            {
              "key": "D",
              "text": "三者都有"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "金字塔型管理信息系统结构的底部是作业层，主要进行处理和结构化决策。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s037",
          "section": "第二章",
          "number": 37,
          "type": "single",
          "stem": "通常高层管理提出的决策问题与基层管理提出的决策问题相比，在结构化程度上( )。",
          "options": [
            {
              "key": "A",
              "text": "高层管理的决策问题的结构化程度高于基层的"
            },
            {
              "key": "B",
              "text": "高层管理的决策问题的结构化程度低于基层的"
            },
            {
              "key": "C",
              "text": "两者在结构化程度上没有太大差别"
            },
            {
              "key": "D",
              "text": "以上a、b、c三种情况都可能出现。"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "高层管理决策多涉及长远和不确定因素，结构化程度低于基层管理决策。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s038",
          "section": "第二章",
          "number": 38,
          "type": "single",
          "stem": "管理信息系统的( )综合就是把不同层次的管理业务按职能综合起来。",
          "options": [
            {
              "key": "A",
              "text": "横向"
            },
            {
              "key": "B",
              "text": "纵向"
            },
            {
              "key": "C",
              "text": "纵横"
            },
            {
              "key": "D",
              "text": "交叉"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "纵向综合是把不同层次的管理业务按职能综合起来，实现上下层信息的综合处理。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s039",
          "section": "第二章",
          "number": 39,
          "type": "single",
          "stem": "一个管理信息系统的好坏主要是看它( )",
          "options": [
            {
              "key": "A",
              "text": "是否硬件先进、软件齐全"
            },
            {
              "key": "B",
              "text": "是否适合组织的目标"
            },
            {
              "key": "C",
              "text": "是否投资力量最省"
            },
            {
              "key": "D",
              "text": "是否使用计算机网络"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "评价管理信息系统的好坏，主要看它是否适合组织的目标和管理需要。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s040",
          "section": "第二章",
          "number": 40,
          "type": "single",
          "stem": "管理信息系统是一些功能子系统的联合，为不同管理层次服务。例如，在销售市场子系统中，进行销售和摊销的日常调度，按区域、按产品、按顾客的销售数量进行定期分析等，而这部分内容属于( )。",
          "options": [
            {
              "key": "A",
              "text": "业务处理"
            },
            {
              "key": "B",
              "text": "运行控制"
            },
            {
              "key": "C",
              "text": "管理控制"
            },
            {
              "key": "D",
              "text": "战略计划"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "按区域、产品、顾客进行定期销售分析等属于运行控制层的信息处理内容。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s041",
          "section": "第二章",
          "number": 41,
          "type": "single",
          "stem": "ERP 理论的形成与发展经历了( )几个阶段。",
          "options": [
            {
              "key": "A",
              "text": "MRP→MRP Ⅱ→闭环 MRP→ERP"
            },
            {
              "key": "B",
              "text": "MRP→闭环 MRP→MRP Ⅱ→ERP"
            },
            {
              "key": "C",
              "text": "MRP→MRP Ⅱ→ERP→闭环 MRP"
            },
            {
              "key": "D",
              "text": "MRP→闭环 MRP→ERP→MRP Ⅱ"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "ERP 理论的形成与发展依次经历 MRP、闭环 MRP、MRP Ⅱ 和 ERP 阶段。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s042",
          "section": "第二章",
          "number": 42,
          "type": "single",
          "stem": "管理信息系统的特点是( )。",
          "options": [
            {
              "key": "A",
              "text": "数据集中统一，应用数学模型，有预测和控制能力，面向操作人员"
            },
            {
              "key": "B",
              "text": "数据集中统一，应用人工智能，有预测和决策，面向高层管理人员"
            },
            {
              "key": "C",
              "text": "数据集中统一，应用数学模型，有预测和控制能力，面向管理和决策"
            },
            {
              "key": "D",
              "text": "应用数学模型，有预测和决策能力，应用人工智能，面向管理人员"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "管理信息系统具有数据集中统一、应用数学模型、具备预测和控制能力、面向管理和决策等特点。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s043",
          "section": "第二章",
          "number": 43,
          "type": "single",
          "stem": "某公司把库存物资出入库和出入库财务记账处理综合成一个应用子系统，这种子系统是将( )职能关联在一起。",
          "options": [
            {
              "key": "A",
              "text": "供销和生产"
            },
            {
              "key": "B",
              "text": "供销和财务"
            },
            {
              "key": "C",
              "text": "财务和生产"
            },
            {
              "key": "D",
              "text": "供销和市场"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "库存物资出入库属于供销业务，财务记账属于财务职能，将该处理综合为一个子系统是把供销和财务职能关联在一起。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s044",
          "section": "第二章",
          "number": 44,
          "type": "single",
          "stem": "计算机集成制造系统主要组成为( )。",
          "options": [
            {
              "key": "A",
              "text": "管理信息系统、决策支持系统和战略信息系统"
            },
            {
              "key": "B",
              "text": "管理信息系统、计算机辅助设计系统和计算机辅助制造系统"
            },
            {
              "key": "C",
              "text": "管理信息系统、决策支持系统和专家系统"
            },
            {
              "key": "D",
              "text": "管理信息系统、执行信息系统和专家系统"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "计算机集成制造系统主要由管理信息系统、计算机辅助设计系统和计算机辅助制造系统组成。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s045",
          "section": "第二章",
          "number": 45,
          "type": "single",
          "stem": "管理的职能主要包括( )。",
          "options": [
            {
              "key": "A",
              "text": "计划、控制、监督、协调"
            },
            {
              "key": "B",
              "text": "计划、组织、领导、控制"
            },
            {
              "key": "C",
              "text": "组织、领导、监督、控制"
            },
            {
              "key": "D",
              "text": "组织、领导、协调、控制"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "管理的基本职能主要包括计划、组织、领导和控制。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s046",
          "section": "第二章",
          "number": 46,
          "type": "single",
          "stem": "ERP 系统的核心功能是( )。",
          "options": [
            {
              "key": "A",
              "text": "物料需求"
            },
            {
              "key": "B",
              "text": "财务管理"
            },
            {
              "key": "C",
              "text": "销售管理"
            },
            {
              "key": "D",
              "text": "生产计划与控制管理"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "ERP 系统的核心功能是生产计划与控制管理，其他模块围绕生产计划与控制展开。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s047",
          "section": "第二章",
          "number": 47,
          "type": "single",
          "stem": "不属于联机实时处理方式的情况是( )。",
          "options": [
            {
              "key": "A",
              "text": "需要反应迅速的数据处理"
            },
            {
              "key": "B",
              "text": "负荷易产生波动的数据处理"
            },
            {
              "key": "C",
              "text": "数据收集费用较高的数据处理"
            },
            {
              "key": "D",
              "text": "固定周期的数据处理"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "固定周期的数据处理适合成批处理，不属于联机实时处理方式。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s048",
          "section": "第二章",
          "number": 48,
          "type": "single",
          "stem": "企业资源计划(ERP)的核心是( )。",
          "options": [
            {
              "key": "A",
              "text": "MRP"
            },
            {
              "key": "B",
              "text": "MRP Ⅱ"
            },
            {
              "key": "C",
              "text": "JIT"
            },
            {
              "key": "D",
              "text": "CAM"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "ERP 以 MRP（物料需求计划）为核心，并在 MRP Ⅱ 等基础上扩展企业资源管理功能。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s049",
          "section": "第二章",
          "number": 49,
          "type": "single",
          "stem": "管理信息系统概念的正确描述之一是( )。",
          "options": [
            {
              "key": "A",
              "text": "由计算机、网络等组成的应用系统"
            },
            {
              "key": "B",
              "text": "由计算机、数据库等组成的信息处理系统"
            },
            {
              "key": "C",
              "text": "由计算机、人等组成的社会技术系统"
            },
            {
              "key": "D",
              "text": "由计算机、数学模型等组成的管理决策系统"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "管理信息系统是由计算机、人等多种要素组成的社会技术系统。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s050",
          "section": "第二章",
          "number": 50,
          "type": "single",
          "stem": "MRP Ⅱ适用于( )",
          "options": [
            {
              "key": "A",
              "text": "小批量，多品种"
            },
            {
              "key": "B",
              "text": "大批量，多品种"
            },
            {
              "key": "C",
              "text": "小批量，少品种"
            },
            {
              "key": "D",
              "text": "大批量，少品种"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "MRP Ⅱ 适用于小批量、多品种的生产环境，能够按需求和产品结构组织生产。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s051",
          "section": "第二章",
          "number": 51,
          "type": "single",
          "stem": "管理信息系统是一个广泛的概念，下列不属于管理信息系统范畴的是( )。",
          "options": [
            {
              "key": "A",
              "text": "业务信息系统"
            },
            {
              "key": "B",
              "text": "管理信息系统"
            },
            {
              "key": "C",
              "text": "决策支持系统"
            },
            {
              "key": "D",
              "text": "专家系统"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "专家系统属于人工智能与知识工程范畴，不属于管理信息系统范畴。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s052",
          "section": "第二章",
          "number": 52,
          "type": "single",
          "stem": "管理信息系统的应用离不开一定的环境和条件，环境具体指的是( )。",
          "options": [
            {
              "key": "A",
              "text": "组织所处的自然环境"
            },
            {
              "key": "B",
              "text": "组织所处的社会环境"
            },
            {
              "key": "C",
              "text": "组织内外各种因素的综合"
            },
            {
              "key": "D",
              "text": "组织所处的自然环境和社会环境的综合"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "管理信息系统的环境是指组织内外各种因素的综合，而不仅是自然环境或社会环境。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s053",
          "section": "第二章",
          "number": 53,
          "type": "single",
          "stem": "ERP 目标是通过( )方式的实施使管理体系运行更加顺畅。",
          "options": [
            {
              "key": "A",
              "text": "供应链管理"
            },
            {
              "key": "B",
              "text": "精益生产"
            },
            {
              "key": "C",
              "text": "集成化市场营销"
            },
            {
              "key": "D",
              "text": "工程管理"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "ERP 通过精益生产等方式实施，使企业管理体系运行更加顺畅。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s054",
          "section": "第二章",
          "number": 54,
          "type": "single",
          "stem": "企业的( )是计划的最高层次，是企业总目标的具体体现。",
          "options": [
            {
              "key": "A",
              "text": "经营计划"
            },
            {
              "key": "B",
              "text": "主生产计划"
            },
            {
              "key": "C",
              "text": "生产计划大纲"
            },
            {
              "key": "D",
              "text": "物料需求计划"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "企业经营计划是计划的最高层次，是企业总目标的具体体现。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s055",
          "section": "第二章",
          "number": 55,
          "type": "single",
          "stem": "ERP在 MRP Ⅱ的基础上，向外增加了( )功能和供应链管理功能。",
          "options": [
            {
              "key": "A",
              "text": "销售管理"
            },
            {
              "key": "B",
              "text": "财务管理"
            },
            {
              "key": "C",
              "text": "战略决策"
            },
            {
              "key": "D",
              "text": "集成管理"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "ERP 在 MRP Ⅱ 基础上向外增加了战略决策功能和供应链管理功能。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s056",
          "section": "第三章",
          "number": 56,
          "type": "single",
          "stem": "下面的系统中，( )必须是实时系统。",
          "options": [
            {
              "key": "A",
              "text": "销售数据统计系统"
            },
            {
              "key": "B",
              "text": "航空订票系统"
            },
            {
              "key": "C",
              "text": "计算机辅助设计系统"
            },
            {
              "key": "D",
              "text": "计算机激光排版系统"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "航空订票系统需要实时处理航班、座位和订票请求，属于实时系统。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s057",
          "section": "第三章",
          "number": 57,
          "type": "single",
          "stem": "在计算机信息处理中，数据组织的层次是( )。",
          "options": [
            {
              "key": "A",
              "text": "数据、记录、文档、数据库"
            },
            {
              "key": "B",
              "text": "数据、记录、文件、数据库"
            },
            {
              "key": "C",
              "text": "数据项、记录、字段、数据库"
            },
            {
              "key": "D",
              "text": "数据项、记录、文件、数据库"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "按本题教材划分，计算机信息处理中数据组织的层次依次为数据、记录、文档、数据库。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s058",
          "section": "第三章",
          "number": 58,
          "type": "single",
          "stem": "对于“指针”和“链”，下面的说法正确的是( )。",
          "options": [
            {
              "key": "A",
              "text": "它们是数据物理组织的两种形式"
            },
            {
              "key": "B",
              "text": "它们是数据逻辑组织的两种形式"
            },
            {
              "key": "C",
              "text": "它们是数据物理组织的两种基本工具"
            },
            {
              "key": "D",
              "text": "它们是数据逻辑组织的两种基本工具"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "指针和链用于表示数据项或记录之间的逻辑联系，是数据逻辑组织的两种基本工具。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s059",
          "section": "第三章",
          "number": 59,
          "type": "single",
          "stem": "员工号和年龄是某数据库的两个字段，执行命令“SORT TO ZGDE ON 员工号/A，年龄”后的结果是( )。",
          "options": [
            {
              "key": "A",
              "text": "按员工号的升序排列，按年龄的降序排列"
            },
            {
              "key": "B",
              "text": "按员工号的降序排列，按年龄的升序排列"
            },
            {
              "key": "C",
              "text": "按员工号和年龄的升序排列"
            },
            {
              "key": "D",
              "text": "按员工号和年龄的降序排列"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "该排序命令先按员工号降序排列，再按年龄升序排列。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s060",
          "section": "第三章",
          "number": 60,
          "type": "single",
          "stem": "数据库管理系统能实现对数据库中数据的查询、插入、修改和删除，这类功能被称为( )。",
          "options": [
            {
              "key": "A",
              "text": "数据定义"
            },
            {
              "key": "B",
              "text": "数据管理"
            },
            {
              "key": "C",
              "text": "数据操纵"
            },
            {
              "key": "D",
              "text": "数据控制"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "对数据库中数据进行查询、插入、修改和删除属于数据库的数据操纵功能。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s061",
          "section": "第三章",
          "number": 61,
          "type": "single",
          "stem": "计算机网络拓扑结构主要取决于它的( )。",
          "options": [
            {
              "key": "A",
              "text": "资源子网"
            },
            {
              "key": "B",
              "text": "FDDI网"
            },
            {
              "key": "C",
              "text": "通信子网"
            },
            {
              "key": "D",
              "text": "城域网"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "计算机网络拓扑结构主要取决于负责数据转发与传输的通信子网。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s062",
          "section": "第三章",
          "number": 62,
          "type": "single",
          "stem": "TCP/IP 参考模型中的主机-网络层对应于 OSIRM 中的( )。",
          "options": [
            {
              "key": "A",
              "text": "网络层"
            },
            {
              "key": "B",
              "text": "物理层"
            },
            {
              "key": "C",
              "text": "数据链路层"
            },
            {
              "key": "D",
              "text": "物理层与数据链路层"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "按本题所采用的对应关系，TCP/IP 参考模型中的主机-网络层对应 OSI 参考模型的网络层。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s063",
          "section": "第三章",
          "number": 63,
          "type": "single",
          "stem": "将软件作为服务的云计算服务类型是( )。",
          "options": [
            {
              "key": "A",
              "text": "SaaS"
            },
            {
              "key": "B",
              "text": "PaaS"
            },
            {
              "key": "C",
              "text": "DaaS"
            },
            {
              "key": "D",
              "text": "IaaS"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "IaaS 是云计算中提供基础设施即服务的类型，本题对应选项 D。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s064",
          "section": "第三章",
          "number": 64,
          "type": "single",
          "stem": "将各类制造资源和制造能力虚拟化，并对虚拟的制造资源和制造能力进行智能化管理的一类新型制造服务模式是( )。",
          "options": [
            {
              "key": "A",
              "text": "敏捷制造"
            },
            {
              "key": "B",
              "text": "智能制造"
            },
            {
              "key": "C",
              "text": "云制造"
            },
            {
              "key": "D",
              "text": "柔性制造"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "敏捷制造强调对市场变化快速响应并灵活组织制造资源，本题按此归类。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s065",
          "section": "第三章",
          "number": 65,
          "type": "single",
          "stem": "为减少多媒体数据所占存储空间而采用了( )。",
          "options": [
            {
              "key": "A",
              "text": "存储缓冲技术"
            },
            {
              "key": "B",
              "text": "压缩/解压技术"
            },
            {
              "key": "C",
              "text": "多通道技术"
            },
            {
              "key": "D",
              "text": "流水线技术"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "多媒体数据通常采用压缩/解压技术减少所占存储空间。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s066",
          "section": "第三章",
          "number": 66,
          "type": "single",
          "stem": "Intranet是目前企业互联内部各类信息系统时常用的基础设施，对于( )的企业尤为重要。",
          "options": [
            {
              "key": "A",
              "text": "分支机构分布较广"
            },
            {
              "key": "B",
              "text": "员工数较多"
            },
            {
              "key": "C",
              "text": "客户数较多"
            },
            {
              "key": "D",
              "text": "供应商较多"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "Intranet 便于企业内部信息共享，对于分支机构分布较广的企业尤为重要。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s067",
          "section": "第三章",
          "number": 67,
          "type": "single",
          "stem": "Extranet是合作企业之间交互信息的基础设施,在以下 Extranet的好处中,( )是最为重要和最具价值的。",
          "options": [
            {
              "key": "A",
              "text": "上游企业可以查询其客户的原材料库存信息，以便及时供货"
            },
            {
              "key": "B",
              "text": "下游企业可以查询自己订单的执行进展情况，以便安排好生产计划"
            },
            {
              "key": "C",
              "text": "使供应链中企业的协同效应有显著的提高"
            },
            {
              "key": "D",
              "text": "为电子商务系统作用的更好发挥提供技术支持"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "Extranet 将企业间信息交互扩展到供应链，其最重要、最具价值的好处是显著提高供应链中企业的协同效应。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s068",
          "section": "第三章",
          "number": 68,
          "type": "single",
          "stem": "NoSQL 数据库是指( )。",
          "options": [
            {
              "key": "A",
              "text": "非关系型数据库"
            },
            {
              "key": "B",
              "text": "关系型数据库"
            },
            {
              "key": "C",
              "text": "层次化数据库"
            },
            {
              "key": "D",
              "text": "既包含非关系型数据库，也包含关系型数据库"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "NoSQL 即“Not Only SQL”，既包含非关系型数据库，也可与关系型数据库并存。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s069",
          "section": "第三章",
          "number": 69,
          "type": "single",
          "stem": "下面的( )没有使用物联网技术。",
          "options": [
            {
              "key": "A",
              "text": "温室大棚控制系统"
            },
            {
              "key": "B",
              "text": "工资管理系统"
            },
            {
              "key": "C",
              "text": "电力设备在线监测系统"
            },
            {
              "key": "D",
              "text": "交通信号控制系统"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "工资管理系统主要处理人事与财务数据，没有使用物联网技术；其他系统均涉及传感器或联网设备。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s070",
          "section": "第三章",
          "number": 70,
          "type": "single",
          "stem": "MapReduce是( )提出的一种大规模数据的分布式处理模型，用于大规模数据集的并行计算。其主要通过映射(map)和化简(reduce)两种操作，实现对海量数据的搜索、挖掘、分析与理解。",
          "options": [
            {
              "key": "A",
              "text": "亚马逊"
            },
            {
              "key": "B",
              "text": "惠普"
            },
            {
              "key": "C",
              "text": "IBM"
            },
            {
              "key": "D",
              "text": "谷歌"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "MapReduce 是谷歌提出的大规模数据分布式并行处理模型。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s071",
          "section": "第三章",
          "number": 71,
          "type": "single",
          "stem": "由某些特定对象形成的同类记录的集合构成了( )。",
          "options": [
            {
              "key": "A",
              "text": "数据库"
            },
            {
              "key": "B",
              "text": "文件"
            },
            {
              "key": "C",
              "text": "文件系统"
            },
            {
              "key": "D",
              "text": "数据结构"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "由某些特定对象形成的同类记录的集合构成文件。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s072",
          "section": "第三章",
          "number": 72,
          "type": "single",
          "stem": "不属于IBM公司从技术视角所描述的大数据4V特征的是( )",
          "options": [
            {
              "key": "A",
              "text": "vertical"
            },
            {
              "key": "B",
              "text": "velocity"
            },
            {
              "key": "C",
              "text": "variety"
            },
            {
              "key": "D",
              "text": "veracity"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "IBM 从技术视角描述的大数据 4V 特征包括 volume、variety、velocity、veracity，不包括 vertical。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s073",
          "section": "第三章",
          "number": 73,
          "type": "single",
          "stem": "下面数据中，( )不能称为大数据。",
          "options": [
            {
              "key": "A",
              "text": "某高校学生名单数据"
            },
            {
              "key": "B",
              "text": "脸书评论数据"
            },
            {
              "key": "C",
              "text": "淘宝购物数据"
            },
            {
              "key": "D",
              "text": "公安视频监控数据"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "某高校学生名单数据规模有限、结构简单，不能称为大数据；其余选项均为海量数据。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s074",
          "section": "第三章",
          "number": 74,
          "type": "single",
          "stem": "工业互联网为( )环境下的技术创新、制造模式创新和商业模式创新提供了坚实的技术基础。",
          "options": [
            {
              "key": "A",
              "text": "智慧农业"
            },
            {
              "key": "B",
              "text": "智能制造"
            },
            {
              "key": "C",
              "text": "智慧旅游"
            },
            {
              "key": "D",
              "text": "移动互联网"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "工业互联网为智能制造环境下的技术创新、制造模式创新和商业模式创新提供技术基础。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s075",
          "section": "第三章",
          "number": 75,
          "type": "single",
          "stem": "关于数据的树型组织，下面说法正确的是( )。",
          "options": [
            {
              "key": "A",
              "text": "每一个记录可以有任意数量的指针指向它或离开它"
            },
            {
              "key": "B",
              "text": "任一数据项可与其他数据项相联系"
            },
            {
              "key": "C",
              "text": "它是将记录按层次关系建立起来的一种数据组织形式"
            },
            {
              "key": "D",
              "text": "它是数据物理组织的一种形式"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "树型组织是将记录按层次关系建立起来的一种数据组织形式。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s076",
          "section": "第三章",
          "number": 76,
          "type": "single",
          "stem": "交换式局域网增加带宽的方法是在交换机端口节点之间建立( )。",
          "options": [
            {
              "key": "A",
              "text": "并发连接"
            },
            {
              "key": "B",
              "text": "点一点连接"
            },
            {
              "key": "C",
              "text": "物理连接"
            },
            {
              "key": "D",
              "text": "数据连接"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "交换式局域网通过在交换机端口节点之间建立并发连接来增加带宽。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s077",
          "section": "第三章",
          "number": 77,
          "type": "single",
          "stem": "下面关于文件存储的说法，正确的是( )。",
          "options": [
            {
              "key": "A",
              "text": "一个存储器上可以有几个文件，反之，一个文件也可占用几个存储器"
            },
            {
              "key": "B",
              "text": "一个存储器上可以有几个文件，但一个文件只能存储在一个存储器上"
            },
            {
              "key": "C",
              "text": "一个存储器只能存储一个文件，但一个文件可以占用多个存储器"
            },
            {
              "key": "D",
              "text": "一个存储器只能存储一个文件，且一个文件也只能存储在一个存储器上"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "一个存储器上可以存放多个文件，一个文件也可以占用多个存储器。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s078",
          "section": "第三章",
          "number": 78,
          "type": "single",
          "stem": "组建计算机网络的目的是为了能够共享资源，这里的计算机资源主要是指硬件、软件与( )。",
          "options": [
            {
              "key": "A",
              "text": "大型机"
            },
            {
              "key": "B",
              "text": "通信系统"
            },
            {
              "key": "C",
              "text": "服务器"
            },
            {
              "key": "D",
              "text": "数据"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "计算机网络共享的资源主要包括硬件、软件与数据。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s079",
          "section": "第三章",
          "number": 79,
          "type": "single",
          "stem": "计算机网络与分布系统之间的区别主要是( )。",
          "options": [
            {
              "key": "A",
              "text": "系统物理结构"
            },
            {
              "key": "B",
              "text": "系统高层软件"
            },
            {
              "key": "C",
              "text": "传输介质"
            },
            {
              "key": "D",
              "text": "服务器类型"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "计算机网络与分布式系统的主要区别在于高层软件：分布式系统对用户透明，强调统一管理。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s080",
          "section": "第三章",
          "number": 80,
          "type": "single",
          "stem": "在数据库系统中，数据存取的最小单位是( )。",
          "options": [
            {
              "key": "A",
              "text": "字节"
            },
            {
              "key": "B",
              "text": "数据项"
            },
            {
              "key": "C",
              "text": "记录"
            },
            {
              "key": "D",
              "text": "文件"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "在本题所采用的数据库层次中，记录是数据存取的基本单位。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s081",
          "section": "第四章",
          "number": 81,
          "type": "single",
          "stem": "诺兰阶段模型把信息系统的成长过程划分为（ ）阶段。",
          "options": [
            {
              "key": "A",
              "text": "三个"
            },
            {
              "key": "B",
              "text": "四个"
            },
            {
              "key": "C",
              "text": "五个"
            },
            {
              "key": "D",
              "text": "六个"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "诺兰阶段模型把信息系统的成长过程划分为初装、扩展、控制、集成、数据管理和成熟六个阶段。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s082",
          "section": "第四章",
          "number": 82,
          "type": "single",
          "stem": "信息系统发展的（ ）理论被称为诺兰阶段模型。",
          "options": [
            {
              "key": "A",
              "text": "成熟"
            },
            {
              "key": "B",
              "text": "形成"
            },
            {
              "key": "C",
              "text": "优化"
            },
            {
              "key": "D",
              "text": "阶段"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "信息系统发展的阶段理论被称为诺兰阶段模型。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s083",
          "section": "第四章",
          "number": 83,
          "type": "single",
          "stem": "MIS 的战略规划可以作为将来考核（ ）工作的标准。",
          "options": [
            {
              "key": "A",
              "text": "系统分析"
            },
            {
              "key": "B",
              "text": "系统设计"
            },
            {
              "key": "C",
              "text": "系统实施"
            },
            {
              "key": "D",
              "text": "系统开发"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "MIS 战略规划为后续建设提供依据，可作为将来考核系统开发工作的标准。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s084",
          "section": "第四章",
          "number": 84,
          "type": "single",
          "stem": "MIS 战略规划的组织除了包括成立一个领导小组、进行人员培训外，还包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "制定规划"
            },
            {
              "key": "B",
              "text": "规定进度"
            },
            {
              "key": "C",
              "text": "研究资料"
            },
            {
              "key": "D",
              "text": "明确问题"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "MIS 战略规划的组织除成立领导小组、进行人员培训外，还包括规定规划工作的进度。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s085",
          "section": "第四章",
          "number": 85,
          "type": "single",
          "stem": "BSP 法的优点在于能保证（ ）独立于企业的组织机构。",
          "options": [
            {
              "key": "A",
              "text": "信息系统"
            },
            {
              "key": "B",
              "text": "数据类"
            },
            {
              "key": "C",
              "text": "管理功能"
            },
            {
              "key": "D",
              "text": "系统规划"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "BSP 法能保证信息系统独立于企业组织机构，使系统具有较好的适应性。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s086",
          "section": "第四章",
          "number": 86,
          "type": "single",
          "stem": "（ ）指的是企业管理中必要的逻辑上相关的、为了完成某种管理功能的一组活动。",
          "options": [
            {
              "key": "A",
              "text": "管理流程"
            },
            {
              "key": "B",
              "text": "业务过程"
            },
            {
              "key": "C",
              "text": "系统规划"
            },
            {
              "key": "D",
              "text": "开发方法"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "业务过程是指企业管理中必要的、逻辑上相关的、为完成某种管理功能的一组活动。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s087",
          "section": "第四章",
          "number": 87,
          "type": "single",
          "stem": "U/C矩阵是用来进行（ ）的方法。",
          "options": [
            {
              "key": "A",
              "text": "系统开发"
            },
            {
              "key": "B",
              "text": "系统分析"
            },
            {
              "key": "C",
              "text": "子系统划分"
            },
            {
              "key": "D",
              "text": "系统规划"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "U/C 矩阵是系统规划中用于划分子系统的方法。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s088",
          "section": "第四章",
          "number": 88,
          "type": "single",
          "stem": "定义信息系统总体结构的目的是刻画未来信息系统的框架和相应的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "功能组"
            },
            {
              "key": "B",
              "text": "开发方案"
            },
            {
              "key": "C",
              "text": "开发顺序"
            },
            {
              "key": "D",
              "text": "数据类"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "定义信息系统总体结构旨在刻画未来信息系统的框架和相应的数据类。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s089",
          "section": "第四章",
          "number": 89,
          "type": "single",
          "stem": "结构化系统开发方法在开发策略上强调（ ）。",
          "options": [
            {
              "key": "A",
              "text": "自上而下"
            },
            {
              "key": "B",
              "text": "自下而上"
            },
            {
              "key": "C",
              "text": "系统调查"
            },
            {
              "key": "D",
              "text": "系统设计"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "结构化系统开发方法在开发策略上强调自上而下，从总体到局部逐步展开。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s090",
          "section": "第四章",
          "number": 90,
          "type": "single",
          "stem": "原型法贯彻的是（ ）的开发策略。",
          "options": [
            {
              "key": "A",
              "text": "自上而下"
            },
            {
              "key": "B",
              "text": "自下而上"
            },
            {
              "key": "C",
              "text": "系统调查"
            },
            {
              "key": "D",
              "text": "系统设计"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "原型法贯彻自下而上的开发策略，通过快速构建原型并不断迭代完善系统。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s091",
          "section": "第四章",
          "number": 91,
          "type": "single",
          "stem": "CASE 能够全面支持除系统调查外的每一个开发步骤，CASE 是以下哪组英文单词的简称（ ）?",
          "options": [
            {
              "key": "A",
              "text": "computer aided software engineering"
            },
            {
              "key": "B",
              "text": "centre for advanced studies in environment"
            },
            {
              "key": "C",
              "text": "computer aided studies engineering"
            },
            {
              "key": "D",
              "text": "cooperation aimed standard edition"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "CASE 是 Computer Aided Software Engineering（计算机辅助软件工程）的简称。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s092",
          "section": "第四章",
          "number": 92,
          "type": "single",
          "stem": "BPR 不是以下哪个术语的简称（ ）?",
          "options": [
            {
              "key": "A",
              "text": "企业流程重组"
            },
            {
              "key": "B",
              "text": "业务流程重组"
            },
            {
              "key": "C",
              "text": "业务流程再造"
            },
            {
              "key": "D",
              "text": "企业系统规划法"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "BPR 是企业流程重组、业务流程重组或业务流程再造的简称，不是企业系统规划法（BSP）。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s093",
          "section": "第四章",
          "number": 93,
          "type": "single",
          "stem": "企业系统规划法(BSP)是信息系统专用的一种规划方法，该方法不包括下述哪项内容（ ）?",
          "options": [
            {
              "key": "A",
              "text": "定义业务过程"
            },
            {
              "key": "B",
              "text": "业务流程重组"
            },
            {
              "key": "C",
              "text": "定义数据类和信息系统总体结构"
            },
            {
              "key": "D",
              "text": "完成数据库设计"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "BSP 包括定义业务过程、定义数据类和信息系统总体结构等内容；完成数据库设计属于后续系统设计阶段。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s094",
          "section": "第四章",
          "number": 94,
          "type": "single",
          "stem": "系统规划工作主要面向（ ）。",
          "options": [
            {
              "key": "A",
              "text": "高层管理人员"
            },
            {
              "key": "B",
              "text": "中层管理人员"
            },
            {
              "key": "C",
              "text": "操作员"
            },
            {
              "key": "D",
              "text": "软件开发人员"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "系统规划工作面向全局和长远，主要面向高层管理人员。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s095",
          "section": "第四章",
          "number": 95,
          "type": "single",
          "stem": "（ ）是企业系统规划法(BSP)的核心。",
          "options": [
            {
              "key": "A",
              "text": "定义企业管理目标"
            },
            {
              "key": "B",
              "text": "识别业务过程"
            },
            {
              "key": "C",
              "text": "定义数据类"
            },
            {
              "key": "D",
              "text": "定义信息结构"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "企业系统规划法（BSP）的核心是识别业务过程。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s096",
          "section": "第四章",
          "number": 96,
          "type": "single",
          "stem": "大型企业在制订信息系统战略规划时会成立规划小组，小组中不会出现的人物或角色是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业总经理"
            },
            {
              "key": "B",
              "text": "财务总监"
            },
            {
              "key": "C",
              "text": "企业基层员工"
            },
            {
              "key": "D",
              "text": "IT咨询机构"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "大型企业信息系统规划小组通常由企业高层、财务等业务负责人和 IT 咨询人员组成，一般不包括基层员工。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s097",
          "section": "第四章",
          "number": 97,
          "type": "single",
          "stem": "信息系统战略规划的方法不包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业信息规划法"
            },
            {
              "key": "B",
              "text": "关键成功因素法"
            },
            {
              "key": "C",
              "text": "螺旋法"
            },
            {
              "key": "D",
              "text": "战略目标集转换法"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "信息系统战略规划的常用方法包括企业信息规划法、关键成功因素法和战略目标集转换法等，不包括螺旋法。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s098",
          "section": "第四章",
          "number": 98,
          "type": "single",
          "stem": "大型企业在进行信息化建设时通常要先完成系统规划，以下关于系统规划错误的说法是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统规划任务可以外包给专业的 IT 咨询公司进行"
            },
            {
              "key": "B",
              "text": "系统规划制定的解决方案应涵盖企业流程中的所有需求细节"
            },
            {
              "key": "C",
              "text": "规划的主要任务是划分企业的各个信息系统并明确它们之间的关系"
            },
            {
              "key": "D",
              "text": "系统规划应制定企业各信息系统的开发顺序和开发计划"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "系统规划主要提出总体方案、划分子系统并明确相互关系，具体开发顺序和开发计划需结合后续阶段确定，D 说法错误。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s099",
          "section": "第四章",
          "number": 99,
          "type": "single",
          "stem": "系统规划阶段会提出系统的总体方案，并对方案进行可行性分析，具体包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "业务可行性、操作可行性、社会可行性"
            },
            {
              "key": "B",
              "text": "技术可行性、业务可行性、操作可行性"
            },
            {
              "key": "C",
              "text": "经济可行性、技术可行性、社会可行性"
            },
            {
              "key": "D",
              "text": "经济可行性、业务可行性、社会可行性"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "系统规划阶段的可行性分析包括经济可行性、技术可行性和社会可行性。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s100",
          "section": "第四章",
          "number": 100,
          "type": "single",
          "stem": "（ ）是目前应用得最普遍的一种开发方法。",
          "options": [
            {
              "key": "A",
              "text": "结构化开发方法"
            },
            {
              "key": "B",
              "text": "原型法"
            },
            {
              "key": "C",
              "text": "面向对象开发方法"
            },
            {
              "key": "D",
              "text": "CASE 方法"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "结构化开发方法是目前应用最普遍的一种信息系统开发方法。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s101",
          "section": "第五章",
          "number": 101,
          "type": "single",
          "stem": "表格分配图是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据流程调查使用的工具"
            },
            {
              "key": "B",
              "text": "编程工具"
            },
            {
              "key": "C",
              "text": "系统设计工具"
            },
            {
              "key": "D",
              "text": "管理业务调查使用的工具"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "表格分配图是管理业务调查中用来描述业务处理与信息流向的工具。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s102",
          "section": "第五章",
          "number": 102,
          "type": "single",
          "stem": "开发 MIS 的系统分析阶段的任务是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "完成新系统的逻辑设计"
            },
            {
              "key": "B",
              "text": "完成新系统的功能分析"
            },
            {
              "key": "C",
              "text": "完成新系统的物理设计"
            },
            {
              "key": "D",
              "text": "完成新系统的数据分析"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "系统分析阶段的任务是完成新系统的逻辑设计，构建新系统的逻辑模型。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s103",
          "section": "第五章",
          "number": 103,
          "type": "single",
          "stem": "数据字典建立应从（ ）阶段开始。",
          "options": [
            {
              "key": "A",
              "text": "系统设计"
            },
            {
              "key": "B",
              "text": "系统分析"
            },
            {
              "key": "C",
              "text": "系统实施"
            },
            {
              "key": "D",
              "text": "系统规划"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据字典的建立应从系统分析阶段开始，并贯穿后续分析与设计过程。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s104",
          "section": "第五章",
          "number": 104,
          "type": "single",
          "stem": "对一个企业供、销、存管理信息系统而言，（ ）是外部实体。",
          "options": [
            {
              "key": "A",
              "text": "仓库"
            },
            {
              "key": "B",
              "text": "计划科"
            },
            {
              "key": "C",
              "text": "供应科"
            },
            {
              "key": "D",
              "text": "销售科"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "在对供、销、存管理信息系统分析时，计划科属于系统外部实体，仓库、供应科、销售科属于内部业务环节。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s105",
          "section": "第五章",
          "number": 105,
          "type": "single",
          "stem": "数据流（ ）。",
          "options": [
            {
              "key": "A",
              "text": "也可以用来表示数据文件的存储操作"
            },
            {
              "key": "B",
              "text": "不可以用来表示数据文件的存储操作"
            },
            {
              "key": "C",
              "text": "必须流向外部实体"
            },
            {
              "key": "D",
              "text": "不应该仅是一项数据"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "在本题的描述中，数据流也可用来表示对数据文件的存储操作。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s106",
          "section": "第五章",
          "number": 106,
          "type": "single",
          "stem": "管理业务流程图可用来描述（ ）。",
          "options": [
            {
              "key": "A",
              "text": "处理功能"
            },
            {
              "key": "B",
              "text": "数据流程"
            },
            {
              "key": "C",
              "text": "作业顺序"
            },
            {
              "key": "D",
              "text": "功能结构"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "管理业务流程图用来描述业务处理中的作业顺序。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s107",
          "section": "第五章",
          "number": 107,
          "type": "single",
          "stem": "管理信息系统的开发过程不包含（ ）。",
          "options": [
            {
              "key": "A",
              "text": "设备设计过程"
            },
            {
              "key": "B",
              "text": "学习过程"
            },
            {
              "key": "C",
              "text": "人与人之间的对话过程"
            },
            {
              "key": "D",
              "text": "通过改革管理制度来适应信息系统的需要"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "管理信息系统开发过程包含学习、人员对话和管理制度改革等，不包括设备设计过程。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s108",
          "section": "第五章",
          "number": 108,
          "type": "single",
          "stem": "决策树和决策表用来描述（ ）。",
          "options": [
            {
              "key": "A",
              "text": "逻辑判断功能"
            },
            {
              "key": "B",
              "text": "决策过程"
            },
            {
              "key": "C",
              "text": "数据流程"
            },
            {
              "key": "D",
              "text": "功能关系"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "决策树和决策表用来描述处理逻辑中的逻辑判断功能。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s109",
          "section": "第五章",
          "number": 109,
          "type": "single",
          "stem": "表格分配图是系统分析阶段用来描述（ ）的。",
          "options": [
            {
              "key": "A",
              "text": "管理业务流程的图表"
            },
            {
              "key": "B",
              "text": "数据流程的图表"
            },
            {
              "key": "C",
              "text": "功能结构的图表"
            },
            {
              "key": "D",
              "text": "数据处理方式的图表"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "表格分配图是系统分析阶段用来描述管理业务流程的图表。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s110",
          "section": "第五章",
          "number": 110,
          "type": "single",
          "stem": "工资系统中员工的“电费”数据(每月按表计费)具有（ ）。",
          "options": [
            {
              "key": "A",
              "text": "固定值属性"
            },
            {
              "key": "B",
              "text": "随机变动属性"
            },
            {
              "key": "C",
              "text": "固定个体变动属性"
            },
            {
              "key": "D",
              "text": "静态特性属性"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "电费按表每月计费，员工个体固定但每月数值变动，属于固定个体变动属性。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s111",
          "section": "第五章",
          "number": 111,
          "type": "single",
          "stem": "数据流程图是描述信息系统的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "物理模型的主要工具"
            },
            {
              "key": "B",
              "text": "优化模型的主要工具"
            },
            {
              "key": "C",
              "text": "逻辑模型的主要工具"
            },
            {
              "key": "D",
              "text": "决策模型的主要工具"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "数据流程图是描述信息系统逻辑模型的主要工具。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s112",
          "section": "第五章",
          "number": 112,
          "type": "single",
          "stem": "在系统设计阶段，图5.1中的四种符号用于绘制（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据流程图"
            },
            {
              "key": "B",
              "text": "处理流程图"
            },
            {
              "key": "C",
              "text": "信息系统流程图"
            },
            {
              "key": "D",
              "text": "表格分配图"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "数据流、处理、数据存储和外部实体四种符号用于绘制数据流程图。故选 A。",
          "explanationAdjusted": false,
          "stemImages": [
            {
              "src": "assets/mis/mis-s112-stem-1.png",
              "alt": "管理信息系统 第五章 第 112 题题干配图",
              "width": 302,
              "height": 194
            }
          ]
        },
        {
          "id": "mis-s113",
          "section": "第五章",
          "number": 113,
          "type": "single",
          "stem": "描述数据流程图的基本元素包括：",
          "options": [
            {
              "key": "A",
              "text": "数据流，内部实体，处理功能，数据存储"
            },
            {
              "key": "B",
              "text": "数据流，内部实体，外部实体，信息流"
            },
            {
              "key": "C",
              "text": "数据流，信息流，物流，资金流"
            },
            {
              "key": "D",
              "text": "数据流，处理功能，外部实体，数据存储"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "数据流程图的基本元素包括数据流、处理功能、外部实体和数据存储。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s114",
          "section": "第五章",
          "number": 114,
          "type": "single",
          "stem": "系统分析报告的主要作用是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统评价的依据"
            },
            {
              "key": "B",
              "text": "系统设计的依据"
            },
            {
              "key": "C",
              "text": "系统实施的依据"
            },
            {
              "key": "D",
              "text": "系统规划的依据"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统分析报告是系统设计的依据，描述新系统的逻辑模型和需求。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s115",
          "section": "第五章",
          "number": 115,
          "type": "single",
          "stem": "数据的静态特性分析指的是分析数据的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "类型、记录的属性、取值范围、小数点后位数"
            },
            {
              "key": "B",
              "text": "类型、长度、取值范围、单位时间内发生的业务量"
            },
            {
              "key": "C",
              "text": "类型、发生的频率、密集度、结构化程度"
            },
            {
              "key": "D",
              "text": "类型、相对固定属性、结构化程度、处理性质"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据的静态特性分析包括数据类型、长度、取值范围以及单位时间内发生的业务量等。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s116",
          "section": "第五章",
          "number": 116,
          "type": "single",
          "stem": "具有固定个体变动属性的数据应当存放在（ ）。",
          "options": [
            {
              "key": "A",
              "text": "处理文件中"
            },
            {
              "key": "B",
              "text": "随机文件中"
            },
            {
              "key": "C",
              "text": "主文件中"
            },
            {
              "key": "D",
              "text": "周转文件中"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "具有固定个体变动属性的数据通常存放在周转文件中。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s117",
          "section": "第五章",
          "number": 117,
          "type": "single",
          "stem": "对系统分析人员的要求是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "熟悉计算机硬件和软件"
            },
            {
              "key": "B",
              "text": "精通本行业管理业务"
            },
            {
              "key": "C",
              "text": "精通本行业管理业务，并熟悉计算机"
            },
            {
              "key": "D",
              "text": "精通计算机，并略知管理知识"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "系统分析人员既要精通本行业管理业务，又要熟悉计算机技术。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s118",
          "section": "第五章",
          "number": 118,
          "type": "single",
          "stem": "绘制数据流程图指的是绘制（ ）。",
          "options": [
            {
              "key": "A",
              "text": "新系统的数据流程图"
            },
            {
              "key": "B",
              "text": "原系统的数据流程图"
            },
            {
              "key": "C",
              "text": "新系统和原系统的数据流程图"
            },
            {
              "key": "D",
              "text": "与计算机处理有关部分的数据流程图"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "绘制数据流程图需要同时绘制原系统和新系统的数据流程图，以便对比分析。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s119",
          "section": "第五章",
          "number": 119,
          "type": "single",
          "stem": "成批处理方式适用于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "负荷易产生波动的数据处理"
            },
            {
              "key": "B",
              "text": "需要反应迅速，但数据收集费用较高的数据处理"
            },
            {
              "key": "C",
              "text": "固定周期的数据处理"
            },
            {
              "key": "D",
              "text": "有通信设备情况的数据处理"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "成批处理方式适用于固定周期的数据处理，如定期汇总报表。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s120",
          "section": "第五章",
          "number": 120,
          "type": "single",
          "stem": "数据流的具体定义是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据处理流程图的内容"
            },
            {
              "key": "B",
              "text": "数据字典的内容"
            },
            {
              "key": "C",
              "text": "新系统边界分析的内容"
            },
            {
              "key": "D",
              "text": "数据动态特性分析的内容"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据流是数据字典中的重要条目，其具体定义属于数据字典的内容。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s121",
          "section": "第五章",
          "number": 121,
          "type": "single",
          "stem": "系统分析的首要任务是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "尽量使用户接受分析人员的观点"
            },
            {
              "key": "B",
              "text": "正确评价当前系统"
            },
            {
              "key": "C",
              "text": "彻底了解管理方法"
            },
            {
              "key": "D",
              "text": "弄清用户要求"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "系统分析的首要任务是弄清用户要求，明确系统目标。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s122",
          "section": "第五章",
          "number": 122,
          "type": "single",
          "stem": "判断表由以下几方面的内容组成：（ ）。",
          "options": [
            {
              "key": "A",
              "text": "条件、决策规则和应采取的行动"
            },
            {
              "key": "B",
              "text": "决策问题、决策规则、判断方法"
            },
            {
              "key": "C",
              "text": "环境描述、判断方法、判断规则"
            },
            {
              "key": "D",
              "text": "方案序号、判断规则、计算方法"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "判断表由条件、决策规则和应采取的行动三部分组成。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s123",
          "section": "第五章",
          "number": 123,
          "type": "single",
          "stem": "系统分析调查组的成员（ ）。",
          "options": [
            {
              "key": "A",
              "text": "不应包括本单位的领导人员"
            },
            {
              "key": "B",
              "text": "不应包括系统设计人员"
            },
            {
              "key": "C",
              "text": "应包括本单位的领导人员"
            },
            {
              "key": "D",
              "text": "必须包括程序设计人员"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "系统分析调查组应包括本单位领导人员，以便协调调查工作。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s124",
          "section": "第五章",
          "number": 124,
          "type": "single",
          "stem": "（ ）指的是为完成企业目标或任务的、逻辑上相关的、跨越时空的一系列业务活动。",
          "options": [
            {
              "key": "A",
              "text": "数据流程"
            },
            {
              "key": "B",
              "text": "业务流程"
            },
            {
              "key": "C",
              "text": "系统规划"
            },
            {
              "key": "D",
              "text": "数据字典"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "业务流程是指为完成企业目标或任务、逻辑上相关且跨越时空的一系列业务活动。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s125",
          "section": "第五章",
          "number": 125,
          "type": "single",
          "stem": "系统分析阶段的主要成果是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "DFD图"
            },
            {
              "key": "B",
              "text": "系统流程图"
            },
            {
              "key": "C",
              "text": "详细调查报告"
            },
            {
              "key": "D",
              "text": "系统分析说明书"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "系统分析阶段的主要成果是系统分析说明书，它描述新系统的逻辑模型。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s126",
          "section": "第六章",
          "number": 126,
          "type": "single",
          "stem": "物理模型设计是系统开发的（ ）阶段的任务。",
          "options": [
            {
              "key": "A",
              "text": "信息系统流程图设计"
            },
            {
              "key": "B",
              "text": "系统设计"
            },
            {
              "key": "C",
              "text": "系统分析"
            },
            {
              "key": "D",
              "text": "系统规划"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "物理模型设计是系统设计阶段的任务，主要确定系统的物理实现方案。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s127",
          "section": "第六章",
          "number": 127,
          "type": "single",
          "stem": "磁盘文件是一种（ ）。",
          "options": [
            {
              "key": "A",
              "text": "输入文件"
            },
            {
              "key": "B",
              "text": "输出文件"
            },
            {
              "key": "C",
              "text": "输入输出文件"
            },
            {
              "key": "D",
              "text": "周转文件"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "磁盘文件既可用于输入也可用于输出，属于输入输出文件。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s128",
          "section": "第六章",
          "number": 128,
          "type": "single",
          "stem": "用质数法确定代码结构中的校验位时，校验位的取值是质数法中的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "权"
            },
            {
              "key": "B",
              "text": "模"
            },
            {
              "key": "C",
              "text": "除得的商"
            },
            {
              "key": "D",
              "text": "除得的余数"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "质数法确定校验位时，用加权和除以模，取所得余数作为校验位。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s129",
          "section": "第六章",
          "number": 129,
          "type": "single",
          "stem": "区间码是把数据项分成若干组，用区间码的每一区间代表一个组，在码中（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数字的值代表一定意义，但数字的位置是无意义的"
            },
            {
              "key": "B",
              "text": "数字的位置代表一定意义，但数据的值是没有意义的"
            },
            {
              "key": "C",
              "text": "数字的值和位置都代表一定意义"
            },
            {
              "key": "D",
              "text": "用字符而不用数字表示意义"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "区间码把数据项分成若干区间，编码中数字的值和位置都代表一定意义。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s130",
          "section": "第六章",
          "number": 130,
          "type": "single",
          "stem": "文件设计时，首先应设计（ ）。",
          "options": [
            {
              "key": "A",
              "text": "共享文件"
            },
            {
              "key": "B",
              "text": "非共享文件"
            },
            {
              "key": "C",
              "text": "中间文件"
            },
            {
              "key": "D",
              "text": "处理文件"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "文件设计时首先应设计共享文件，以便统一规划各子系统共用的数据。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s131",
          "section": "第六章",
          "number": 131,
          "type": "single",
          "stem": "代码设计工作应在（ ）阶段就开始。",
          "options": [
            {
              "key": "A",
              "text": "系统设计"
            },
            {
              "key": "B",
              "text": "系统分析"
            },
            {
              "key": "C",
              "text": "系统实施"
            },
            {
              "key": "D",
              "text": "系统规划"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "代码设计工作应在系统分析阶段就开始，以便后续设计统一使用。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s132",
          "section": "第六章",
          "number": 132,
          "type": "single",
          "stem": "周转文件用来存放具有（ ）。",
          "options": [
            {
              "key": "A",
              "text": "固定个体变动属性的数据"
            },
            {
              "key": "B",
              "text": "固定半固定属性的数据"
            },
            {
              "key": "C",
              "text": "随机变动属性的数据"
            },
            {
              "key": "D",
              "text": "固定属性的数据"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "周转文件用来存放具有固定个体变动属性的数据。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s133",
          "section": "第六章",
          "number": 133,
          "type": "single",
          "stem": "邮政编码是一种（ ）。",
          "options": [
            {
              "key": "A",
              "text": "缩写码"
            },
            {
              "key": "B",
              "text": "助忆码"
            },
            {
              "key": "C",
              "text": "顺序码"
            },
            {
              "key": "D",
              "text": "区间码"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "邮政编码按行政区域划分区间进行编码，属于区间码。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s134",
          "section": "第六章",
          "number": 134,
          "type": "single",
          "stem": "对以直接存取文件组织方式组织的文件采用顺序文件处理方式进行处理是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "很合适的"
            },
            {
              "key": "B",
              "text": "合适的"
            },
            {
              "key": "C",
              "text": "不合适的"
            },
            {
              "key": "D",
              "text": "常用的"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "直接存取文件组织适合随机访问，采用顺序文件处理方式并不合适。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s135",
          "section": "第六章",
          "number": 135,
          "type": "single",
          "stem": "为了检查会计工作中借方会计科目合计与贷方会计科目合计是否一致，通常在程序设计中应进行（ ）。",
          "options": [
            {
              "key": "A",
              "text": "界限校验"
            },
            {
              "key": "B",
              "text": "重复校验"
            },
            {
              "key": "C",
              "text": "平衡校验"
            },
            {
              "key": "D",
              "text": "记录计数校验"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "检查借方会计科目合计与贷方合计是否一致，采用的是平衡校验。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s136",
          "section": "第六章",
          "number": 136,
          "type": "single",
          "stem": "周转文件可用于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "存放具有固定半固定属性的数据"
            },
            {
              "key": "B",
              "text": "批处理更新"
            },
            {
              "key": "C",
              "text": "存放具有随机变动属性的数据"
            },
            {
              "key": "D",
              "text": "存放具有固定个体变动属性的数据"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "周转文件用于存放具有固定个体变动属性的数据，如每月变化的工资、电费等记录。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s137",
          "section": "第六章",
          "number": 137,
          "type": "single",
          "stem": "系统的吞吐量指的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "每天的数据输出量"
            },
            {
              "key": "B",
              "text": "每秒执行的作业数"
            },
            {
              "key": "C",
              "text": "每秒的数据处理量"
            },
            {
              "key": "D",
              "text": "每日的数据输入量"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统的吞吐量是指每秒执行的作业数。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s138",
          "section": "第六章",
          "number": 138,
          "type": "single",
          "stem": "绘制新系统的信息系统流程图的基础是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "组织机构图"
            },
            {
              "key": "B",
              "text": "功能结构图"
            },
            {
              "key": "C",
              "text": "业务流程图"
            },
            {
              "key": "D",
              "text": "数据流程图"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "绘制新系统的信息系统流程图应以数据流程图为基础。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s139",
          "section": "第六章",
          "number": 139,
          "type": "single",
          "stem": "文件按信息流向分类有输入文件、输出文件和（ ）。",
          "options": [
            {
              "key": "A",
              "text": "顺序文件"
            },
            {
              "key": "B",
              "text": "索引文件"
            },
            {
              "key": "C",
              "text": "直接文件"
            },
            {
              "key": "D",
              "text": "输入输出文件"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "文件按信息流向可分为输入文件、输出文件和输入输出文件。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s140",
          "section": "第六章",
          "number": 140,
          "type": "single",
          "stem": "文件的活动率指的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "文件在单位时间内被查询的记录的数量"
            },
            {
              "key": "B",
              "text": "文件在更新过程中被处理的记录的百分数"
            },
            {
              "key": "C",
              "text": "文件排序中被移动位置的记录的百分数"
            },
            {
              "key": "D",
              "text": "文件中记录随机变动的程度"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "文件的活动率是指文件在更新过程中被处理的记录的百分数。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s141",
          "section": "第六章",
          "number": 141,
          "type": "single",
          "stem": "校验输入月份最大不能超过12是属于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "视觉校验"
            },
            {
              "key": "B",
              "text": "数据类型校验"
            },
            {
              "key": "C",
              "text": "逻辑校验"
            },
            {
              "key": "D",
              "text": "界限校验"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "校验输入月份最大不能超过 12，属于对数据逻辑合理性的校验，即逻辑校验。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s142",
          "section": "第六章",
          "number": 142,
          "type": "single",
          "stem": "输出设计应由（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统分析员根据用户需要完成"
            },
            {
              "key": "B",
              "text": "系统设计员根据用户需要完成"
            },
            {
              "key": "C",
              "text": "程序设计员根据输入数据完成"
            },
            {
              "key": "D",
              "text": "系统设计员根据输入数据完成"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "输出设计应由系统设计员根据用户需要完成。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s143",
          "section": "第六章",
          "number": 143,
          "type": "single",
          "stem": "根据计算代码校验位值的算术级数方法，如果原代码为2019，各位权值依次为4、3、2、1，模为11，则校验位的值为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "8"
            },
            {
              "key": "B",
              "text": "1"
            },
            {
              "key": "C",
              "text": "5"
            },
            {
              "key": "D",
              "text": "9"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "加权和为 2×4+0×3+1×2+9×1=19，19 除以 11 的余数为 8，故校验位为 8。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s144",
          "section": "第六章",
          "number": 144,
          "type": "single",
          "stem": "数据库的概念结构设计应在（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统分析阶段进行"
            },
            {
              "key": "B",
              "text": "系统设计阶段进行"
            },
            {
              "key": "C",
              "text": "系统实施阶段进行"
            },
            {
              "key": "D",
              "text": "系统评价阶段进行"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "数据库的概念结构设计在系统分析阶段进行，描述用户视角下的数据模型。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s145",
          "section": "第六章",
          "number": 145,
          "type": "single",
          "stem": "信息系统流程图反映的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "管理业务流程"
            },
            {
              "key": "B",
              "text": "数据流程"
            },
            {
              "key": "C",
              "text": "表格分配关系"
            },
            {
              "key": "D",
              "text": "计算机的处理流程"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "信息系统流程图反映计算机的处理流程。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s146",
          "section": "第六章",
          "number": 146,
          "type": "single",
          "stem": "系统设计过程中应（ ）。",
          "options": [
            {
              "key": "A",
              "text": "先进行输入设计，后进行输出设计"
            },
            {
              "key": "B",
              "text": "先进行输出设计，后进行输入设计"
            },
            {
              "key": "C",
              "text": "同时进行输入输出设计"
            },
            {
              "key": "D",
              "text": "由程序员进行输入输出设计"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统设计过程中应先进行输出设计，再根据输出要求进行输入设计。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s147",
          "section": "第六章",
          "number": 147,
          "type": "single",
          "stem": "系统设计阶段的工作不包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "程序设计"
            },
            {
              "key": "B",
              "text": "文件设计"
            },
            {
              "key": "C",
              "text": "输入输出设计"
            },
            {
              "key": "D",
              "text": "编写程序设计说明书"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "系统设计阶段的工作包括文件设计、输入输出设计和编写程序设计说明书等，具体程序设计属于系统实施阶段。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s148",
          "section": "第六章",
          "number": 148,
          "type": "single",
          "stem": "校验位不可能发现的错误是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "抄写错误"
            },
            {
              "key": "B",
              "text": "易位错误"
            },
            {
              "key": "C",
              "text": "传输错误"
            },
            {
              "key": "D",
              "text": "原数据错误"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "校验位可以发现抄写错误、易位错误和传输错误，但不能发现原数据本身的错误。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s149",
          "section": "第六章",
          "number": 149,
          "type": "single",
          "stem": "概念模型描述的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "与数据库物理实现有直接关系的数据库"
            },
            {
              "key": "B",
              "text": "已确定了采用何种数据库管理系统的数据库"
            },
            {
              "key": "C",
              "text": "数据库的逻辑结构"
            },
            {
              "key": "D",
              "text": "从用户角度看到的数据库"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "概念模型描述的是从用户角度看到的数据库，即信息世界中的数据模型。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s150",
          "section": "第六章",
          "number": 150,
          "type": "single",
          "stem": "某种代码由3位字符组成，每位可选择8种字符，则代码的总数是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "1 000"
            },
            {
              "key": "B",
              "text": "24"
            },
            {
              "key": "C",
              "text": "6 561"
            },
            {
              "key": "D",
              "text": "512"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "每位有 8 种选择，3 位字符可组成的代码总数为 8³=512。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s151",
          "section": "第六章",
          "number": 151,
          "type": "single",
          "stem": "代码传输时所作的校验计算应在（ ）进行。",
          "options": [
            {
              "key": "A",
              "text": "发送端"
            },
            {
              "key": "B",
              "text": "接收端"
            },
            {
              "key": "C",
              "text": "发送端和接收端"
            },
            {
              "key": "D",
              "text": "传输线路上"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "代码在传输过程中进行校验计算，用以发现传输错误。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s152",
          "section": "第六章",
          "number": 152,
          "type": "single",
          "stem": "系统设计阶段中进行新系统边界分析的目的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "为了确定管理人员和计算机人员之间的分工"
            },
            {
              "key": "B",
              "text": "为了划分子系统"
            },
            {
              "key": "C",
              "text": "为了确定系统的人机接口"
            },
            {
              "key": "D",
              "text": "为了确定新系统的业务流程"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "新系统边界分析旨在确定系统的人机接口，明确人与计算机各自承担的工作。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s153",
          "section": "第六章",
          "number": 153,
          "type": "single",
          "stem": "程序设计说明书由（ ）。",
          "options": [
            {
              "key": "A",
              "text": "程序员编写"
            },
            {
              "key": "B",
              "text": "系统分析员编写"
            },
            {
              "key": "C",
              "text": "系统设计员编写"
            },
            {
              "key": "D",
              "text": "用户编写"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "程序设计说明书由系统设计员编写，作为程序员编码的依据。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s154",
          "section": "第六章",
          "number": 154,
          "type": "single",
          "stem": "用于描述系统目标及其与功能模块关系的图称为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统结构图"
            },
            {
              "key": "B",
              "text": "数据关系图"
            },
            {
              "key": "C",
              "text": "功能结构图"
            },
            {
              "key": "D",
              "text": "系统流程图"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "描述系统目标及其与功能模块关系的图称为功能结构图。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s155",
          "section": "第六章",
          "number": 155,
          "type": "single",
          "stem": "在索引表中，被索引文件每个记录的关键字相对应的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "文件名"
            },
            {
              "key": "B",
              "text": "记录项"
            },
            {
              "key": "C",
              "text": "数据项"
            },
            {
              "key": "D",
              "text": "相应的存储地址"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "索引表中被索引文件的每个关键字对应相应的存储地址。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s156",
          "section": "第六章",
          "number": 156,
          "type": "single",
          "stem": "不属于直接存取文件组织的实现方法是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "直接地址法"
            },
            {
              "key": "B",
              "text": "相对键法"
            },
            {
              "key": "C",
              "text": "杂凑法"
            },
            {
              "key": "D",
              "text": "分块法"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "直接存取文件组织的实现方法包括直接地址法、相对键法和杂凑法，不包括分块法。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s157",
          "section": "第六章",
          "number": 157,
          "type": "single",
          "stem": "用折半查找法对线性表进行检索，其前提条件是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "线性表以顺序方式存储，并且按关键码值排好序"
            },
            {
              "key": "B",
              "text": "线性表以顺序方式存储，并且按关键码的检索频率排好序"
            },
            {
              "key": "C",
              "text": "线性表以链接方式存储，并且按关键码值排好序"
            },
            {
              "key": "D",
              "text": "线性表以链接方式存储，并且按关键码的检索频率排好序"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "折半查找要求线性表以顺序方式存储，并且按关键码值排好序。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s158",
          "section": "第六章",
          "number": 158,
          "type": "single",
          "stem": "数据库三级模式体系结构的划分，有利于保持数据库的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据独立性"
            },
            {
              "key": "B",
              "text": "数据安全性"
            },
            {
              "key": "C",
              "text": "结构规范化"
            },
            {
              "key": "D",
              "text": "操作可行性"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "数据库三级模式结构有利于保持数据独立性。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s159",
          "section": "第六章",
          "number": 159,
          "type": "single",
          "stem": "假定学生关系是S(SNO,SNAME,SEX,AGE)，课程关系是C(CNO,CNAME,CREDIT)，学生选课关系是SC(SNO,CNO,GRADE)，要查找选修“数据库”课程的女学生的姓名，将涉及的关系是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "S"
            },
            {
              "key": "B",
              "text": "C,SC"
            },
            {
              "key": "C",
              "text": "S,SC"
            },
            {
              "key": "D",
              "text": "S,C,SC"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "查找选修“数据库”课程的女学生姓名，需要同时涉及学生关系 S、课程关系 C 和选课关系 SC。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s160",
          "section": "第六章",
          "number": 160,
          "type": "single",
          "stem": "关系模式规范化的最起码的要求是达到第一范式，即满足（ ）。",
          "options": [
            {
              "key": "A",
              "text": "每个非码属性都完全依赖于主码"
            },
            {
              "key": "B",
              "text": "主码属性唯一标识关系中的元组"
            },
            {
              "key": "C",
              "text": "关系中的元组不可重复"
            },
            {
              "key": "D",
              "text": "每个属性都是不可分解的"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "第一范式要求关系中的每个属性都是不可分解的，即满足原子性。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s161",
          "section": "第六章",
          "number": 161,
          "type": "single",
          "stem": "在关系数据库设计中，设计关系模式是数据库设计中（ ）阶段的任务。",
          "options": [
            {
              "key": "A",
              "text": "需求分析"
            },
            {
              "key": "B",
              "text": "概念设计"
            },
            {
              "key": "C",
              "text": "逻辑设计"
            },
            {
              "key": "D",
              "text": "物理设计"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "在关系数据库设计中，设计关系模式是逻辑设计阶段的任务。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s162",
          "section": "第六章",
          "number": 162,
          "type": "single",
          "stem": "下列关于数据的逻辑结构的叙述中，正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据的逻辑结构是数据间关系的描述"
            },
            {
              "key": "B",
              "text": "数据的逻辑结构反映了数据在计算机中的存储方式"
            },
            {
              "key": "C",
              "text": "数据的逻辑结构分为顺序结构和链式结构"
            },
            {
              "key": "D",
              "text": "数据的逻辑结构分为静态结构和动态结构"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "数据的逻辑结构是数据间关系的描述，不涉及在计算机中的存储方式。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s163",
          "section": "第六章",
          "number": 163,
          "type": "single",
          "stem": "直接存取系统的处理过程比顺序系统（ ）。",
          "options": [
            {
              "key": "A",
              "text": "简单"
            },
            {
              "key": "B",
              "text": "复杂"
            },
            {
              "key": "C",
              "text": "相同"
            },
            {
              "key": "D",
              "text": "不可比较"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "直接存取系统的处理过程比顺序系统简单直观。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s164",
          "section": "第六章",
          "number": 164,
          "type": "single",
          "stem": "用折半查找法检索顺序文件比用顺序扫描法检索速度（ ）。",
          "options": [
            {
              "key": "A",
              "text": "快"
            },
            {
              "key": "B",
              "text": "慢"
            },
            {
              "key": "C",
              "text": "相等"
            },
            {
              "key": "D",
              "text": "不定"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "对顺序文件采用折半查找通常比顺序扫描检索速度快。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s165",
          "section": "第六章",
          "number": 165,
          "type": "single",
          "stem": "对输入数据，检查其输入值是否在规定范围内的校验方法是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "控制总数校验"
            },
            {
              "key": "B",
              "text": "界限校验"
            },
            {
              "key": "C",
              "text": "记录计数校验"
            },
            {
              "key": "D",
              "text": "逻辑校验"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "检查输入值是否在规定范围内，属于界限校验。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s166",
          "section": "第六章",
          "number": 166,
          "type": "single",
          "stem": "对输入数据，通过计算记录个数来检查记录有无遗漏和重复的校验方法是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "控制总数校验"
            },
            {
              "key": "B",
              "text": "对照校验"
            },
            {
              "key": "C",
              "text": "记录计数校验"
            },
            {
              "key": "D",
              "text": "平衡校验"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "通过计算记录个数来检查记录有无遗漏和重复，属于记录计数校验。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s167",
          "section": "第六章",
          "number": 167,
          "type": "single",
          "stem": "下面哪个设备不是输入设备?（ ）",
          "options": [
            {
              "key": "A",
              "text": "扫描仪"
            },
            {
              "key": "B",
              "text": "指纹识别"
            },
            {
              "key": "C",
              "text": "传感器"
            },
            {
              "key": "D",
              "text": "打印机"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "打印机属于输出设备，不是输入设备；扫描仪、指纹识别和传感器均为输入设备。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s168",
          "section": "第六章",
          "number": 168,
          "type": "single",
          "stem": "下面哪些不是数据库的物理结构设计的内容?（ ）",
          "options": [
            {
              "key": "A",
              "text": "数据的存储结构"
            },
            {
              "key": "B",
              "text": "文件的逻辑结构"
            },
            {
              "key": "C",
              "text": "存取路径的选择"
            },
            {
              "key": "D",
              "text": "文件的组织形式"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据库物理结构设计包括数据的存储结构、存取路径选择和文件组织形式等；文件的逻辑结构不属于物理设计内容。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s169",
          "section": "第六章",
          "number": 169,
          "type": "single",
          "stem": "下面哪种文件不属于按文件的组织方式分类的?（ ）",
          "options": [
            {
              "key": "A",
              "text": "周转文件"
            },
            {
              "key": "B",
              "text": "顺序文件"
            },
            {
              "key": "C",
              "text": "索引文件"
            },
            {
              "key": "D",
              "text": "直接存取文件"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "按文件组织方式分类包括顺序文件、索引文件和直接存取文件；周转文件是按用途划分的。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s170",
          "section": "第六章",
          "number": 170,
          "type": "single",
          "stem": "数据库逻辑结构设计，将概念模型向逻辑模型转换时，下面哪个说法是不对的?（ ）",
          "options": [
            {
              "key": "A",
              "text": "每一个实体集对应转换为一个关系模式"
            },
            {
              "key": "B",
              "text": "实体的属性作为对应关系的属性"
            },
            {
              "key": "C",
              "text": "实体中的码在关系模式中仍作为主码"
            },
            {
              "key": "D",
              "text": "联系的转换与联系的类型无关"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "概念模型向逻辑模型转换时，联系的转换方式与联系的类型有关，D 说法不对。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s171",
          "section": "第七章",
          "number": 171,
          "type": "single",
          "stem": "以下哪项内容不属于管理信息系统系统实施的主要内容?（ ）",
          "options": [
            {
              "key": "A",
              "text": "物理系统的实施"
            },
            {
              "key": "B",
              "text": "系统分析与设计"
            },
            {
              "key": "C",
              "text": "数据准备与录入"
            },
            {
              "key": "D",
              "text": "系统切换和评价"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统实施主要包括物理系统的实施、数据准备与录入、系统切换和评价等；系统分析与设计属于实施之前的阶段。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s172",
          "section": "第七章",
          "number": 172,
          "type": "single",
          "stem": "管理信息系统程序设计的目标包括可维护性、可靠性、可理解性和效率等，以下对效率的描述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "近年来，程序的效率变得越来越重要了"
            },
            {
              "key": "B",
              "text": "程序的效率与可维护性及可理解性是正相关的"
            },
            {
              "key": "C",
              "text": "程序的运行效率越高越好"
            },
            {
              "key": "D",
              "text": "程序的效率是指程序能否有效地利用计算机资源"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "程序的效率是指程序能否有效地利用计算机资源，包括运行时间和存储空间等。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s173",
          "section": "第七章",
          "number": 173,
          "type": "single",
          "stem": "DO CASE 语句属于程序基本逻辑结构中的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "循环结构"
            },
            {
              "key": "B",
              "text": "网络结构"
            },
            {
              "key": "C",
              "text": "顺序结构"
            },
            {
              "key": "D",
              "text": "选择结构"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "DO CASE 语句用于按条件执行不同分支，属于选择结构。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s174",
          "section": "第七章",
          "number": 174,
          "type": "single",
          "stem": "以下属于程序调试的内容有（ ）。",
          "options": [
            {
              "key": "A",
              "text": "峰值负载测试"
            },
            {
              "key": "B",
              "text": "响应时间测试"
            },
            {
              "key": "C",
              "text": "程序功能测试"
            },
            {
              "key": "D",
              "text": "恢复能力测试"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "程序调试的内容包括程序功能测试；峰值负载测试、响应时间测试和恢复能力测试属于系统性能测试。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s175",
          "section": "第七章",
          "number": 175,
          "type": "single",
          "stem": "程序的总调指的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "主控制调度程序调试"
            },
            {
              "key": "B",
              "text": "调试功能模块"
            },
            {
              "key": "C",
              "text": "将主控制调度程序和各功能模块联结"
            },
            {
              "key": "D",
              "text": "测试模块的运转效率"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "程序总调是将主控制调度程序和各功能模块联结起来进行联合调试。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s176",
          "section": "第七章",
          "number": 176,
          "type": "single",
          "stem": "以下对系统切换的描述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "直接切换法更适合于较为复杂的系统"
            },
            {
              "key": "B",
              "text": "并行切换法是为了用户体验上的平滑过渡"
            },
            {
              "key": "C",
              "text": "切换之后的培训是试点过渡法需要注意的问题之一"
            },
            {
              "key": "D",
              "text": "试点过渡法中，新系统只出现局部性问题，这说明系统是成功的"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "试点过渡法先在小范围试点，新系统只出现局部性问题说明系统基本可行，属于对系统切换的正确描述。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s177",
          "section": "第七章",
          "number": 177,
          "type": "single",
          "stem": "调试程序时应当使用（ ）。",
          "options": [
            {
              "key": "A",
              "text": "错误数据和异常数据去调试"
            },
            {
              "key": "B",
              "text": "更新数据去调试"
            },
            {
              "key": "C",
              "text": "预测数据去调试"
            },
            {
              "key": "D",
              "text": "模糊数据去调试"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "调试程序时应当使用错误数据和异常数据，检查程序对异常输入的处理能力。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s178",
          "section": "第七章",
          "number": 178,
          "type": "single",
          "stem": "新系统投入运行后，原系统仍有一段时间与它同时运行，称为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "跟踪检验"
            },
            {
              "key": "B",
              "text": "测试"
            },
            {
              "key": "C",
              "text": "校验"
            },
            {
              "key": "D",
              "text": "并行切换"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "新系统投入运行后与原系统同时运行一段时间，称为并行切换。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s179",
          "section": "第七章",
          "number": 179,
          "type": "single",
          "stem": "为便于系统重构，模块划分应（ ）。",
          "options": [
            {
              "key": "A",
              "text": "大些"
            },
            {
              "key": "B",
              "text": "适当"
            },
            {
              "key": "C",
              "text": "尽量大"
            },
            {
              "key": "D",
              "text": "尽量小"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "为便于系统重构和维护，模块划分应适当，既不过大也不过小。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s180",
          "section": "第七章",
          "number": 180,
          "type": "single",
          "stem": "集成开发环境是用于辅助（ ）的应用软件。",
          "options": [
            {
              "key": "A",
              "text": "数据库管理"
            },
            {
              "key": "B",
              "text": "数据模型开发"
            },
            {
              "key": "C",
              "text": "应用程序开发"
            },
            {
              "key": "D",
              "text": "开发项目管理"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "集成开发环境是用于辅助应用程序开发的应用软件。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s181",
          "section": "第七章",
          "number": 181,
          "type": "single",
          "stem": "系统调试中的分调是调试（ ）。",
          "options": [
            {
              "key": "A",
              "text": "主控程序"
            },
            {
              "key": "B",
              "text": "单个程序，使它能运行起来"
            },
            {
              "key": "C",
              "text": "功能模块内的各个程序，并把它们联系起来"
            },
            {
              "key": "D",
              "text": "调度程序"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "分调是调试功能模块内的各个程序，并把它们联系起来进行测试。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s182",
          "section": "第七章",
          "number": 182,
          "type": "single",
          "stem": "调试程序时，用空数据文件去进行测试，检查程序能否正常运行。这是属于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "用异常数据调试"
            },
            {
              "key": "B",
              "text": "用正常数据调试"
            },
            {
              "key": "C",
              "text": "用更新数据调试"
            },
            {
              "key": "D",
              "text": "用错误数据调试"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "用空数据文件测试程序能否正常运行，属于用异常数据调试。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s183",
          "section": "第七章",
          "number": 183,
          "type": "single",
          "stem": "Do While…… Loop 语句用于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "选择结构"
            },
            {
              "key": "B",
              "text": "循环结构"
            },
            {
              "key": "C",
              "text": "顺序结构"
            },
            {
              "key": "D",
              "text": "网络结构"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "Do While……Loop 语句用于循环结构。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s184",
          "section": "第七章",
          "number": 184,
          "type": "single",
          "stem": "系统开发中要强调编好文档的主要目的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "便于开发人员与维护人员交流信息"
            },
            {
              "key": "B",
              "text": "提高效益"
            },
            {
              "key": "C",
              "text": "便于绘制流程图"
            },
            {
              "key": "D",
              "text": "增加收入"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "系统开发中强调编好文档，主要目的是便于开发人员与维护人员交流信息。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s185",
          "section": "第七章",
          "number": 185,
          "type": "single",
          "stem": "系统调试中总调的内容包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "程序的语法调试"
            },
            {
              "key": "B",
              "text": "主控制调度程序调试"
            },
            {
              "key": "C",
              "text": "功能的调试"
            },
            {
              "key": "D",
              "text": "单个程序的调试"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统调试中的总调内容包括主控制调度程序调试。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s186",
          "section": "第七章",
          "number": 186,
          "type": "single",
          "stem": "程序调试主要是对程序进行（ ）。",
          "options": [
            {
              "key": "A",
              "text": "性能调试"
            },
            {
              "key": "B",
              "text": "语法和逻辑的调试"
            },
            {
              "key": "C",
              "text": "语句调试"
            },
            {
              "key": "D",
              "text": "功能调试"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "程序调试主要是对程序进行语法和逻辑的调试，发现并排除错误。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s187",
          "section": "第八章",
          "number": 187,
          "type": "single",
          "stem": "面向对象技术中，对已有实例稍作修改生成新实例的机制被称为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "委托"
            },
            {
              "key": "B",
              "text": "代理"
            },
            {
              "key": "C",
              "text": "继承"
            },
            {
              "key": "D",
              "text": "封装"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "子类通过继承复用父类的属性和方法，并在已有类的基础上生成新类，这种机制称为继承。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s188",
          "section": "第八章",
          "number": 188,
          "type": "single",
          "stem": "UML是一种面向对象的统一建模语言，它包含若干种图。其中，用例图展示了外部 actor 与系统所提供的用例之间的连接。UML 中的外部 actor是指（ ）。",
          "options": [
            {
              "key": "A",
              "text": "人员"
            },
            {
              "key": "B",
              "text": "单位"
            },
            {
              "key": "C",
              "text": "人员或单位"
            },
            {
              "key": "D",
              "text": "人员或外部系统"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "UML 用例图中的外部 actor 可以是人员，也可以是外部系统。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s189",
          "section": "第八章",
          "number": 189,
          "type": "single",
          "stem": "UML中用例可以用（ ）图来描述。",
          "options": [
            {
              "key": "A",
              "text": "类"
            },
            {
              "key": "B",
              "text": "状态"
            },
            {
              "key": "C",
              "text": "活动"
            },
            {
              "key": "D",
              "text": "协作"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "UML 中用例可以用活动图来描述其执行流程。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s190",
          "section": "第八章",
          "number": 190,
          "type": "single",
          "stem": "协作图描述了协作的（ ）之间的交互和链接，它具有对象图的形式。",
          "options": [
            {
              "key": "A",
              "text": "对象"
            },
            {
              "key": "B",
              "text": "类"
            },
            {
              "key": "C",
              "text": "用例"
            },
            {
              "key": "D",
              "text": "状态"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "协作图描述协作对象之间的交互和链接，具有对象图的形式。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s191",
          "section": "第八章",
          "number": 191,
          "type": "single",
          "stem": "在使用UML建模时，若需要描述跨越多个用例的单个对象行为，用（ ）最合适。",
          "options": [
            {
              "key": "A",
              "text": "协作图"
            },
            {
              "key": "B",
              "text": "序列图"
            },
            {
              "key": "C",
              "text": "活动图"
            },
            {
              "key": "D",
              "text": "状态图"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "若要描述跨越多个用例的单个对象行为，使用状态图最合适。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s192",
          "section": "第八章",
          "number": 192,
          "type": "single",
          "stem": "回顾信息系统开发的历史，不难发现会有如下两个趋势：应用规模逐渐增大，（ ）。",
          "options": [
            {
              "key": "A",
              "text": "开发工具更复杂"
            },
            {
              "key": "B",
              "text": "程序设计语言迅速迭代更新"
            },
            {
              "key": "C",
              "text": "应用结构更简洁"
            },
            {
              "key": "D",
              "text": "开发周期更可控"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "信息系统开发历史表现为应用规模逐渐增大、程序设计语言迅速迭代更新等趋势。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s193",
          "section": "第八章",
          "number": 193,
          "type": "single",
          "stem": "基于对象和面向对象的程序设计语言从（ ）考虑对复杂性的掌握与控制，为软件的分解提供了更好的依据，并通过提供组件和服务，简化了日常琐碎的编程任务，从而极大地提高了编程效率，为大规模复杂系统的开发提供了强有力的支持。",
          "options": [
            {
              "key": "A",
              "text": "数据抽象"
            },
            {
              "key": "B",
              "text": "程序抽象"
            },
            {
              "key": "C",
              "text": "算法抽象"
            },
            {
              "key": "D",
              "text": "功能抽象"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "面向对象方法从数据抽象的角度控制复杂性，并通过组件和服务简化编程任务。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s194",
          "section": "第八章",
          "number": 194,
          "type": "single",
          "stem": "面向对象亦是一种解决问题的思维方法。它从组织结构模型化客观世界，将观察焦点放在客观世界的构成上，将（ ）作为需求分析和系统设计的核心或主体，把整个问题域抽象成为相互通信的一组对象集合。",
          "options": [
            {
              "key": "A",
              "text": "功能"
            },
            {
              "key": "B",
              "text": "子系统"
            },
            {
              "key": "C",
              "text": "对象"
            },
            {
              "key": "D",
              "text": "算法"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "面向对象方法将对象作为需求分析和系统设计的核心，把问题域抽象为相互通信的对象集合。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s195",
          "section": "第八章",
          "number": 195,
          "type": "single",
          "stem": "商业应用自动化是使用第二代程序设计语言开发阶段的关注点，信息系统主要解决数据的读入、排序及打印等简单业务处理问题。程序，或者（ ），被看作是问题领域和信息系统之间重要的衔接点。",
          "options": [
            {
              "key": "A",
              "text": "功能"
            },
            {
              "key": "B",
              "text": "算法"
            },
            {
              "key": "C",
              "text": "对象"
            },
            {
              "key": "D",
              "text": "子系统"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "第二代程序设计语言开发阶段主要解决数据的读入、排序和打印等处理，程序或算法是问题领域与信息系统之间的衔接点。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s196",
          "section": "第八章",
          "number": 196,
          "type": "single",
          "stem": "当一个消息发送给某个对象时，包含要求接收对象去执行某些活动的信息，接收到消息的对象经过解释予以响应，对象间的这种相互合作需要一个机制协助进行，这样的机制被称为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据传递"
            },
            {
              "key": "B",
              "text": "功能传递"
            },
            {
              "key": "C",
              "text": "消息传递"
            },
            {
              "key": "D",
              "text": "子系统"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "对象之间通过发送消息请求对方执行操作并作出响应，这种协作机制称为消息传递。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s197",
          "section": "第八章",
          "number": 197,
          "type": "single",
          "stem": "继承是指一个类(即称子类)因承袭而具有另一个类(或称父类)的能力和特征的机制或关系。继承是一种联结类的（ ），允许并鼓励类的重用。",
          "options": [
            {
              "key": "A",
              "text": "功能模型"
            },
            {
              "key": "B",
              "text": "层次模型"
            },
            {
              "key": "C",
              "text": "系统模型"
            },
            {
              "key": "D",
              "text": "数据模型"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "继承是联结类的层次模型，使子类具有父类的特征和能力，从而鼓励类的重用。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s198",
          "section": "第八章",
          "number": 198,
          "type": "single",
          "stem": "类图几乎是所有面向对象开发方法的支柱。类图描述类和类之间的静态关系，比如关联、聚类、组成和继承等关系。与数据模型不同，类图不仅显示了（ ），同时还描述了系统的行为。",
          "options": [
            {
              "key": "A",
              "text": "系统的数据"
            },
            {
              "key": "B",
              "text": "系统的功能"
            },
            {
              "key": "C",
              "text": "信息的内容"
            },
            {
              "key": "D",
              "text": "信息的结构"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "类图不仅显示信息的结构，还描述系统的行为，是面向对象开发方法的支柱。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s199",
          "section": "第八章",
          "number": 199,
          "type": "single",
          "stem": "对于系统开发人员来说，用例很有实用价值，可以帮助其从用户的观察角度收集可靠的系统需求。一个用例是用户与计算机之间的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "一次消息传递"
            },
            {
              "key": "B",
              "text": "一次功能执行"
            },
            {
              "key": "C",
              "text": "一次数据输出"
            },
            {
              "key": "D",
              "text": "一次典型交互作用"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "一个用例是用户与计算机之间的一次典型交互作用。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s200",
          "section": "第八章",
          "number": 200,
          "type": "single",
          "stem": "在任何给定的时刻，一个对象总处于某一特定的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "层次"
            },
            {
              "key": "B",
              "text": "数据"
            },
            {
              "key": "C",
              "text": "功能"
            },
            {
              "key": "D",
              "text": "状态"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "在任何给定时刻，一个对象总处于某一特定状态。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s201",
          "section": "第八章",
          "number": 201,
          "type": "single",
          "stem": "运行的系统中，对象之间要发生交互，且这些交互要经历一定的时间阶段。顺序图所表达的则是这种对象之间的基于时间的动态交互关系，着重体现对象间消息传递的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "时间顺序"
            },
            {
              "key": "B",
              "text": "空间顺序"
            },
            {
              "key": "C",
              "text": "时间周期"
            },
            {
              "key": "D",
              "text": "空间容量"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "顺序图表达对象之间基于时间的动态交互关系，着重体现消息传递的时间顺序。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s202",
          "section": "第八章",
          "number": 202,
          "type": "single",
          "stem": "面向对象系统分析的基本任务是找出并规定一组根据系统的各项要求而行动和相互作用的问题领域的对象，并依据这些对象及其关系建立问题域模型。主要完成的任务有问题域陈述、识别对象/类、确定对象的属性、确定对象的服务以及（ ）。",
          "options": [
            {
              "key": "A",
              "text": "确定对象/类的消息传递"
            },
            {
              "key": "B",
              "text": "确定对象/类的顺序"
            },
            {
              "key": "C",
              "text": "确定对象/类的数目"
            },
            {
              "key": "D",
              "text": "确定对象/类的关系"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "面向对象系统分析需确定问题域陈述、识别对象/类、确定属性和服务，并确定对象/类之间的关系。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s203",
          "section": "第八章",
          "number": 203,
          "type": "single",
          "stem": "识别出接口对象和控制对象后，最重要的是确定三种类型对象之间的关系，即静态联系与（ ）。",
          "options": [
            {
              "key": "A",
              "text": "消息连接"
            },
            {
              "key": "B",
              "text": "消息顺序"
            },
            {
              "key": "C",
              "text": "对象关系"
            },
            {
              "key": "D",
              "text": "对象联系"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "识别接口对象和控制对象后，最重要的是确定三类对象之间的关系，包括静态联系与消息连接。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s204",
          "section": "第八章",
          "number": 204,
          "type": "single",
          "stem": "问题领域子系统设计的主要任务是（ ），包括限定属性值、确定复杂服务的算法等，以及进一步规范对象形式说明，以便对象在物理上实现。",
          "options": [
            {
              "key": "A",
              "text": "完善消息的形式规定"
            },
            {
              "key": "B",
              "text": "完善类的形式规定"
            },
            {
              "key": "C",
              "text": "完善功能的形式规定"
            },
            {
              "key": "D",
              "text": "完善对象属性和操作的形式规定"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "问题领域子系统设计的主要任务是完善对象属性和操作的形式规定，以便对象在物理上实现。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s205",
          "section": "第八章",
          "number": 205,
          "type": "single",
          "stem": "开发团队在集成和测试功能模块时，必须对系统配置进行管理，而管理的核心问题就是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "功能完善"
            },
            {
              "key": "B",
              "text": "数据完整"
            },
            {
              "key": "C",
              "text": "版本控制"
            },
            {
              "key": "D",
              "text": "过程管理"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "集成和测试功能模块时系统配置管理的核心问题是版本控制。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s206",
          "section": "第八章",
          "number": 206,
          "type": "single",
          "stem": "对软件系统的质量可从不同方面进行可量化的评价，传统的度量标准可直接用于面向对象系统的质量测量。最常用的软件质量度量标准有缺陷发现率和（ ）。",
          "options": [
            {
              "key": "A",
              "text": "缺陷发生率"
            },
            {
              "key": "B",
              "text": "缺陷修改率"
            },
            {
              "key": "C",
              "text": "缺陷密度"
            },
            {
              "key": "D",
              "text": "缺陷饱和度"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "常用的软件质量度量标准包括缺陷发现率和缺陷密度等。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s207",
          "section": "第九章",
          "number": 207,
          "type": "single",
          "stem": "FTP是( )。",
          "options": [
            {
              "key": "A",
              "text": "文件传输服务的简称"
            },
            {
              "key": "B",
              "text": "文件处理程序的简称"
            },
            {
              "key": "C",
              "text": "文件传输程序的简称"
            },
            {
              "key": "D",
              "text": "面向传输过程的简称"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "FTP 是文件传输服务（File Transfer Protocol）的简称。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s208",
          "section": "第九章",
          "number": 208,
          "type": "single",
          "stem": "万维网又称( )。",
          "options": [
            {
              "key": "A",
              "text": "Internet"
            },
            {
              "key": "B",
              "text": "www"
            },
            {
              "key": "C",
              "text": "Extranet"
            },
            {
              "key": "D",
              "text": "Intranet"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "万维网（World Wide Web）又称 WWW。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s209",
          "section": "第九章",
          "number": 209,
          "type": "single",
          "stem": "IP 地址是( )。",
          "options": [
            {
              "key": "A",
              "text": "网络的号"
            },
            {
              "key": "B",
              "text": "主机的号"
            },
            {
              "key": "C",
              "text": "网络号加主机号"
            },
            {
              "key": "D",
              "text": "信息中心的地址"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "IP 地址由网络号和主机号两部分组成。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s210",
          "section": "第九章",
          "number": 210,
          "type": "single",
          "stem": "域名是( )。",
          "options": [
            {
              "key": "A",
              "text": "电子邮件的信箱名"
            },
            {
              "key": "B",
              "text": "用文字表示的 IP 地址"
            },
            {
              "key": "C",
              "text": "所在地域的名字"
            },
            {
              "key": "D",
              "text": "传输密码"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "域名是用文字形式表示的 IP 地址，便于用户记忆和使用。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s211",
          "section": "第九章",
          "number": 211,
          "type": "single",
          "stem": "移动终端是指( )。",
          "options": [
            {
              "key": "A",
              "text": "传感器"
            },
            {
              "key": "B",
              "text": "手机"
            },
            {
              "key": "C",
              "text": "在移动中使用的计算机设备"
            },
            {
              "key": "D",
              "text": "笔记本计算机"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "移动终端是指在移动中使用的计算机设备，手机、笔记本等都属于此类设备。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s212",
          "section": "第九章",
          "number": 212,
          "type": "single",
          "stem": "Web服务是执行( )。",
          "options": [
            {
              "key": "A",
              "text": "FTP 协议进行传输的"
            },
            {
              "key": "B",
              "text": "http协议进行传输的"
            },
            {
              "key": "C",
              "text": "SET 协议进行传输的"
            },
            {
              "key": "D",
              "text": "IEEE802.3协议进行传输的"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "Web 服务基于 HTTP 协议传输信息。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s213",
          "section": "第九章",
          "number": 213,
          "type": "single",
          "stem": "为了实现用户与 WEB 服务器的动态交互需要依靠( )。",
          "options": [
            {
              "key": "A",
              "text": "HTML"
            },
            {
              "key": "B",
              "text": "ASP"
            },
            {
              "key": "C",
              "text": "FTP"
            },
            {
              "key": "D",
              "text": "SQL"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "实现用户与 Web 服务器的动态交互需要依靠 ASP 等服务端动态页面技术。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s214",
          "section": "第九章",
          "number": 214,
          "type": "single",
          "stem": "在 Web的客户/服务器工作环境中，( )起着控制的作用。",
          "options": [
            {
              "key": "A",
              "text": "Web浏览器"
            },
            {
              "key": "B",
              "text": "http协议"
            },
            {
              "key": "C",
              "text": "HTML语言"
            },
            {
              "key": "D",
              "text": "Web服务器"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "在 Web 客户/服务器工作环境中，Web 服务器起着控制作用。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s215",
          "section": "第九章",
          "number": 215,
          "type": "single",
          "stem": "Web服务器使用( )协议将信息包含在各页面中。",
          "options": [
            {
              "key": "A",
              "text": "HTML"
            },
            {
              "key": "B",
              "text": "UML"
            },
            {
              "key": "C",
              "text": "http"
            },
            {
              "key": "D",
              "text": "CGI"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "Web 服务器使用 HTTP 协议向浏览器传输包含在各页面中的信息。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s216",
          "section": "第九章",
          "number": 216,
          "type": "single",
          "stem": "将数据从 FTP 客户传输到 FTP 服务器,被称为( )。",
          "options": [
            {
              "key": "A",
              "text": "数据下载"
            },
            {
              "key": "B",
              "text": "数据上传"
            },
            {
              "key": "C",
              "text": "数据传输"
            },
            {
              "key": "D",
              "text": "FTP 服务"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "将数据从 FTP 客户端传输到 FTP 服务器称为数据上传。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s217",
          "section": "第九章",
          "number": 217,
          "type": "single",
          "stem": "Web服务器把信息组织成为( )。",
          "options": [
            {
              "key": "A",
              "text": "分布式的超文本"
            },
            {
              "key": "B",
              "text": "集中网页"
            },
            {
              "key": "C",
              "text": "关系数据库"
            },
            {
              "key": "D",
              "text": "都不是"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "Web 服务器把信息组织成为分布式的超文本，通过链接相互关联。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s218",
          "section": "第九章",
          "number": 218,
          "type": "single",
          "stem": "下面关于 IP 地址的说法,( )是正确的。",
          "options": [
            {
              "key": "A",
              "text": "一个域名对应多个IP 地址"
            },
            {
              "key": "B",
              "text": "一个IP 地址对应多个域名"
            },
            {
              "key": "C",
              "text": "主机的 IP 地址和主机的域名一一对应"
            },
            {
              "key": "D",
              "text": "主机的IP 地址就是主机的域名"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "主机的 IP 地址和主机的域名一一对应。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s219",
          "section": "第九章",
          "number": 219,
          "type": "single",
          "stem": "HTML 是一种( )。",
          "options": [
            {
              "key": "A",
              "text": "Internet的传输协议"
            },
            {
              "key": "B",
              "text": "服务器的名称"
            },
            {
              "key": "C",
              "text": "Web编程语言"
            },
            {
              "key": "D",
              "text": "搜索引擎"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "HTML 是一种用于编写 Web 页面的标记语言，即 Web 编程语言。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s220",
          "section": "第九章",
          "number": 220,
          "type": "single",
          "stem": "JSP 是一种( )。",
          "options": [
            {
              "key": "A",
              "text": "数据库技术"
            },
            {
              "key": "B",
              "text": "标记语言"
            },
            {
              "key": "C",
              "text": "java程序"
            },
            {
              "key": "D",
              "text": "Web动态页面技术"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "JSP 是一种 Web 动态页面技术。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s221",
          "section": "第九章",
          "number": 221,
          "type": "single",
          "stem": "page指令应该写在 JSP 代码的( )位置。",
          "options": [
            {
              "key": "A",
              "text": "第一行"
            },
            {
              "key": "B",
              "text": "任意位置"
            },
            {
              "key": "C",
              "text": "标记语言的后面"
            },
            {
              "key": "D",
              "text": "注释的位置"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "JSP 的 page 指令应写在 JSP 代码的第一行。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s222",
          "section": "第九章",
          "number": 222,
          "type": "single",
          "stem": "个人用户不能申请下列的哪项移动终端技术( )。",
          "options": [
            {
              "key": "A",
              "text": "订阅号"
            },
            {
              "key": "B",
              "text": "服务号"
            },
            {
              "key": "C",
              "text": "App"
            },
            {
              "key": "D",
              "text": "微信小程序"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "服务号主要面向企业和组织，个人用户不能申请；订阅号、App、小程序个人可以申请。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s223",
          "section": "第九章",
          "number": 223,
          "type": "single",
          "stem": "要使用WEB数据库必须先完成( )操作。",
          "options": [
            {
              "key": "A",
              "text": "加载 JDBC 驱动"
            },
            {
              "key": "B",
              "text": "建立连接"
            },
            {
              "key": "C",
              "text": "建立记录集对象"
            },
            {
              "key": "D",
              "text": "执行SQL 语句"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "使用 Web 数据库前必须先加载 JDBC 驱动。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s224",
          "section": "第十章",
          "number": 224,
          "type": "single",
          "stem": "项目管理的组织是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "永久的"
            },
            {
              "key": "B",
              "text": "临时的"
            },
            {
              "key": "C",
              "text": "稳定的"
            },
            {
              "key": "D",
              "text": "明确的"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "项目管理的组织是临时的，项目结束后组织随之解散。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s225",
          "section": "第十章",
          "number": 225,
          "type": "single",
          "stem": "项目需求分析是指项目投资者通过对项目产品或服务的市场需求、社会需求、（ ）以及投资者本身发展需求的综合分析，确定项目的方向以及项目投资的可行性，为项目投资决策提供依据和必要的准备工作。",
          "options": [
            {
              "key": "A",
              "text": "公众需求"
            },
            {
              "key": "B",
              "text": "人员需求"
            },
            {
              "key": "C",
              "text": "技术需求"
            },
            {
              "key": "D",
              "text": "资源需求"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "项目需求分析需综合市场需求、社会需求、公众需求以及投资者自身发展需求，确定项目方向和投资可行性。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s226",
          "section": "第十章",
          "number": 226,
          "type": "single",
          "stem": "在项目的可行性研究中，（ ）主要从项目及投资者的角度，设计合理财务方案，从企业理财的角度进行资本预算，评价项目的财务盈利能力，进行投资决策。",
          "options": [
            {
              "key": "A",
              "text": "技术可行性"
            },
            {
              "key": "B",
              "text": "组织可行性"
            },
            {
              "key": "C",
              "text": "经济可行性"
            },
            {
              "key": "D",
              "text": "财务可行性"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "财务可行性主要从项目及投资者角度设计财务方案、进行资本预算并评价项目的财务盈利能力。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s227",
          "section": "第十章",
          "number": 227,
          "type": "single",
          "stem": "企业拥有熟悉本企业管理业务的各种人员，而从事专业服务的企业则具有完成项目所需的各类技术人员，这时（ ）是一种较好的选择。",
          "options": [
            {
              "key": "A",
              "text": "独立开发"
            },
            {
              "key": "B",
              "text": "合作开发"
            },
            {
              "key": "C",
              "text": "委托开发"
            },
            {
              "key": "D",
              "text": "二次开发"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "企业拥有熟悉管理业务的人员，而专业服务企业具有项目所需技术人员，将开发工作委托给专业服务企业是一种较好选择。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s228",
          "section": "第十章",
          "number": 228,
          "type": "single",
          "stem": "项目实施的过程是执行（ ）的过程。",
          "options": [
            {
              "key": "A",
              "text": "项目计划"
            },
            {
              "key": "B",
              "text": "项目组织"
            },
            {
              "key": "C",
              "text": "项目开发"
            },
            {
              "key": "D",
              "text": "项目评价"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "项目实施的过程就是执行项目计划的过程。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s229",
          "section": "第十章",
          "number": 229,
          "type": "single",
          "stem": "项目进展报告是为（ ）编写的。",
          "options": [
            {
              "key": "A",
              "text": "项目投资者"
            },
            {
              "key": "B",
              "text": "项目经理"
            },
            {
              "key": "C",
              "text": "利益相关者"
            },
            {
              "key": "D",
              "text": "项目团队成员"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "项目进展报告是为项目利益相关者编写的，便于其了解项目进展情况。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s230",
          "section": "第十章",
          "number": 230,
          "type": "single",
          "stem": "（ ）是项目经理和团队成员的共同职责，应当创造出一种开放和自信的气氛，使成员有认同感，并让其强烈希望为实现项目目标做出贡献。",
          "options": [
            {
              "key": "A",
              "text": "项目团队建设"
            },
            {
              "key": "B",
              "text": "项目文化"
            },
            {
              "key": "C",
              "text": "项目流程"
            },
            {
              "key": "D",
              "text": "项目质量"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "项目团队建设是项目经理和团队成员的共同职责，旨在营造开放自信的氛围并增强成员认同感。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s231",
          "section": "第十章",
          "number": 231,
          "type": "single",
          "stem": "计划的不完善和（ ）是引起项目变更的重要原因。",
          "options": [
            {
              "key": "A",
              "text": "团队成员离职"
            },
            {
              "key": "B",
              "text": "不明确的用户需求"
            },
            {
              "key": "C",
              "text": "项目环境的变化"
            },
            {
              "key": "D",
              "text": "合同条款修改"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "计划不完善和用户需求不明确是引起项目变更的重要原因。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s232",
          "section": "第十章",
          "number": 232,
          "type": "single",
          "stem": "（ ）的职责就是发现产品和过程的问题，并向有关部门报告问题，督促跟踪问题的解决。",
          "options": [
            {
              "key": "A",
              "text": "项目经理"
            },
            {
              "key": "B",
              "text": "项目投资者"
            },
            {
              "key": "C",
              "text": "项目分析人员"
            },
            {
              "key": "D",
              "text": "质量保证人员"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "质量保证人员的职责是发现产品和过程的问题，向有关部门报告并督促跟踪问题解决。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s233",
          "section": "第十章",
          "number": 233,
          "type": "single",
          "stem": "项目的成功（ ）标志着项目计划任务的完成和预期成果的实现。",
          "options": [
            {
              "key": "A",
              "text": "收尾"
            },
            {
              "key": "B",
              "text": "实施"
            },
            {
              "key": "C",
              "text": "验收"
            },
            {
              "key": "D",
              "text": "交接"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "项目的成功收尾标志着项目计划任务完成和预期成果实现。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s234",
          "section": "第十章",
          "number": 234,
          "type": "single",
          "stem": "确定项目是否可行是在项目（ ）过程中完成的。",
          "options": [
            {
              "key": "A",
              "text": "启动"
            },
            {
              "key": "B",
              "text": "计划"
            },
            {
              "key": "C",
              "text": "实施"
            },
            {
              "key": "D",
              "text": "控制"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "确定项目是否可行是在项目启动过程中完成的。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s235",
          "section": "第十章",
          "number": 235,
          "type": "single",
          "stem": "项目收尾阶段的主要工作不包括下面（ ）的工作。",
          "options": [
            {
              "key": "A",
              "text": "项目范围核实"
            },
            {
              "key": "B",
              "text": "项目合同收尾"
            },
            {
              "key": "C",
              "text": "项目行政收尾"
            },
            {
              "key": "D",
              "text": "项目团队奖惩"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "项目收尾阶段的主要工作包括项目范围核实、合同收尾和行政收尾，不包括项目团队奖惩。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s236",
          "section": "第十章",
          "number": 236,
          "type": "single",
          "stem": "不属于对系统直接经济效益的评价的内容是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统的投资额"
            },
            {
              "key": "B",
              "text": "投资回收期"
            },
            {
              "key": "C",
              "text": "系统运行费用"
            },
            {
              "key": "D",
              "text": "工作效率提高"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "系统的投资额、投资回收期和运行费用属于直接经济效益评价；工作效率提高属于间接效益。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s237",
          "section": "第十章",
          "number": 237,
          "type": "single",
          "stem": "（ ）是将项目主要目标分解成易于管理的几个部分或几个细目而形成的树状图。",
          "options": [
            {
              "key": "A",
              "text": "工作分解结构"
            },
            {
              "key": "B",
              "text": "工作包"
            },
            {
              "key": "C",
              "text": "网络图"
            },
            {
              "key": "D",
              "text": "责任矩阵"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "工作分解结构（WBS）是将项目主要目标分解成易于管理的若干部分而形成的树状图。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s238",
          "section": "第十章",
          "number": 238,
          "type": "single",
          "stem": "初步估算的主要依据是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "以往市场价格"
            },
            {
              "key": "B",
              "text": "可行性研究报告"
            },
            {
              "key": "C",
              "text": "最新市场价格"
            },
            {
              "key": "D",
              "text": "预测"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "初步估算的主要依据是可行性研究报告。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s239",
          "section": "第十章",
          "number": 239,
          "type": "single",
          "stem": "（ ）的估算方法实质上也是专家评定法。",
          "options": [
            {
              "key": "A",
              "text": "自下而上"
            },
            {
              "key": "B",
              "text": "自上而下"
            },
            {
              "key": "C",
              "text": "参数模型"
            },
            {
              "key": "D",
              "text": "因素估算"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "自上而下估算方法实质上也是专家评定法。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s240",
          "section": "第十章",
          "number": 240,
          "type": "single",
          "stem": "以下（ ）不是项目实施与控制的主要工作。",
          "options": [
            {
              "key": "A",
              "text": "计划执行"
            },
            {
              "key": "B",
              "text": "项目团队建设"
            },
            {
              "key": "C",
              "text": "人力资源管理"
            },
            {
              "key": "D",
              "text": "项目冲突管理"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "项目实施与控制主要包括计划执行、项目团队建设和项目冲突管理等；人力资源管理不属于本题所列主要工作。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s241",
          "section": "第十章",
          "number": 241,
          "type": "single",
          "stem": "信息系统项目变更管理发生在信息系统项目管理的（ ）阶段。",
          "options": [
            {
              "key": "A",
              "text": "项目启动"
            },
            {
              "key": "B",
              "text": "项目计划"
            },
            {
              "key": "C",
              "text": "项目实施与控制"
            },
            {
              "key": "D",
              "text": "项目收尾"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "信息系统项目变更管理发生在项目实施与控制阶段。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s242",
          "section": "第十章",
          "number": 242,
          "type": "single",
          "stem": "以下（ ）不是风险识别的主要方法。",
          "options": [
            {
              "key": "A",
              "text": "因果图法"
            },
            {
              "key": "B",
              "text": "德尔菲法"
            },
            {
              "key": "C",
              "text": "头脑风暴法"
            },
            {
              "key": "D",
              "text": "访谈法"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "风险识别常用德尔菲法、头脑风暴法和访谈法等；因果图法主要用于质量原因分析，不是风险识别的主要方法。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s243",
          "section": "第十章",
          "number": 243,
          "type": "single",
          "stem": "在信息系统维护中，（ ）应根据需求变化或硬件环境的变化对程序进行部分或全部的修改。",
          "options": [
            {
              "key": "A",
              "text": "数据文件维护"
            },
            {
              "key": "B",
              "text": "代码维护"
            },
            {
              "key": "C",
              "text": "硬件维护"
            },
            {
              "key": "D",
              "text": "程序维护"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "程序维护负责根据需求变化或硬件环境变化对程序进行部分或全部修改。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s244",
          "section": "第十章",
          "number": 244,
          "type": "single",
          "stem": "系统出现缺陷时，修改程序的任务应该由（ ）来完成。",
          "options": [
            {
              "key": "A",
              "text": "系统分析人员"
            },
            {
              "key": "B",
              "text": "系统编程人员"
            },
            {
              "key": "C",
              "text": "系统编程人员和系统分析人员"
            },
            {
              "key": "D",
              "text": "整个项目小组"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统出现缺陷时，修改程序的任务应由系统编程人员完成。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s245",
          "section": "第十章",
          "number": 245,
          "type": "single",
          "stem": "可复用的软件成分不必具有以下（ ）属性。",
          "options": [
            {
              "key": "A",
              "text": "容易获取"
            },
            {
              "key": "B",
              "text": "结构清晰"
            },
            {
              "key": "C",
              "text": "高度可适性"
            },
            {
              "key": "D",
              "text": "模块化"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "可复用软件成分应结构清晰、具有高度可适性和模块化，不必具有“容易获取”这一属性。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s246",
          "section": "第十章",
          "number": 246,
          "type": "single",
          "stem": "（ ）包括系统操作规程、系统安全保密制度、系统修改规程、系统定期维护制度以及系统运行状况记录和日志归档等。",
          "options": [
            {
              "key": "A",
              "text": "系统运行管理的组织机构"
            },
            {
              "key": "B",
              "text": "基础数据的管理"
            },
            {
              "key": "C",
              "text": "运行管理制度"
            },
            {
              "key": "D",
              "text": "系统运行结果分析"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "运行管理制度包括系统操作规程、安全保密制度、修改规程、定期维护制度以及运行状况记录和日志归档等。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s247",
          "section": "第十章",
          "number": 247,
          "type": "single",
          "stem": "管理信息系统投入运行后，必须加强系统运行的日常管理，以下属于系统管理员的工作内容是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "系统运行情况的记录"
            },
            {
              "key": "B",
              "text": "程序的维护"
            },
            {
              "key": "C",
              "text": "数据文件的维护"
            },
            {
              "key": "D",
              "text": "代码的维护"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "系统管理员的重要日常工作包括记录系统运行情况；程序、数据文件和代码维护属于相应维护人员的工作。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s248",
          "section": "第十章",
          "number": 248,
          "type": "single",
          "stem": "系统实施后评价的目的不包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "检查系统是否达到预期目标"
            },
            {
              "key": "B",
              "text": "评估新系统是否比旧系统节省了资源"
            },
            {
              "key": "C",
              "text": "分析系统的管理工作是否完善"
            },
            {
              "key": "D",
              "text": "提出今后系统改进和扩展的方向"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "系统实施后评价的目的包括检查系统是否达到预期目标、分析管理工作是否完善、提出改进和扩展方向，不包括评估新旧系统谁更节省资源。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-s249",
          "section": "第十章",
          "number": 249,
          "type": "single",
          "stem": "系统实施后的评价是指（ ）。",
          "options": [
            {
              "key": "A",
              "text": "新系统运行性能与预定目标的比较"
            },
            {
              "key": "B",
              "text": "确定系统失败原因，进行适当调整"
            },
            {
              "key": "C",
              "text": "在系统切换前进行的评价"
            },
            {
              "key": "D",
              "text": "a、b和c"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "系统实施后的评价是指将新系统运行性能与预定目标进行比较。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m001",
          "section": "第一章",
          "number": 1,
          "type": "multiple",
          "stem": "新兴信息技术对管理信息系统的影响，表现在（ ）。",
          "options": [
            {
              "key": "A",
              "text": "可以将内部信息系统产生的数据、物联网中传感器收集到的数据、社交媒体中用户产生的数据以及移动平台产生的数据有效地整合"
            },
            {
              "key": "B",
              "text": "云计算为组织提供了依靠外部资源进行数据管理和数据分析的服务模式"
            },
            {
              "key": "C",
              "text": "大数据与云计算的结合，能够为企业带来更大的可扩展性、成本节约和规模经济等优势"
            },
            {
              "key": "D",
              "text": "可以有效地保护使用信息系统用户的个人隐私"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "新兴信息技术能够整合多源数据，云计算提供外部资源服务模式，大数据与云计算结合带来可扩展性、成本节约等优势；但并不能自动保护用户隐私，(D) 错误。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m002",
          "section": "第一章",
          "number": 2,
          "type": "multiple",
          "stem": "经济全球化的特征表现为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "生产的全球化，跨国公司越来越成为世界经济的主导力量"
            },
            {
              "key": "B",
              "text": "企业消除了组织边界，可以在世界范围内自由地进行资源的选择和配置"
            },
            {
              "key": "C",
              "text": "管理活动所运用的社会资源充满了更多的不确定性，市场竞争更为激烈"
            },
            {
              "key": "D",
              "text": "市场的全球化，国际贸易迅速发展"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "经济全球化表现为生产全球化、跨国公司主导、市场竞争不确定性增强以及市场与贸易全球化；“消除了组织边界”过于绝对，(B) 错误。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m003",
          "section": "第一章",
          "number": 3,
          "type": "multiple",
          "stem": "信息系统可以通过以下方式，实现对管理职能的支持。（ ）",
          "options": [
            {
              "key": "A",
              "text": "信息系统促使传统的企业组织结构向扁平式结构的非集中管理转变"
            },
            {
              "key": "B",
              "text": "信息系统取代了人，实现了管理过程的自动化"
            },
            {
              "key": "C",
              "text": "信息系统不断提高其对决策的支持作用"
            },
            {
              "key": "D",
              "text": "信息系统能够随时掌握管理运行动态的系统监测信息"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "信息系统可推动组织结构扁平化、强化对决策的支持并实时监测管理运行动态；它不能取代人实现管理全过程自动化，(B) 错误。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m004",
          "section": "第一章",
          "number": 4,
          "type": "multiple",
          "stem": "信息技术和管理信息系统的发展极大地促进了生产、经营和管理工作，但同时也向我们提出了许多挑战：（ ）。",
          "options": [
            {
              "key": "A",
              "text": "信息系统会带来管理思想、管理制度、管理方法、权力结构和人们习惯的变化"
            },
            {
              "key": "B",
              "text": "信息系统对员工的素质和文化水平有较高的要求"
            },
            {
              "key": "C",
              "text": "信息系统如何保护个人隐私，使顾客认识到企业的信息收集和使用过程都是公平、公正、合理的"
            },
            {
              "key": "D",
              "text": "信息系统如何通过尽可能少的获取外部信息来实现其功能"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "信息技术发展会带来管理思想、制度和习惯的变化，对员工素质提出更高要求，并带来隐私保护等挑战；D 不属于应关注的挑战，(D) 错误。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m005",
          "section": "第一章",
          "number": 5,
          "type": "multiple",
          "stem": "信息系统在获取和使用外部资源时，应该关注（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据接入、清洗、垃圾过滤、信息提取等问题"
            },
            {
              "key": "B",
              "text": "对多源异构的关系数据、文本数据、视音频数据、图形图像数据、二进制数据等进行有效的融合分析"
            },
            {
              "key": "C",
              "text": "数据的质量"
            },
            {
              "key": "D",
              "text": "数据权属的确定、数据共享的体制和机制等问题"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "获取和使用外部资源时，需要关注数据接入清洗与信息提取、多源异构数据融合、数据质量以及数据权属和共享机制等问题，四项均正确。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m006",
          "section": "第二章",
          "number": 6,
          "type": "multiple",
          "stem": "管理信息系统的特点，下面说法正确的是( )。",
          "options": [
            {
              "key": "A",
              "text": "它是一个对组织乃至整个供需链进行全面管理的统合系统"
            },
            {
              "key": "B",
              "text": "它是多学科交叉形成的系统"
            },
            {
              "key": "C",
              "text": "它是一个与先进管理方法和手段相结合的信息系统"
            },
            {
              "key": "D",
              "text": "它是一个可以智能决策的信息系统"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "管理信息系统是对组织乃至供需链进行全面管理的统合系统，具有多学科交叉、与先进管理方法相结合等特点；它并不等同于可以智能决策的系统，(D) 错误。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m007",
          "section": "第二章",
          "number": 7,
          "type": "multiple",
          "stem": "管理信息系统是由各功能子系统组成的，每一个子系统又可以分为( )等主要信息处理部分。",
          "options": [
            {
              "key": "A",
              "text": "业务处理"
            },
            {
              "key": "B",
              "text": "运行控制"
            },
            {
              "key": "C",
              "text": "管理控制"
            },
            {
              "key": "D",
              "text": "战略管理"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "管理信息系统的每个功能子系统都可分为业务处理、运行控制、管理控制和战略管理等主要信息处理部分。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m008",
          "section": "第二章",
          "number": 8,
          "type": "multiple",
          "stem": "MRP Ⅱ的核心在于各级计划系统，不包括在主计划中的是( )。",
          "options": [
            {
              "key": "A",
              "text": "生产计划大纲"
            },
            {
              "key": "B",
              "text": "粗能力需求计划"
            },
            {
              "key": "C",
              "text": "物料需求计划"
            },
            {
              "key": "D",
              "text": "车间作业计划"
            }
          ],
          "answer": [
            "C",
            "D"
          ],
          "explanation": "MRP Ⅱ 的主计划主要包括生产计划大纲和粗能力需求计划；物料需求计划与车间作业计划属于后续细化计划，不包括在主计划中。故选 CD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m009",
          "section": "第二章",
          "number": 9,
          "type": "multiple",
          "stem": "关于ERP 的概念,下面描述正确的是( )。",
          "options": [
            {
              "key": "A",
              "text": "它是一种先进的管理思想和模式"
            },
            {
              "key": "B",
              "text": "它是融合了企业管理理念、业务流程、基础数据、人力、物力、计算机硬件和软件的企业资源管理系统"
            },
            {
              "key": "C",
              "text": "它是由供应商、制造商、仓库、配送中心和渠道商等构成的物流网络"
            },
            {
              "key": "D",
              "text": "它是一套商品化的软件产品"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "ERP 既是先进的管理思想和模式，也是融合企业资源的综合管理系统和商品化软件产品；C 描述的是供应链物流网络，不是 ERP 概念本身，(C) 错误。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m010",
          "section": "第二章",
          "number": 10,
          "type": "multiple",
          "stem": "下面说法正确的有( )。",
          "options": [
            {
              "key": "A",
              "text": "管理信息系统不仅是一个能向管理者提供帮助的基于计算机的人机系统，而且也是一个社会技术系统"
            },
            {
              "key": "B",
              "text": "知识经济时代，企业通过实施管理信息系统，整合自己的内部资源，就可以为企业创造竞争优势"
            },
            {
              "key": "C",
              "text": "从层次上划分，信息系统可分为业务信息系统、管理信息系统和决策支持系统"
            },
            {
              "key": "D",
              "text": "云服务工作模式下，采用边缘计算技术，通过在网络的边缘进行数据处理会使系统更加高效"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "A 正确，管理信息系统既是人机系统也是社会技术系统；B 过于绝对，仅整合内部资源不足以必然形成竞争优势，(B) 错误；C、D 均正确。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m011",
          "section": "第三章",
          "number": 11,
          "type": "multiple",
          "stem": "非关系型数据库有着更复杂的分类，典型的类型包括( )。",
          "options": [
            {
              "key": "A",
              "text": "key-value数据库"
            },
            {
              "key": "B",
              "text": "文档数据库"
            },
            {
              "key": "C",
              "text": "Column-oriented数据库"
            },
            {
              "key": "D",
              "text": "图存数据库"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "典型的非关系型数据库包括 key-value 数据库、文档数据库、列族（Column-oriented）数据库和图数据库。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m012",
          "section": "第三章",
          "number": 12,
          "type": "multiple",
          "stem": "物联网常用的技术包括( )。",
          "options": [
            {
              "key": "A",
              "text": "软件无线电技术"
            },
            {
              "key": "B",
              "text": "超宽带无线通信技术"
            },
            {
              "key": "C",
              "text": "语音识别技术"
            },
            {
              "key": "D",
              "text": "射频识别技术"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "物联网常用技术包括软件无线电、超宽带无线通信和射频识别等；语音识别不属于物联网的基础通信技术。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m013",
          "section": "第三章",
          "number": 13,
          "type": "multiple",
          "stem": "工业互联网是寄生在互联网上的新型互联网络，在( )等方面都有它的核心技术。",
          "options": [
            {
              "key": "A",
              "text": "边缘计算体系"
            },
            {
              "key": "B",
              "text": "数据分析体系"
            },
            {
              "key": "C",
              "text": "云端服务体系"
            },
            {
              "key": "D",
              "text": "标识解析体系"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "工业互联网的核心技术体系主要包括边缘计算体系、云端服务体系和标识解析体系等方面。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m014",
          "section": "第三章",
          "number": 14,
          "type": "multiple",
          "stem": "从管理的视角看，大数据的特征包括( )。",
          "options": [
            {
              "key": "A",
              "text": "高速增长性"
            },
            {
              "key": "B",
              "text": "价值丰富性"
            },
            {
              "key": "C",
              "text": "功能多样性"
            },
            {
              "key": "D",
              "text": "决策有用性"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "从管理视角看，大数据具有高速增长性、功能多样性和决策有用性等特征；价值密度低而非价值丰富。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m015",
          "section": "第三章",
          "number": 15,
          "type": "multiple",
          "stem": "云计算作为一种新型的服务模式，能够实现( )。",
          "options": [
            {
              "key": "A",
              "text": "快速部署"
            },
            {
              "key": "B",
              "text": "按需服务"
            },
            {
              "key": "C",
              "text": "资源虚拟化"
            },
            {
              "key": "D",
              "text": "分布式数据处理"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "云计算能够实现快速部署、按需服务、资源虚拟化和分布式数据处理。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m016",
          "section": "第四章",
          "number": 16,
          "type": "multiple",
          "stem": "属于企业系统规划法内容的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "定义数据类"
            },
            {
              "key": "B",
              "text": "描述企业目标"
            },
            {
              "key": "C",
              "text": "定义业务过程"
            },
            {
              "key": "D",
              "text": "识别关键成功因素"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "企业系统规划法（BSP）包括描述企业目标、定义业务过程和定义数据类等内容；识别关键成功因素属于 CSF 法。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m017",
          "section": "第四章",
          "number": 17,
          "type": "multiple",
          "stem": "以下属于 CASE 工具的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "Visio"
            },
            {
              "key": "B",
              "text": "C#"
            },
            {
              "key": "C",
              "text": "Power Designer"
            },
            {
              "key": "D",
              "text": "Rose"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "Visio、Power Designer 和 Rose 都是常用的 CASE 工具；C# 是编程语言，不属于 CASE 工具。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m018",
          "section": "第四章",
          "number": 18,
          "type": "multiple",
          "stem": "以下属于信息系统规划特点和内容的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "面向全局、面向长远的关键问题"
            },
            {
              "key": "B",
              "text": "确定总体发展战略与结构"
            },
            {
              "key": "C",
              "text": "面向高层管理人员"
            },
            {
              "key": "D",
              "text": "详细的需求分析"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "信息系统规划面向全局、面向长远的关键问题，确定总体发展战略与结构，并主要面向高层管理人员；详细需求分析属于系统分析阶段。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m019",
          "section": "第四章",
          "number": 19,
          "type": "multiple",
          "stem": "U/C矩阵的描述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "说明程序模块和数据元素的关系"
            },
            {
              "key": "B",
              "text": "确定信息系统子系统的划分"
            },
            {
              "key": "C",
              "text": "在系统规划阶段使用"
            },
            {
              "key": "D",
              "text": "U 表示 Use,C 表示 Create"
            }
          ],
          "answer": [
            "B",
            "C",
            "D"
          ],
          "explanation": "U/C 矩阵用于描述业务过程与数据类的关系，在系统规划阶段用于划分子系统，U 表示 Use、C 表示 Create；A 表述不准确。故选 BCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m020",
          "section": "第四章",
          "number": 20,
          "type": "multiple",
          "stem": "CSF 法的主要步骤有哪些（ ）?",
          "options": [
            {
              "key": "A",
              "text": "了解企业或 MIS 的战略目标"
            },
            {
              "key": "B",
              "text": "确定关键成功因素"
            },
            {
              "key": "C",
              "text": "识别所有的成功因素"
            },
            {
              "key": "D",
              "text": "明确各关键因素的性能指标和评估标准"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "CSF 法的主要步骤包括了解企业或 MIS 战略目标、识别所有成功因素、确定关键成功因素，以及明确各关键因素的性能指标和评估标准。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m021",
          "section": "第五章",
          "number": 21,
          "type": "multiple",
          "stem": "下列选项中属于数据字典的内容的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据模型"
            },
            {
              "key": "B",
              "text": "外部实体"
            },
            {
              "key": "C",
              "text": "处理逻辑"
            },
            {
              "key": "D",
              "text": "数据结构"
            }
          ],
          "answer": [
            "B",
            "C",
            "D"
          ],
          "explanation": "数据字典主要描述外部实体、处理逻辑、数据结构、数据流、数据存储等条目；数据模型不属于数据字典的内容。故选 BCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m022",
          "section": "第五章",
          "number": 22,
          "type": "multiple",
          "stem": "以下各点中（ ）是描述处理逻辑的工具。",
          "options": [
            {
              "key": "A",
              "text": "结构英语描述"
            },
            {
              "key": "B",
              "text": "数据字典"
            },
            {
              "key": "C",
              "text": "判断树"
            },
            {
              "key": "D",
              "text": "判断表"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "描述处理逻辑的常用工具包括结构英语描述、判断树和判断表；数据字典用于定义数据项，不是处理逻辑描述工具。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m023",
          "section": "第五章",
          "number": 23,
          "type": "multiple",
          "stem": "下面关于数据流程图说法中正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "处理过程必须有输入和输出数据"
            },
            {
              "key": "B",
              "text": "子图的数据流与父图的数据流应保持一致"
            },
            {
              "key": "C",
              "text": "数据流不能从外部实体直接到数据存储"
            },
            {
              "key": "D",
              "text": "数据流在外部实体之间或数据存储之间流动"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "数据流程图中处理过程必须有输入和输出数据，子图与父图的数据流应保持一致，数据流不能从外部实体直接流向数据存储；D 说法错误。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m024",
          "section": "第五章",
          "number": 24,
          "type": "multiple",
          "stem": "结构化系统开发方法包含以下（ ）部分。",
          "options": [
            {
              "key": "A",
              "text": "系统分析"
            },
            {
              "key": "B",
              "text": "系统设计"
            },
            {
              "key": "C",
              "text": "系统实施"
            },
            {
              "key": "D",
              "text": "系统规划"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "结构化系统开发方法主要包括系统分析、系统设计和系统实施等部分，系统规划不属于其组成阶段。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m025",
          "section": "第五章",
          "number": 25,
          "type": "multiple",
          "stem": "结构化系统开发方法具有（ ）特点。",
          "options": [
            {
              "key": "A",
              "text": "自上而下和自下而上策略结合"
            },
            {
              "key": "B",
              "text": "遵循用户至上的原则"
            },
            {
              "key": "C",
              "text": "严格区分系统开发的阶段性"
            },
            {
              "key": "D",
              "text": "标准规范"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "结构化系统开发方法具有自上而下与自下而上结合、用户至上、严格区分开发阶段、标准规范等特点。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m026",
          "section": "第六章",
          "number": 26,
          "type": "multiple",
          "stem": "下面哪些是系统物理配置方案的设计依据?（ ）",
          "options": [
            {
              "key": "A",
              "text": "系统的吞吐量"
            },
            {
              "key": "B",
              "text": "系统的响应时间"
            },
            {
              "key": "C",
              "text": "地域范围"
            },
            {
              "key": "D",
              "text": "系统的可靠性"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "系统物理配置方案的设计依据包括系统的吞吐量、响应时间、地域范围和可靠性等。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m027",
          "section": "第六章",
          "number": 27,
          "type": "multiple",
          "stem": "下面哪些说法是正确的?（ ）",
          "options": [
            {
              "key": "A",
              "text": "关系的主码只能由表中的一个属性构成"
            },
            {
              "key": "B",
              "text": "关系的第二范式要求所有非主属性完全依赖于其主码"
            },
            {
              "key": "C",
              "text": "关系的第三范式要求所有非主属性直接依赖于其主码"
            },
            {
              "key": "D",
              "text": "关系就是二维表"
            }
          ],
          "answer": [
            "B",
            "C"
          ],
          "explanation": "第二范式要求所有非主属性完全依赖于主码，第三范式要求非主属性直接依赖于主码；A 错在主码可由多个属性组成，D 表述不严谨。故选 BC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m028",
          "section": "第六章",
          "number": 28,
          "type": "multiple",
          "stem": "下面哪些是输出设计的内容?（ ）",
          "options": [
            {
              "key": "A",
              "text": "输出设备"
            },
            {
              "key": "B",
              "text": "原始单据的格式"
            },
            {
              "key": "C",
              "text": "输出介质"
            },
            {
              "key": "D",
              "text": "数据的校验方法"
            }
          ],
          "answer": [
            "A",
            "C"
          ],
          "explanation": "输出设计内容包括输出设备、输出介质和输出格式等；原始单据格式设计属于输入设计，数据校验方法也属于输入设计。故选 AC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m029",
          "section": "第六章",
          "number": 29,
          "type": "multiple",
          "stem": "输入设计应遵循以下哪些原则?（ ）",
          "options": [
            {
              "key": "A",
              "text": "内容要丰富"
            },
            {
              "key": "B",
              "text": "减少延迟"
            },
            {
              "key": "C",
              "text": "减少数据差错"
            },
            {
              "key": "D",
              "text": "过程应尽量简化"
            }
          ],
          "answer": [
            "B",
            "C",
            "D"
          ],
          "explanation": "输入设计应遵循减少延迟、减少数据差错和尽量简化过程等原则，内容并非越丰富越好。故选 BCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m030",
          "section": "第六章",
          "number": 30,
          "type": "multiple",
          "stem": "下面哪些设备是输入设备?（ ）",
          "options": [
            {
              "key": "A",
              "text": "鼠标"
            },
            {
              "key": "B",
              "text": "光笔"
            },
            {
              "key": "C",
              "text": "绘图仪"
            },
            {
              "key": "D",
              "text": "智能卡"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "鼠标、光笔和智能卡都是输入设备，绘图仪属于输出设备。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m031",
          "section": "第七章",
          "number": 31,
          "type": "multiple",
          "stem": "结构化程序设计方法的特点是采用以下基本逻辑结构来编写程序（ ）。",
          "options": [
            {
              "key": "A",
              "text": "顺序结构"
            },
            {
              "key": "B",
              "text": "循环结构"
            },
            {
              "key": "C",
              "text": "查询结构"
            },
            {
              "key": "D",
              "text": "选择结构"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "结构化程序设计方法采用顺序结构、循环结构和选择结构三种基本逻辑结构编写程序，不包括查询结构。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m032",
          "section": "第七章",
          "number": 32,
          "type": "multiple",
          "stem": "在 UML中，当描述系统的软件结构时，应采用（ ）。",
          "options": [
            {
              "key": "A",
              "text": "协作图"
            },
            {
              "key": "B",
              "text": "组件图"
            },
            {
              "key": "C",
              "text": "类图"
            },
            {
              "key": "D",
              "text": "状态图"
            }
          ],
          "answer": [
            "B",
            "C"
          ],
          "explanation": "在 UML 中描述系统软件结构时，应采用组件图和类图；状态图描述状态转换，协作图描述对象协作关系。故选 BC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m033",
          "section": "第七章",
          "number": 33,
          "type": "multiple",
          "stem": "集成开发环境一般由（ ）和图形用户界面工具等组成。",
          "options": [
            {
              "key": "A",
              "text": "代码编辑器"
            },
            {
              "key": "B",
              "text": "调试器"
            },
            {
              "key": "C",
              "text": "处理器"
            },
            {
              "key": "D",
              "text": "编译器"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "集成开发环境一般由代码编辑器、调试器、编译器和图形用户界面工具等组成，处理器属于硬件。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m034",
          "section": "第七章",
          "number": 34,
          "type": "multiple",
          "stem": "程序调试包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "代码测试"
            },
            {
              "key": "B",
              "text": "模块测试"
            },
            {
              "key": "C",
              "text": "程序功能测试"
            },
            {
              "key": "D",
              "text": "特殊测试"
            }
          ],
          "answer": [
            "A",
            "C"
          ],
          "explanation": "程序调试包括代码测试和程序功能测试；模块测试、特殊测试属于范围更广的系统测试内容。故选 AC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m035",
          "section": "第七章",
          "number": 35,
          "type": "multiple",
          "stem": "信息系统的切换方法一般包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "并行切换法"
            },
            {
              "key": "B",
              "text": "试点过渡法"
            },
            {
              "key": "C",
              "text": "直接切换法"
            },
            {
              "key": "D",
              "text": "间接切换法"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "信息系统的切换方法一般包括并行切换法、试点过渡法和直接切换法，不包括间接切换法。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m036",
          "section": "第八章",
          "number": 36,
          "type": "multiple",
          "stem": "构成对象的基本要素包括：(1)标识，即对象的名称，用来在问题域中区分其他对象；(2)数据，也称状态，描述对象属性的存储或数据结构；(3)操作，即对象的行为，对象运动特性的描述；(4)接口，是指对象接受外部消息所指定的操作名称集合。记录对象静止特征的数据包括（ ）与（ ）两部分。",
          "options": [
            {
              "key": "A",
              "text": "操作数据"
            },
            {
              "key": "B",
              "text": "公共数据"
            },
            {
              "key": "C",
              "text": "接口数据"
            },
            {
              "key": "D",
              "text": "私有数据"
            }
          ],
          "answer": [
            "B",
            "D"
          ],
          "explanation": "记录对象静止特征的数据包括公共数据和私有数据两部分，用于描述对象的属性状态。故选 BD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m037",
          "section": "第八章",
          "number": 37,
          "type": "multiple",
          "stem": "面向对象建模语言出现于20世纪70年代中期，到1994年，建模语言的种类激增至50多种。这些建模语言各有千秋，为系统分析、设计提供不同的模型，模型表述元素也各不相同。而在该语言的发展中，存在的最突出的问题是，缺乏支持分析、设计及实施各阶段成果有效交流的公共平台，这极大地妨碍了用户及开发人员之间的交流，导致开发各阶段出现错误或阻滞。（ ）、（ ）和（ ）三人在原有各自进行的面向对象分析与设计方法学研究的基础上，相互借鉴与合作，共同推出了标准建模语言UML。",
          "options": [
            {
              "key": "A",
              "text": "Grady Booch"
            },
            {
              "key": "B",
              "text": "James Rumbaugh"
            },
            {
              "key": "C",
              "text": "Steven Jobs"
            },
            {
              "key": "D",
              "text": "Ivar Jacobson"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "标准建模语言 UML 由 Grady Booch、James Rumbaugh 和 Ivar Jacobson 三人合作推出。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m038",
          "section": "第八章",
          "number": 38,
          "type": "multiple",
          "stem": "面向对象系统设计阶段要解决的问题是如何把分析阶段确定出来的对象和类配置起来以实现系统功能，并建立系统体系结构。具体任务有以下几项：（ ）、（ ）和（ ）。",
          "options": [
            {
              "key": "A",
              "text": "识别对象/类及其关系"
            },
            {
              "key": "B",
              "text": "对实体对象进行增、并、改，并识别接口对象和控制对象"
            },
            {
              "key": "C",
              "text": "确定实体对象、接口对象和控制对象之间的各种关系"
            },
            {
              "key": "D",
              "text": "完善对象类结构图，组织系统的体系结构"
            }
          ],
          "answer": [
            "B",
            "C",
            "D"
          ],
          "explanation": "面向对象设计阶段需对实体对象进行增、并、改并识别接口对象和控制对象，确定三类对象之间的关系，完善对象类结构图并组织系统体系结构；A 属于分析阶段。故选 BCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m039",
          "section": "第八章",
          "number": 39,
          "type": "multiple",
          "stem": "据 Coad & Yourdon 的面向对象设计模型，一般的应用系统由问题领域子系统、人机交互子系统、（ ）、（ ）、（ ）和（ ）六部分组成。",
          "options": [
            {
              "key": "A",
              "text": "外部接口子系统"
            },
            {
              "key": "B",
              "text": "数据管理子系统"
            },
            {
              "key": "C",
              "text": "任务管理子系统"
            },
            {
              "key": "D",
              "text": "基础对象子系统"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "根据 Coad & Yourdon 的面向对象设计模型，应用系统由问题领域、人机交互、外部接口、数据管理、任务管理和基础对象六个子系统组成。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m040",
          "section": "第八章",
          "number": 40,
          "type": "multiple",
          "stem": "产品度量是通过统计逻辑设计中的类或物理设计中已经完成及正在工作的组件之数目，来帮助开发人员测量开发进度。目前，常用的独立于语言的面向对象系统度量标准有：（ ）、（ ）、（ ）和（ ）、类的应答数(执行应答消息的方法，数目越大意味着复杂性越高)以及方法内聚缺乏度等。",
          "options": [
            {
              "key": "A",
              "text": "每个类的加权方法"
            },
            {
              "key": "B",
              "text": "继承树的深度"
            },
            {
              "key": "C",
              "text": "子节点的数量"
            },
            {
              "key": "D",
              "text": "对象类间的耦合度"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "常用的面向对象系统度量标准包括每个类的加权方法、继承树的深度、子节点数量、对象类间的耦合度等。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m041",
          "section": "第九章",
          "number": 41,
          "type": "multiple",
          "stem": "MVC架构中控制器的功能是( )。",
          "options": [
            {
              "key": "A",
              "text": "接收用户请求"
            },
            {
              "key": "B",
              "text": "显示数据"
            },
            {
              "key": "C",
              "text": "选择模型进行处理"
            },
            {
              "key": "D",
              "text": "将模型处理的结果反馈给视图"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "MVC 中控制器负责接收用户请求、选择模型进行处理并将处理结果反馈给视图；显示数据是视图的职责。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m042",
          "section": "第九章",
          "number": 42,
          "type": "multiple",
          "stem": "下列哪种语言可以实现动态页面的编程?( )",
          "options": [
            {
              "key": "A",
              "text": "ASP"
            },
            {
              "key": "B",
              "text": "JSP"
            },
            {
              "key": "C",
              "text": "PHP"
            },
            {
              "key": "D",
              "text": "HTML"
            }
          ],
          "answer": [
            "A",
            "B",
            "C"
          ],
          "explanation": "ASP、JSP、PHP 都可以实现动态页面编程；HTML 是静态标记语言。故选 ABC。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m043",
          "section": "第九章",
          "number": 43,
          "type": "multiple",
          "stem": "JSP的内置对象包括( )。",
          "options": [
            {
              "key": "A",
              "text": "request"
            },
            {
              "key": "B",
              "text": "response"
            },
            {
              "key": "C",
              "text": "session"
            },
            {
              "key": "D",
              "text": "application"
            },
            {
              "key": "E",
              "text": "out"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "explanation": "JSP 内置对象包括 request、response、session、application、out 等。故选 ABCDE。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m044",
          "section": "第九章",
          "number": 44,
          "type": "multiple",
          "stem": "下面关于 JavaBean 规则的说法( )是错误的。",
          "options": [
            {
              "key": "A",
              "text": "若类的成员变量的名字是 xxx，则对其属性值的操作必须通过 getXxx 和setXxx方法进行"
            },
            {
              "key": "B",
              "text": "类中的构造函数可以有参数"
            },
            {
              "key": "C",
              "text": "类内部属性必须是私有的"
            },
            {
              "key": "D",
              "text": "类中方法的访问权限没有限制"
            }
          ],
          "answer": [
            "B",
            "D"
          ],
          "explanation": "JavaBean 要求提供无参构造函数，且方法访问权限需符合规范；B“构造函数可以有参数”、D“方法访问权限没有限制”是错误的。故选 BD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m045",
          "section": "第九章",
          "number": 45,
          "type": "multiple",
          "stem": "企业要进行产品推广可以借助哪些移动终端技术?( )",
          "options": [
            {
              "key": "A",
              "text": "服务号"
            },
            {
              "key": "B",
              "text": "订阅号"
            },
            {
              "key": "C",
              "text": "WEB数据库"
            },
            {
              "key": "D",
              "text": "App"
            }
          ],
          "answer": [
            "A",
            "B",
            "D"
          ],
          "explanation": "企业进行产品推广可借助服务号、订阅号和 App 等移动终端技术；Web 数据库不是推广渠道。故选 ABD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m046",
          "section": "第十章",
          "number": 46,
          "type": "multiple",
          "stem": "项目计划中经常使用的工具包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "工作分解结构图"
            },
            {
              "key": "B",
              "text": "工作包"
            },
            {
              "key": "C",
              "text": "网络图"
            },
            {
              "key": "D",
              "text": "责任矩阵"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "项目计划中常用的工具包括工作分解结构图、工作包、网络图和责任矩阵。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m047",
          "section": "第十章",
          "number": 47,
          "type": "multiple",
          "stem": "项目成本估算的种类包括（ ）。",
          "options": [
            {
              "key": "A",
              "text": "初步估算"
            },
            {
              "key": "B",
              "text": "中期估算"
            },
            {
              "key": "C",
              "text": "控制估算"
            },
            {
              "key": "D",
              "text": "最终估算"
            }
          ],
          "answer": [
            "A",
            "C",
            "D"
          ],
          "explanation": "项目成本估算种类包括初步估算、控制估算和最终估算，不包括中期估算。故选 ACD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m048",
          "section": "第十章",
          "number": 48,
          "type": "multiple",
          "stem": "成本估算的方法有（ ）。",
          "options": [
            {
              "key": "A",
              "text": "自下而上法"
            },
            {
              "key": "B",
              "text": "自上而下法"
            },
            {
              "key": "C",
              "text": "固定估算"
            },
            {
              "key": "D",
              "text": "弹性估算"
            }
          ],
          "answer": [
            "A",
            "B"
          ],
          "explanation": "成本估算的常用方法包括自下而上法和自上而下法，固定估算、弹性估算不是成本估算方法。故选 AB。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m049",
          "section": "第十章",
          "number": 49,
          "type": "multiple",
          "stem": "项目冲突的来源有（ ）。",
          "options": [
            {
              "key": "A",
              "text": "项目优先权冲突"
            },
            {
              "key": "B",
              "text": "技术冲突"
            },
            {
              "key": "C",
              "text": "费用冲突"
            },
            {
              "key": "D",
              "text": "项目成员个性冲突"
            }
          ],
          "answer": [
            "A",
            "B",
            "C",
            "D"
          ],
          "explanation": "项目冲突的来源包括项目优先权冲突、技术冲突、费用冲突和项目成员个性冲突等。故选 ABCD。",
          "explanationAdjusted": false
        },
        {
          "id": "mis-m050",
          "section": "第十章",
          "number": 50,
          "type": "multiple",
          "stem": "以下属于知识工程研究范畴的广义软件复用的有（ ）。",
          "options": [
            {
              "key": "A",
              "text": "软件成分复用"
            },
            {
              "key": "B",
              "text": "方法复用"
            },
            {
              "key": "C",
              "text": "知识复用"
            },
            {
              "key": "D",
              "text": "标准复用"
            }
          ],
          "answer": [
            "B",
            "C",
            "D"
          ],
          "explanation": "知识工程研究范畴的广义软件复用包括方法复用、知识复用和标准复用；软件成分复用属于狭义的软件复用。故选 BCD。",
          "explanationAdjusted": false
        }
      ]
    },
    "subjective": {
      "total": 266,
      "typeOrder": [
        "term",
        "short"
      ],
      "typeLabels": {
        "term": "名词解释",
        "short": "简答题"
      },
      "typeCounts": {
        "term": 113,
        "short": 153
      },
      "sections": [
        {
          "name": "第一章",
          "count": 40
        },
        {
          "name": "第二章",
          "count": 22
        },
        {
          "name": "第三章",
          "count": 39
        },
        {
          "name": "第四章",
          "count": 20
        },
        {
          "name": "第五章",
          "count": 38
        },
        {
          "name": "第六章",
          "count": 53
        },
        {
          "name": "第七章",
          "count": 15
        },
        {
          "name": "第八章",
          "count": 10
        },
        {
          "name": "第九章",
          "count": 14
        },
        {
          "name": "第十章",
          "count": 15
        }
      ],
      "items": [
        {
          "id": "mis-term001",
          "section": "第一章",
          "number": 1,
          "type": "term",
          "question": "人造系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "人造系统是指人类为了达到某种目的而对一系列的要素做出有规律的安排，使之成为一个相关联的整体。"
            }
          ]
        },
        {
          "id": "mis-term002",
          "section": "第一章",
          "number": 2,
          "type": "term",
          "question": "信息系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息系统是一个人造系统，它由人、硬件、软件和数据资源组成，目的是及时、正确地收集、加工、存储、传递和提供决策所需的信息，实现组织中各项活动的管理、调节和控制。"
            }
          ]
        },
        {
          "id": "mis-term003",
          "section": "第一章",
          "number": 3,
          "type": "term",
          "question": "信息的时效性",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息的时效性是指从信息源发送信息，经过接收、加工、传递、利用的时间间隔及其效率。时间间隔愈短，使用信息愈及时，使用程度愈高，时效性愈强。"
            }
          ]
        },
        {
          "id": "mis-term004",
          "section": "第一章",
          "number": 4,
          "type": "term",
          "question": "熵",
          "answerBlocks": [
            {
              "type": "text",
              "text": "熵是系统的无序状态的量度，即系统的不确定性的量度。"
            }
          ]
        },
        {
          "id": "mis-term005",
          "section": "第一章",
          "number": 5,
          "type": "term",
          "question": "计划",
          "answerBlocks": [
            {
              "type": "text",
              "text": "计划是对未来做出安排和部署。"
            }
          ]
        },
        {
          "id": "mis-term006",
          "section": "第一章",
          "number": 6,
          "type": "term",
          "question": "管理信息",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理信息是反映与控制管理活动的经过加工的数据，是管理上一项极为重要的资源。"
            }
          ]
        },
        {
          "id": "mis-term007",
          "section": "第一章",
          "number": 7,
          "type": "term",
          "question": "决策支持系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "决策支持系统是一种以计算机为工具，应用决策科学及有关学科的理论与方法，以人机交互方式辅助决策者解决半结构化和非结构化决策问题的信息系统。"
            }
          ]
        },
        {
          "id": "mis-term008",
          "section": "第一章",
          "number": 8,
          "type": "term",
          "question": "战略信息",
          "answerBlocks": [
            {
              "type": "text",
              "text": "战略信息是关系到全局和重大问题决策的信息，它涉及上层管理部门对本部门下达的目标，关系到为达到这一目标所必需的资源水平和种类以及获得资源、使用资源和处理资源的指导方针等。如产品投产、停产，新厂厂址选择，开拓新市场等。"
            }
          ]
        },
        {
          "id": "mis-term009",
          "section": "第一章",
          "number": 9,
          "type": "term",
          "question": "系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统是为了达到某种目的而对一群单元做出的有规律的，使它们能成为一个相关联整体的安排。"
            }
          ]
        },
        {
          "id": "mis-term010",
          "section": "第一章",
          "number": 10,
          "type": "term",
          "question": "作业信息",
          "answerBlocks": [
            {
              "type": "text",
              "text": "作业信息是有关解决经常性的事务问题的信息，它与组织日常活动有关，并用以保证切实地完成具体任务。例如，每天统计的产量、质量数据，打印工资单等。"
            }
          ]
        },
        {
          "id": "mis-term011",
          "section": "第一章",
          "number": 11,
          "type": "term",
          "question": "管理控制信息",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理控制信息是使管理人员能掌握资源利用情况，并将实际结果与计划相比较，从而了解是否达到预定目的，并指导其采取必要措施来更有效地利用资源的信息。"
            }
          ]
        },
        {
          "id": "mis-term012",
          "section": "第一章",
          "number": 12,
          "type": "term",
          "question": "决策过程",
          "answerBlocks": [
            {
              "type": "text",
              "text": "决策过程是在一定的人力、设备、材料、技术、资金和时间因素的制约下，人们为了实现特定目标，从多种可供选择的策略中做出决断，以求得最优或较好效果的过程。"
            }
          ]
        },
        {
          "id": "mis-term013",
          "section": "第一章",
          "number": 13,
          "type": "term",
          "question": "数据",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据是记录下来可以被鉴别的符号，它本身并没有意义。数据经过处理仍然是数据，只有经过解释才有意义。"
            }
          ]
        },
        {
          "id": "mis-term014",
          "section": "第一章",
          "number": 14,
          "type": "term",
          "question": "决策",
          "answerBlocks": [
            {
              "type": "text",
              "text": "决策是人们为达到一定目的而进行的有意识、有选择的活动。"
            }
          ]
        },
        {
          "id": "mis-term015",
          "section": "第一章",
          "number": 15,
          "type": "term",
          "question": "预测",
          "answerBlocks": [
            {
              "type": "text",
              "text": "预测是计划的基础，是对未来状况做出估计的专门技术。"
            }
          ]
        },
        {
          "id": "mis-term016",
          "section": "第一章",
          "number": 16,
          "type": "term",
          "question": "经理信息系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "经理信息系统(executive information systems,EIS)是专供高层决策者使用的系统，它是综合了信息报告系统和决策支持系统的许多特征而形成的一种信息系统。"
            }
          ]
        },
        {
          "id": "mis-term017",
          "section": "第一章",
          "number": 17,
          "type": "term",
          "question": "管理信息系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理信息系统是对一个组织(单位、企业或部门)的信息进行全面管理的人和计算机相结合的系统，它综合运用计算机技术、信息技术、管理技术和决策技术，与现代化的管理思想、方法和手段结合起来，辅助管理人员进行管理和决策。"
            }
          ]
        },
        {
          "id": "mis-term018",
          "section": "第一章",
          "number": 18,
          "type": "term",
          "question": "数据分析技术",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据分析技术是对数据进行挖掘以获得知识和预测未来，并以可视化的方式将分析结果展示给决策者，帮助他们进行决策的技术。"
            }
          ]
        },
        {
          "id": "mis-term019",
          "section": "第一章",
          "number": 19,
          "type": "term",
          "question": "群体决策支持系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "群体决策支持系统(group decision support systems,GDSS)是一种在 DSS 基础上利用计算机网络与通信技术，供多个决策者为了一个共同的目标，通过某种规程相互协作地探寻半结构化或非结构化决策问题解决方案的信息系统。"
            }
          ]
        },
        {
          "id": "mis-term020",
          "section": "第一章",
          "number": 20,
          "type": "term",
          "question": "计算机集成制造系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "计算机集成制造系统(computer integrated manufacturing system,CIMS)。它是将互相独立发展起来的计算机辅助设计系统(CAD)、计算机辅助制造系统(CAM)与管理信息系统(MIS)综合为一个有机整体，从而实现设计、制造和管理过程自动化的系统。"
            }
          ]
        },
        {
          "id": "mis-term021",
          "section": "第二章",
          "number": 21,
          "type": "term",
          "question": "主生产计划",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在 MRP Ⅱ计划中起着承上启下的作用。把生产规划中确定的产品类的生产分解为每一种产品或“最终项目”的生产。所谓“最终项目”即是具有独立需求的物料。在面向订单生产的环境下，最终项目可能是产品或基本组件和通用件。"
            }
          ]
        },
        {
          "id": "mis-term022",
          "section": "第二章",
          "number": 22,
          "type": "term",
          "question": "企业资源规划(ERP)",
          "answerBlocks": [
            {
              "type": "text",
              "text": "企业资源规划(ERP)的基本构架和基本逻辑与 MRP Ⅱ并无本质上的不同。MRP Ⅱ利用计算机网络把生产计划、库存控制、物料需求、车间控制、能力需求、工艺路线、成本核算、采购、销售、财务等功能综合起来，实现企业生产的计算机集成管理，全方位地提高了企业的管理效率。ERP系统从功能上看仍是以制造过程为中心，体现了制造业的通用模式。ERP在 MRP Ⅱ原有功能的基础上，向内、外两个方向延伸，向内主张以精益生产方式改造企业生产管理系统，向外则增加了战略决策功能和供需链管理功能。"
            }
          ]
        },
        {
          "id": "mis-term023",
          "section": "第三章",
          "number": 23,
          "type": "term",
          "question": "物联网",
          "answerBlocks": [
            {
              "type": "text",
              "text": "物联网是通过激光扫描器、红外感应器、定位系统等传感设备，采用超宽带无线通信技术、软件无线电技术、射频识别技术等，把任何物体与互联网相连接，并按约定的协议，进行信息交换和通信，以实现对物体的智能化管理、定位、识别、监控、跟踪的一种新型网络。"
            }
          ]
        },
        {
          "id": "mis-term024",
          "section": "第三章",
          "number": 24,
          "type": "term",
          "question": "工业互联网",
          "answerBlocks": [
            {
              "type": "text",
              "text": "工业互联网是指通过相关的工业信息标准和互联网，把分布在各地的多层次制造资源和创新资源相互连接起来，再通过数据感知、数据分析和智能计算实现物理系统与虚拟系统融合，最终形成机机互联、人机互联且无缝对接的制造产业体系。"
            }
          ]
        },
        {
          "id": "mis-term025",
          "section": "第三章",
          "number": 25,
          "type": "term",
          "question": "数据组织",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据组织是将具有某种逻辑关系的一批数据组织起来，按一定的存储表示方式配置在计算机的存储器中，目的是使计算机处理时能够符合速度快、占用存储器的容量少、成本低等多方面的要求。"
            }
          ]
        },
        {
          "id": "mis-term026",
          "section": "第三章",
          "number": 26,
          "type": "term",
          "question": "数据结构",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据结构描述的是某些数据项之间的关系。一个数据结构可以由若干个数据项或数据结构组成。"
            }
          ]
        },
        {
          "id": "mis-term027",
          "section": "第三章",
          "number": 27,
          "type": "term",
          "question": "非关系型数据库",
          "answerBlocks": [
            {
              "type": "text",
              "text": "非关系型数据库是指那些非关系型的、分布式的且可不遵循ACID 原则的数据存储系统。"
            }
          ]
        },
        {
          "id": "mis-term028",
          "section": "第三章",
          "number": 28,
          "type": "term",
          "question": "计算机网络",
          "answerBlocks": [
            {
              "type": "text",
              "text": "计算机网络是用通信线路把几个分布在不同地区的具有独立功能的计算机连接起来而形成的网。配有相应的网络软件，以实现计算机资源共享的系统。"
            }
          ]
        },
        {
          "id": "mis-term029",
          "section": "第三章",
          "number": 29,
          "type": "term",
          "question": "图存数据库",
          "answerBlocks": [
            {
              "type": "text",
              "text": "图存数据库主要是指将数据以图的方式存储，并以实体作为顶点，实体之间的关系作为边，适用于关系较强的数据。"
            }
          ]
        },
        {
          "id": "mis-term030",
          "section": "第三章",
          "number": 30,
          "type": "term",
          "question": "文档数据库",
          "answerBlocks": [
            {
              "type": "text",
              "text": "文档数据库是一种用来管理文档的数据库，其信息处理的基本单位是文档，可长、可短、甚至可以无结构，并可以共享相同的数据。"
            }
          ]
        },
        {
          "id": "mis-term031",
          "section": "第三章",
          "number": 31,
          "type": "term",
          "question": "SaaS",
          "answerBlocks": [
            {
              "type": "text",
              "text": "SaaS是一种最常见的云计算服务，服务供应商负责维护和管理硬件设施，并对云服务进行统一部署，能够根据用户需求的变化，以免费或按需租用的方式向用户提供云计算服务。"
            }
          ]
        },
        {
          "id": "mis-term032",
          "section": "第三章",
          "number": 32,
          "type": "term",
          "question": "数据库系统",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据库系统是面向全组织的复杂结构，数据冗余度小且易于扩充，数据与程序独立。它能够实现统一的数据控制功能和集中管理，可以提高数据的利用率和一致性。"
            }
          ]
        },
        {
          "id": "mis-term033",
          "section": "第三章",
          "number": 33,
          "type": "term",
          "question": "线形表",
          "answerBlocks": [
            {
              "type": "text",
              "text": "线形表指数据的结构形式本质上是一维的线性关系，其中每个节点都是同一类型的数据结构。"
            }
          ]
        },
        {
          "id": "mis-term034",
          "section": "第三章",
          "number": 34,
          "type": "term",
          "question": "树",
          "answerBlocks": [
            {
              "type": "text",
              "text": "树指节点之间有分支的、层次关系的结构，类似于自然界中的树。"
            }
          ]
        },
        {
          "id": "mis-term035",
          "section": "第三章",
          "number": 35,
          "type": "term",
          "question": "数据文件",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据文件是为了某一特定目的而形成的同类记录的集合，是一种按某种数据结构把数据记录存放在外存设备上的方式，一般适用于数据记录存储比较简单的场合。"
            }
          ]
        },
        {
          "id": "mis-term036",
          "section": "第三章",
          "number": 36,
          "type": "term",
          "question": "主键",
          "answerBlocks": [
            {
              "type": "text",
              "text": "主键指记录中能唯一标志该记录的数据项。"
            }
          ]
        },
        {
          "id": "mis-term037",
          "section": "第三章",
          "number": 37,
          "type": "term",
          "question": "索引文件",
          "answerBlocks": [
            {
              "type": "text",
              "text": "有时为了便于检索，除文件本身外，需另外建一张指示逻辑记录和物理记录之间对应关系的索引表，这类包括文件数据区和索引表两大部分的文件称为索引文件。"
            }
          ]
        },
        {
          "id": "mis-term038",
          "section": "第三章",
          "number": 38,
          "type": "term",
          "question": "域",
          "answerBlocks": [
            {
              "type": "text",
              "text": "域指的是属性的取值范围。"
            }
          ]
        },
        {
          "id": "mis-term039",
          "section": "第三章",
          "number": 39,
          "type": "term",
          "question": "数据的完整性",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据库的完整性是指数据的正确性、有效性和相容性。"
            }
          ]
        },
        {
          "id": "mis-term040",
          "section": "第三章",
          "number": 40,
          "type": "term",
          "question": "网络拓扑结构",
          "answerBlocks": [
            {
              "type": "text",
              "text": "网络的拓扑结构是指网络的链路和节点在地理上所形成的几何结构。"
            }
          ]
        },
        {
          "id": "mis-term041",
          "section": "第三章",
          "number": 41,
          "type": "term",
          "question": "多媒体网络",
          "answerBlocks": [
            {
              "type": "text",
              "text": "多媒体网络是指能够传送、接收及处理多媒体数据的计算机网络。"
            }
          ]
        },
        {
          "id": "mis-term042",
          "section": "第三章",
          "number": 42,
          "type": "term",
          "question": "无线通信标准",
          "answerBlocks": [
            {
              "type": "text",
              "text": "无线通信标准是关于无线通信设备和 Internet之间接口的软硬件标准，该标准为众多企业开发相关的无线通信技术、设备和软件提供技术规范。目前著名的无线通信标准是由诺基亚和摩托罗拉等公司发起成立的“WAP论坛”所制定的 WAP(wirelessapplication protocol)。"
            }
          ]
        },
        {
          "id": "mis-term043",
          "section": "第三章",
          "number": 43,
          "type": "term",
          "question": "Intranet",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Intranet是一种利用 Internet技术连接企业内各局域网的企业内部网，是企业信息基础设施的重要组成部分，被形象地称为企业内部的 Internet。Intranet 提供 Internet所具有的功能与工具，具有良好的系统集成能力，能解决企业各层次信息系统发展不协调而难以统一所造成的问题。"
            }
          ]
        },
        {
          "id": "mis-term044",
          "section": "第三章",
          "number": 44,
          "type": "term",
          "question": "Extranet",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Extranet即企业之间的互联网，也称企业外部网，是若干相互有合作关系的企业在某种约定的基础上，通过租用公共信息网络设施(少数企业使用专用网)和服务，为相互传输供需、组配等合作交流信息而建立起来的计算机通信网络。"
            }
          ]
        },
        {
          "id": "mis-term045",
          "section": "第三章",
          "number": 45,
          "type": "term",
          "question": "社区云",
          "answerBlocks": [
            {
              "type": "text",
              "text": "社区云是专为一些相对独立、相互关联的机构提供的云服务，如供应链上的关联企业。这些企业从其自身的业务流程来看是相互独立的，有着各自的管理机构和运行机制，然而由于它们彼此之间存在的供应链关系，使得供应链上下游企业的生产计划之间还存在一定的联系，需要进行信息的交互与资源协调。"
            }
          ]
        },
        {
          "id": "mis-term046",
          "section": "第三章",
          "number": 46,
          "type": "term",
          "question": "云计算",
          "answerBlocks": [
            {
              "type": "text",
              "text": "云计算是一个提供便捷的通过互联网访问一个可定制的IT资源共享池能力的按使用量付费模式(IT资源包括网络、服务器、存储、应用、服务)，这些资源能够快速部署，并只需要很少的管理工作或很少的与服务供应商的交互。"
            }
          ]
        },
        {
          "id": "mis-term047",
          "section": "第三章",
          "number": 47,
          "type": "term",
          "question": "IaaS",
          "answerBlocks": [
            {
              "type": "text",
              "text": "IaaS通过使用虚拟化技术、自动化技术和服务器模板技术，将CPU、内存、存储、操作系统及相关软件以远程计算服务的方式提供给用户。IaaS将上述资源虚拟化为资源池，能够为网络环境下的用户提供所需的计算资源、存储资源以及网络资源等。"
            }
          ]
        },
        {
          "id": "mis-term048",
          "section": "第四章",
          "number": 48,
          "type": "term",
          "question": "诺兰阶段模型",
          "answerBlocks": [
            {
              "type": "text",
              "text": "计算机应用到一个组织的管理中，一般要经历从初级到不断成熟的成长过程。诺兰(Nolan)1973年总结了这一规律，并于1980年进一步进行了完善，形成了所谓的诺兰阶段模型。"
            }
          ]
        },
        {
          "id": "mis-term049",
          "section": "第四章",
          "number": 49,
          "type": "term",
          "question": "MIS 战略规划",
          "answerBlocks": [
            {
              "type": "text",
              "text": "MIS 战略规划是一个组织的战略规划的重要组成部分，是关于 MIS 长远发展的规划。"
            }
          ]
        },
        {
          "id": "mis-term050",
          "section": "第四章",
          "number": 50,
          "type": "term",
          "question": "原型法",
          "answerBlocks": [
            {
              "type": "text",
              "text": "原型法是计算机软件技术发展到一定阶段的产物。它本着系统开发人员对用户需求的理解，先快速实现一个原型系统，然后通过反复修改来实现管理信息系统。"
            }
          ]
        },
        {
          "id": "mis-term051",
          "section": "第四章",
          "number": 51,
          "type": "term",
          "question": "U/C矩阵",
          "answerBlocks": [
            {
              "type": "text",
              "text": "U/C矩阵是用来进行子系统划分的一种方法，它利用过程/数据矩阵(也称U/C矩阵)来表达过程和数据类之间的关系，矩阵中的行表示数据类，列表示过程，并以字母 U(use)和C(create)来表示过程对数据类的使用和产生。"
            }
          ]
        },
        {
          "id": "mis-term052",
          "section": "第四章",
          "number": 52,
          "type": "term",
          "question": "BSP 方法",
          "answerBlocks": [
            {
              "type": "text",
              "text": "BSP 方法即企业系统规划法，是一种能够帮助规划人员根据企业目标制定出企业(MIS)战略规划的结构化方法。通过这种方法可以确定出未来信息系统的总体结构，明确系统的子系统组成和开发子系统的先后顺序；还可以对数据进行统一规划、管理和控制，明确各子系统之间的数据交换关系，保证信息的一致性。"
            }
          ]
        },
        {
          "id": "mis-term053",
          "section": "第四章",
          "number": 53,
          "type": "term",
          "question": "业务过程",
          "answerBlocks": [
            {
              "type": "text",
              "text": "业务过程指的是企业管理中必要的逻辑上相关的、为了完成某种管理功能的一组活动。"
            }
          ]
        },
        {
          "id": "mis-term054",
          "section": "第四章",
          "number": 54,
          "type": "term",
          "question": "“自下而上”的开发策略",
          "answerBlocks": [
            {
              "type": "text",
              "text": "“自下而上”的开发策略是从现行系统的业务状况出发，先实现一个个具体的功能，逐步地由低级到高级建立 MIS 的一种策略形式。"
            }
          ]
        },
        {
          "id": "mis-term055",
          "section": "第四章",
          "number": 55,
          "type": "term",
          "question": "“自上而下”的开发策略",
          "answerBlocks": [
            {
              "type": "text",
              "text": "“自上而下”的开发策略是强调从整体上协调和规划，由全面到局部、由长远到近期，从探索合理的信息流出发来设计信息系统的一种策略形式。"
            }
          ]
        },
        {
          "id": "mis-term056",
          "section": "第四章",
          "number": 56,
          "type": "term",
          "question": "结构化系统开发方法",
          "answerBlocks": [
            {
              "type": "text",
              "text": "结构化系统开发方法是在生命周期(life cycle)法基础上发展起来的管理信息系统开发方法。与生命周期法相比，结构化系统开发方法更强调开发人员与用户的紧密结合，而且在开发策略上强调“从上到下”，注重开发过程的整体性和全局性。"
            }
          ]
        },
        {
          "id": "mis-term057",
          "section": "第四章",
          "number": 57,
          "type": "term",
          "question": "面向对象方法",
          "answerBlocks": [
            {
              "type": "text",
              "text": "面向对象方法产生于20世纪60年代，它以类、类的继承、聚集等概念描述客观事物及其联系，为管理信息系统的开发提供了全新的思路。"
            }
          ]
        },
        {
          "id": "mis-term058",
          "section": "第五章",
          "number": 58,
          "type": "term",
          "question": "外部实体",
          "answerBlocks": [
            {
              "type": "text",
              "text": "外部实体指本系统之外的人或单位，它们和本系统有信息传递关系。"
            }
          ]
        },
        {
          "id": "mis-term059",
          "section": "第五章",
          "number": 59,
          "type": "term",
          "question": "判断表",
          "answerBlocks": [
            {
              "type": "text",
              "text": "判断表是用表格表示处理逻辑的一种工具，它由四部分组成：左上角说明条件，右上角是各种条件的组合，右下角是各种条件组合下的行动，左下角是行动的说明。"
            }
          ]
        },
        {
          "id": "mis-term060",
          "section": "第五章",
          "number": 60,
          "type": "term",
          "question": "管理业务流程图",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理业务流程图是一种表明系统内各单位、人员之间业务关系、作业顺序和管理信息流动的流程图。"
            }
          ]
        },
        {
          "id": "mis-term061",
          "section": "第五章",
          "number": 61,
          "type": "term",
          "question": "数据流程图",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据流程图是一种能全面地描述信息系统逻辑模型的主要工具，它可以用少数几种符号综合地反映出信息在系统中的流动、处理和存储情况。"
            }
          ]
        },
        {
          "id": "mis-term062",
          "section": "第五章",
          "number": 62,
          "type": "term",
          "question": "表格分配图",
          "answerBlocks": [
            {
              "type": "text",
              "text": "表格分配图是一种用来描述管理部门将业务单据(或报告等)复印多份并分发到多个部门的过程的图表。"
            }
          ]
        },
        {
          "id": "mis-term063",
          "section": "第五章",
          "number": 63,
          "type": "term",
          "question": "可行性分析",
          "answerBlocks": [
            {
              "type": "text",
              "text": "可行性分析是在调查基础上对项目开发从经济、技术和管理等方面进行分析，最后确定开发是否必要和可行。"
            }
          ]
        },
        {
          "id": "mis-term064",
          "section": "第五章",
          "number": 64,
          "type": "term",
          "question": "业务流程",
          "answerBlocks": [
            {
              "type": "text",
              "text": "业务流程是指为完成企业目标或任务而进行的一系列跨越时空的逻辑相关的业务活动。"
            }
          ]
        },
        {
          "id": "mis-term065",
          "section": "第五章",
          "number": 65,
          "type": "term",
          "question": "业务流程重组",
          "answerBlocks": [
            {
              "type": "text",
              "text": "业务流程重组就是运用信息技术对企业业务流程作根本性的再思考和彻底的重新设计，目的是提高生产率和效益。"
            }
          ]
        },
        {
          "id": "mis-term066",
          "section": "第五章",
          "number": 66,
          "type": "term",
          "question": "功能",
          "answerBlocks": [
            {
              "type": "text",
              "text": "功能就是做某项工作的能力。"
            }
          ]
        },
        {
          "id": "mis-term067",
          "section": "第五章",
          "number": 67,
          "type": "term",
          "question": "数据字典",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据字典是关于数据的数据库，它对数据流程图上各个元素作出了详细的定义和说明。"
            }
          ]
        },
        {
          "id": "mis-term068",
          "section": "第五章",
          "number": 68,
          "type": "term",
          "question": "判断树",
          "answerBlocks": [
            {
              "type": "text",
              "text": "判断树是用树形分叉图表示处理逻辑的一种工具。它的左部各分叉代表条件，最右边一列则表示应采取的决策行为。"
            }
          ]
        },
        {
          "id": "mis-term069",
          "section": "第五章",
          "number": 69,
          "type": "term",
          "question": "系统环境",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统环境指不包括在本系统之中，但又对本系统产生影响较大的因素的集合。"
            }
          ]
        },
        {
          "id": "mis-term070",
          "section": "第六章",
          "number": 70,
          "type": "term",
          "question": "模式定义",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据库设计中用数据库描述语言DDL定义数据库的过程被称为模式定义，例如用FOXBASE中的CREATE命令定义数据库结构。"
            }
          ]
        },
        {
          "id": "mis-term071",
          "section": "第六章",
          "number": 71,
          "type": "term",
          "question": "功能结构图",
          "answerBlocks": [
            {
              "type": "text",
              "text": "功能结构图是按系统功能的从属关系构成的图表，它从功能的角度描述了系统的结构。该图最上层是系统的目标，越下层则功能越具体。"
            }
          ]
        },
        {
          "id": "mis-term072",
          "section": "第六章",
          "number": 72,
          "type": "term",
          "question": "主文件",
          "answerBlocks": [
            {
              "type": "text",
              "text": "主文件是系统中最重要的共享文件，主要存放具有固定值属性的数据，它需要长期保存并不断更新。"
            }
          ]
        },
        {
          "id": "mis-term073",
          "section": "第六章",
          "number": 73,
          "type": "term",
          "question": "对照校验",
          "answerBlocks": [
            {
              "type": "text",
              "text": "对照校验是将输入的数据与计算内已有的一个文件核对，以检查某些数据项是否正确。"
            }
          ]
        },
        {
          "id": "mis-term074",
          "section": "第六章",
          "number": 74,
          "type": "term",
          "question": "处理文件",
          "answerBlocks": [
            {
              "type": "text",
              "text": "处理文件，又称事务文件，用于批处理更新，其内容包含下一次更新文件所需要的全部记录。"
            }
          ]
        },
        {
          "id": "mis-term075",
          "section": "第六章",
          "number": 75,
          "type": "term",
          "question": "数据关系图",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据关系图也称输入—处理—输出图(IPO图)，反映数据之间的关系：数据由哪里输入，经过什么处理，得到哪些输出数据。"
            }
          ]
        },
        {
          "id": "mis-term076",
          "section": "第六章",
          "number": 76,
          "type": "term",
          "question": "控制总数校验",
          "answerBlocks": [
            {
              "type": "text",
              "text": "控制总数校验指先由人工对输入数据进行累计，然后将这个数与由计算机累计的值进行比较。"
            }
          ]
        },
        {
          "id": "mis-term077",
          "section": "第六章",
          "number": 77,
          "type": "term",
          "question": "区间码",
          "answerBlocks": [
            {
              "type": "text",
              "text": "区间码是指把数据项分成若干区间，然后用每一区间代表一个组。这种码中数据的值和位置都代表一定的意义。"
            }
          ]
        },
        {
          "id": "mis-term078",
          "section": "第六章",
          "number": 78,
          "type": "term",
          "question": "周转文件",
          "answerBlocks": [
            {
              "type": "text",
              "text": "周转文件是用于存放固定个体变动属性数据的一种数据文件。例如工资处理中的水电费扣款，其数据记录个体基本不变，而属性值是变化的，因此可以先打印出一部分数据，再由人工填入一部分数据来完成。它的数据收集是一个周转的过程。"
            }
          ]
        },
        {
          "id": "mis-term079",
          "section": "第六章",
          "number": 79,
          "type": "term",
          "question": "系统的响应时间",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统的响应时间指从作业请求开始，经过系统处理，到获得应答结果的时间间隔。"
            }
          ]
        },
        {
          "id": "mis-term080",
          "section": "第六章",
          "number": 80,
          "type": "term",
          "question": "界限校验",
          "answerBlocks": [
            {
              "type": "text",
              "text": "界限校验指检查输入数据的内容是否位于规定范围之内。"
            }
          ]
        },
        {
          "id": "mis-term081",
          "section": "第六章",
          "number": 81,
          "type": "term",
          "question": "重复校验",
          "answerBlocks": [
            {
              "type": "text",
              "text": "重复校验是指将同一数据先后输入两次，然后由计算机程序自动给予对比校验。"
            }
          ]
        },
        {
          "id": "mis-term082",
          "section": "第六章",
          "number": 82,
          "type": "term",
          "question": "多面码",
          "answerBlocks": [
            {
              "type": "text",
              "text": "多面码的特点是在码的各个部位上反映了事物多方面的特性。"
            }
          ]
        },
        {
          "id": "mis-term083",
          "section": "第六章",
          "number": 83,
          "type": "term",
          "question": "系统的吞吐量",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统的吞吐量指的是计算机系统每秒钟执行的作业数。"
            }
          ]
        },
        {
          "id": "mis-term084",
          "section": "第六章",
          "number": 84,
          "type": "term",
          "question": "模块化",
          "answerBlocks": [
            {
              "type": "text",
              "text": "模块化指在系统设计中将信息系统设计成由若干个规模较小的、功能较简单的、易于建立和修改的模块组成的方法。"
            }
          ]
        },
        {
          "id": "mis-term085",
          "section": "第六章",
          "number": 85,
          "type": "term",
          "question": "处理流程图",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在处理流程图中，人们将信息系统流程图中的部分处理逻辑进一步展开和具体化。处理流程图不仅列出了处理功能的名称，而且使用各种符号规定了处理过程的各个步骤。"
            }
          ]
        },
        {
          "id": "mis-term086",
          "section": "第六章",
          "number": 86,
          "type": "term",
          "question": "代码",
          "answerBlocks": [
            {
              "type": "text",
              "text": "代码是代表事物名称、属性、状态等的符号。"
            }
          ]
        },
        {
          "id": "mis-term087",
          "section": "第六章",
          "number": 87,
          "type": "term",
          "question": "文件设计",
          "answerBlocks": [
            {
              "type": "text",
              "text": "文件设计就是根据文件的使用要求、处理方式、存储的数据量、数据的活动性和设备条件等合理地确定文件类别，选择文件介质，决定文件的组织方式和存取方式。"
            }
          ]
        },
        {
          "id": "mis-term088",
          "section": "第六章",
          "number": 88,
          "type": "term",
          "question": "系统的可靠性",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统的可靠性指的是系统可以连续工作的时间。"
            }
          ]
        },
        {
          "id": "mis-term089",
          "section": "第六章",
          "number": 89,
          "type": "term",
          "question": "数据模型",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据模型是对客观事务以及其联系的数据化描述。"
            }
          ]
        },
        {
          "id": "mis-term090",
          "section": "第六章",
          "number": 90,
          "type": "term",
          "question": "第三范式",
          "answerBlocks": [
            {
              "type": "text",
              "text": "第三范式指关系不仅满足第二范式，而且它的任何一个非主属性都不传递依赖于任何主关键字。"
            }
          ]
        },
        {
          "id": "mis-term091",
          "section": "第七章",
          "number": 91,
          "type": "term",
          "question": "顺序结构",
          "answerBlocks": [
            {
              "type": "text",
              "text": "顺序结构是一种线性、有序的程序结构，它依次执行各语句或模块。"
            }
          ]
        },
        {
          "id": "mis-term092",
          "section": "第七章",
          "number": 92,
          "type": "term",
          "question": "循环结构",
          "answerBlocks": [
            {
              "type": "text",
              "text": "循环结构是重复执行一个或几个模块，直到满足某一条件才终止的程序结构。"
            }
          ]
        },
        {
          "id": "mis-term093",
          "section": "第七章",
          "number": 93,
          "type": "term",
          "question": "选择结构",
          "answerBlocks": [
            {
              "type": "text",
              "text": "选择结构是根据条件成立与否来选择程序执行通路的一种程序结构。"
            }
          ]
        },
        {
          "id": "mis-term094",
          "section": "第七章",
          "number": 94,
          "type": "term",
          "question": "套装软件",
          "answerBlocks": [
            {
              "type": "text",
              "text": "套装软件是将流行的若干软件集成起来的一套软件，如美国微软公司的Office就是将文字处理软件(Word)、电子表格软件(Excel)和绘图软件(Power Point)融合在一起的套装软件。"
            }
          ]
        },
        {
          "id": "mis-term095",
          "section": "第七章",
          "number": 95,
          "type": "term",
          "question": "集成开发环境",
          "answerBlocks": [
            {
              "type": "text",
              "text": "集成开发环境是集成了代码编写与分析、编译、调试等功能，用于辅助开发程序的应用软件，一般由代码编辑器、编译器、调试器和图形用户界面工具等组成。"
            }
          ]
        },
        {
          "id": "mis-term096",
          "section": "第八章",
          "number": 96,
          "type": "term",
          "question": "对象",
          "answerBlocks": [
            {
              "type": "text",
              "text": "对象是指由一组数据和施加于这些数据上的一组操作封装而成的基本实体。"
            }
          ]
        },
        {
          "id": "mis-term097",
          "section": "第八章",
          "number": 97,
          "type": "term",
          "question": "类",
          "answerBlocks": [
            {
              "type": "text",
              "text": "类是指由内部状态和外部行为相似的对象构成的集合。"
            }
          ]
        },
        {
          "id": "mis-term098",
          "section": "第八章",
          "number": 98,
          "type": "term",
          "question": "消息",
          "answerBlocks": [
            {
              "type": "text",
              "text": "消息是指对象之间的通信载体，用来请求对象执行某个处理或回答某些信息的要求。"
            }
          ]
        },
        {
          "id": "mis-term099",
          "section": "第八章",
          "number": 99,
          "type": "term",
          "question": "面向对象",
          "answerBlocks": [
            {
              "type": "text",
              "text": "面向对象=数据抽象+数据抽象类型+继承机制，既是一种认识客观世界的认知方法学，又是一种解决问题的思维方式。"
            }
          ]
        },
        {
          "id": "mis-term100",
          "section": "第八章",
          "number": 100,
          "type": "term",
          "question": "统一建模语言(UML)",
          "answerBlocks": [
            {
              "type": "text",
              "text": "统一建模语言(UML)是一种可视化的建模语言，其采用标准的表示方法支持面向对象的系统开发过程。"
            }
          ]
        },
        {
          "id": "mis-term101",
          "section": "第九章",
          "number": 101,
          "type": "term",
          "question": "超文本",
          "answerBlocks": [
            {
              "type": "text",
              "text": "超文本是由若干互连的文本块组成的文本。超文本技术是一种比文本更高层次的信息管理技术。"
            }
          ]
        },
        {
          "id": "mis-term102",
          "section": "第九章",
          "number": 102,
          "type": "term",
          "question": "域名",
          "answerBlocks": [
            {
              "type": "text",
              "text": "由于IP地址的数字地址很难记忆，通常使用一个文字IP地址来表示，把它叫作域名,例如:www.hit.edu.cn,其中 cn 代表中国, edu 表示教育机构, hit 指哈尔滨工业大学。"
            }
          ]
        },
        {
          "id": "mis-term103",
          "section": "第九章",
          "number": 103,
          "type": "term",
          "question": "www浏览器",
          "answerBlocks": [
            {
              "type": "text",
              "text": "www浏览器是用来浏览 Internet 上的 www页面的软件。它负责接收用户的请求(输入)，并利用 http协议将它传送给 www服务器。当服务器将用户所要的页面送回浏览器后，浏览器再将它解释后显示给用户。"
            }
          ]
        },
        {
          "id": "mis-term104",
          "section": "第九章",
          "number": 104,
          "type": "term",
          "question": "IP 地址",
          "answerBlocks": [
            {
              "type": "text",
              "text": "由授权机构分配给接入 Internet 的计算机的号码叫 IP 地址。IP 地址分前后两部分，前面的部分叫网络号，后面的部分叫主机号。例如，某计算机的 IP 地址为189.117.143.112。"
            }
          ]
        },
        {
          "id": "mis-term105",
          "section": "第九章",
          "number": 105,
          "type": "term",
          "question": "搜索引擎",
          "answerBlocks": [
            {
              "type": "text",
              "text": "搜索引擎是 Internet 上的一种 www 服务器。它能在 Internet 中主动搜索其他www服务器中的信息并对其索引，将索引内容存储在大型数据库中，供用户查询。使用搜索引擎时，用户输入关键字后，搜索引擎能返回包含该关键字信息的 URL，并提供通向该站点的链接，使用户获得所需要的信息。"
            }
          ]
        },
        {
          "id": "mis-term106",
          "section": "第九章",
          "number": 106,
          "type": "term",
          "question": "MVC",
          "answerBlocks": [
            {
              "type": "text",
              "text": "MVC是模型(model)——视图(view)——控制器(controller)的缩写,是一种软件设计规范。它用一种业务逻辑、数据与界面显示分离的方法来组织代码，将众多的业务逻辑聚集到一个部件里面，从而使用户在需要改进和个性化定制界面及用户交互的同时，不需要重新编写业务逻辑，达到了减少编码时间的目的。M用来表示业务规则，V是指用户看到并与之交互的界面，C用来接受用户的输入并调用模型和视图去满足用户的需求。"
            }
          ]
        },
        {
          "id": "mis-term107",
          "section": "第九章",
          "number": 107,
          "type": "term",
          "question": "Web App",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Web App指采用HTML5语言写出的 App，本质上是为移动浏览器设计的基于Web的应用。它们是用普通 Web开发语言开发的，可以在各种智能手机浏览器上运行，不需要下载安装。"
            }
          ]
        },
        {
          "id": "mis-term108",
          "section": "第九章",
          "number": 108,
          "type": "term",
          "question": "JDBC",
          "answerBlocks": [
            {
              "type": "text",
              "text": "JDBC(Java data base connectivity, Java 数据库连接)是一种用于执行SQL语句的 Java API，可以为多种关系数据库提供统一访问。它由一组用 Java 语言编写的类和接口组成，能使应用程序访问支持SQL查询语言的数据库管理系统，实现与各种数据库的通信。"
            }
          ]
        },
        {
          "id": "mis-term109",
          "section": "第十章",
          "number": 109,
          "type": "term",
          "question": "项目管理",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目管理是指为了满足利益关系者的预期需要，在项目活动中使用知识、技巧、工具和技术的过程。"
            }
          ]
        },
        {
          "id": "mis-term110",
          "section": "第十章",
          "number": 110,
          "type": "term",
          "question": "询价",
          "answerBlocks": [
            {
              "type": "text",
              "text": "询价是指让可能参加投标的承担单位或供应商提出满足项目要求的报价和建议。"
            }
          ]
        },
        {
          "id": "mis-term111",
          "section": "第十章",
          "number": 111,
          "type": "term",
          "question": "项目跟踪",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目跟踪是指项目各级管理人员根据项目的规划和目标，在项目实施的整个过程中对项目的进度、质量、成本、风险以及影响项目的内部外因素进行及时的、连续的、系统的记录和报告的系列活动过程。项目跟踪提高了项目的透明度并降低了风险。"
            }
          ]
        },
        {
          "id": "mis-term112",
          "section": "第十章",
          "number": 112,
          "type": "term",
          "question": "项目质量保证",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目质量保证就是由项目外部的角色以独立的眼光对项目进行观察，目的在于按照计划对项目的质量加以独立的监督。"
            }
          ]
        },
        {
          "id": "mis-term113",
          "section": "第十章",
          "number": 113,
          "type": "term",
          "question": "范围核实",
          "answerBlocks": [
            {
              "type": "text",
              "text": "范围核实是指项目结束或项目阶段结束时，项目团队将其成果交付给使用者之前，项目接收方会同项目团队、项目监理等有关方面对项目的工作成果进行审查，查核项目规定范围内的工作或活动是否已经完成，应交付的成果是否令人满意。若检查合格，项目成果将由项目接收方及时接收，实现投资转入生产或使用，同时项目团队也会总结经验教训，为后续项目做准备。"
            }
          ]
        },
        {
          "id": "mis-short001",
          "section": "第一章",
          "number": 1,
          "type": "short",
          "question": "信息系统经历了哪几个发展阶段?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息系统经历了电子数据处理系统阶段、信息报告系统阶段(早期的 MIS)和决策支持系统阶段。"
            }
          ]
        },
        {
          "id": "mis-short002",
          "section": "第一章",
          "number": 2,
          "type": "short",
          "question": "请简要回答“信息资源谁先得谁主动和领先”说法的依据。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "因为谁先得到信息就能先利用信息先采取行动，谁就具有主动权；谁先得到丰富和准确的信息，谁就能从更高的层面思考和统筹全局，在竞争中处于有利地位。反之，后来者的信息效用将大打折扣，难以获得主动权和主导权，在竞争中总是处于不利地位。"
            }
          ]
        },
        {
          "id": "mis-short003",
          "section": "第一章",
          "number": 3,
          "type": "short",
          "question": "什么是数据?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据是记录下来的可以被鉴别的符号。"
            }
          ]
        },
        {
          "id": "mis-short004",
          "section": "第一章",
          "number": 4,
          "type": "short",
          "question": "什么是知识管理?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "关于知识管理的定义很多。下面列出三个供参考。"
            },
            {
              "type": "text",
              "text": "(1)认为知识管理乃是以信息为基础的活动，通过组织性学习创造知识；"
            },
            {
              "type": "text",
              "text": "(2)知识管理是系统地处理，寻求理解和使用知识以创造价值；"
            },
            {
              "type": "text",
              "text": "(3)知识管理是将所有的专业知识，包括文档中的和人脑中的掌握起来，用到能够产生最大效益的地方去。"
            }
          ]
        },
        {
          "id": "mis-short005",
          "section": "第一章",
          "number": 5,
          "type": "short",
          "question": "什么是管理控制信息?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理控制信息又称战术级或策略级的信息，是使管理人员能掌握资源利用情况，并将实际结果与计划相比较，从而了解是否达到预定目标，并指导其采取必要措施来更好地利用资源的信息。"
            }
          ]
        },
        {
          "id": "mis-short006",
          "section": "第一章",
          "number": 6,
          "type": "short",
          "question": "传统企业对信息系统的需求催生了信息系统服务业，请简单解释信息系统企业的产品和服务内容。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息系统企业向社会各界提供信息系统的商品软件、系统硬件等产品，提供信息系统的规划、分析、设计，以及实施和维护等服务，也提供有关信息系统的咨询、培训等服务，有些企业还提供信息系统的运行和管理等服务。"
            }
          ]
        },
        {
          "id": "mis-short007",
          "section": "第一章",
          "number": 7,
          "type": "short",
          "question": "试回答信息系统和管理系统的关系。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理系统是信息系统的环境，它们相互影响，相互交流。信息系统的输入来自环境，输出则影响环境。"
            }
          ]
        },
        {
          "id": "mis-short008",
          "section": "第一章",
          "number": 8,
          "type": "short",
          "question": "信息与数据的区别是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息的概念不同于数据。数据(data，又称资料)是记录客观事物的、可鉴别的符号。这些符号不仅包括数字，还包括字符、文字、图形、图像、语音等。数据经过处理仍然是数据。处理数据是为了便于更好地解释。只有经过解释，数据才有意义，才成为信息。可以说信息是经过加工以后，对客观世界产生影响的数据。"
            }
          ]
        },
        {
          "id": "mis-short009",
          "section": "第一章",
          "number": 9,
          "type": "short",
          "question": "电子数据处理系统、管理信息系统、决策支持系统和智能决策支持系统的关系是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "电子数据处理系统、管理信息系统、决策支持系统和智能决策支持系统各自代表了信息系统发展过程中的某一阶段，但至今它们仍各自不断地发展着，而且是相互交叉的关系。电子数据处理系统是面向业务的信息系统，管理信息系统是面向管理的信息系统，决策支持系统和智能决策支持系统则是面向决策的信息系统。决策支持系统在组织中可能是一个独立的系统，也可能作为管理信息系统的一个高层子系统而存在。"
            }
          ]
        },
        {
          "id": "mis-short010",
          "section": "第一章",
          "number": 10,
          "type": "short",
          "question": "什么是终端用户?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "终端用户指的是任何一个从信息系统接受并利用信息的人。"
            }
          ]
        },
        {
          "id": "mis-short011",
          "section": "第一章",
          "number": 11,
          "type": "short",
          "question": "什么是信息?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息是关于客观事实的可通信的知识。"
            }
          ]
        },
        {
          "id": "mis-short012",
          "section": "第一章",
          "number": 12,
          "type": "short",
          "question": "目前信息系统可分为哪两大类?每类包括哪些部分?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "目前信息系统可分为作业信息系统和管理信息系统两大类。其中作业系统包括业务处理系统、过程控制系统和办公自动化系统。管理信息系统则包括了信息报告系统、决策支持系统和执行信息系统等。"
            }
          ]
        },
        {
          "id": "mis-short013",
          "section": "第一章",
          "number": 13,
          "type": "short",
          "question": "试举例说明企业战略信息用于哪些决策?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "企业战略信息往往用于确定新产品投产、停产、新厂址选择、开拓新市场等。"
            }
          ]
        },
        {
          "id": "mis-short014",
          "section": "第一章",
          "number": 14,
          "type": "short",
          "question": "为什么说信息是有价值的?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息是经过加工并对生产经营活动产生影响的数据，是由劳动创造的，是一种资源，所以说信息是有价值的。"
            }
          ]
        },
        {
          "id": "mis-short015",
          "section": "第一章",
          "number": 15,
          "type": "short",
          "question": "如何理解“人是信息的重要载体和信息意义的解释者”?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "说人是信息的重要载体是因为人有脑子，存储了大量信息。数据，经过处理仍然是数据，只有经过解释以后，它才有意义，才成为信息。同一数据，每个人的解释可能不同。这里的关键在于对数据的解释是否正确，因为不同的解释者往往具有不同的背景和目的。而解释数据的正是人。"
            }
          ]
        },
        {
          "id": "mis-short016",
          "section": "第一章",
          "number": 16,
          "type": "short",
          "question": "为什么说管理信息系统并不能解决管理中的所有问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理是一种复杂的活动，它既涉及客观环境，又涉及人的主观因素。由于生产和社会环境的复杂性，也由于事物间复杂的相互联系和事物的多变性等等原因，人们在解决管理问题时不可能掌握所有的数据，更不可能把所有可能的、待选的解决方案都考虑进去，而MIS解决问题时运行的程序是由人来编写的。MIS是一个人机结合的系统，人不能解决的问题，怎么能依靠计算机来解决呢。因此，仅仅靠 MIS是无法解决管理中的所有问题的。特别是在高层决策和宏观决策中，很大程度上要依靠人的直觉和判断能力、随机应变能力和创造性的发挥。可以说，管理不仅是一门科学，更是一种艺术。人们在实施管理时，不仅要运用科学的方法，还必须运用一套技术和处理方式，这些都是 MIS所力所不能及的。"
            }
          ]
        },
        {
          "id": "mis-short017",
          "section": "第一章",
          "number": 17,
          "type": "short",
          "question": "我们已经看到，企业对信息系统的要求越来越高，也越来越依赖。请从环境变化与企业适应环境的角度简述其原因。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "随着环境的变化，企业的涉及面越来越广，经营活动越来越复杂，因此对信息系统提出了越来越高的要求。同时，企业广泛的涉及面和复杂的经营活动使人工管理越来越不能适应。企业为在变化的环境中求生存与发展，就必然会加深对信息系统的依赖。"
            }
          ]
        },
        {
          "id": "mis-short018",
          "section": "第一章",
          "number": 18,
          "type": "short",
          "question": "信息系统包括哪两个方面?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息系统包括信息处理系统和信息传输系统两个方面。信息处理系统对数据进行处理，使它获得新的结构与形态或者产生新的数据。信息传输系统不改变信息本身的内容，作用是把信息从一处传到另一处。"
            }
          ]
        },
        {
          "id": "mis-short019",
          "section": "第一章",
          "number": 19,
          "type": "short",
          "question": "请就学习型企业较难实现和初步实现后能大跨越的特点做简要分析说明。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "学习型企业被认为是颇难实现的企业模式，主要是因为其不仅仅涉及技术问题，还涉及企业文化和员工基本素质水平等问题。如果没有最起码的企业文化背景和员工素质，那么再好的知识系统也无济于事。但一旦建立起初步的学习型架构，并进入良性循环，企业员工的素质就能得到很大的提高，企业文化也会有一个新的飞跃，从而更有利于学习型企业的完善和成熟，实现相互促进。"
            }
          ]
        },
        {
          "id": "mis-short020",
          "section": "第一章",
          "number": 20,
          "type": "short",
          "question": "制造型生产企业如何适应客户的多品种小批量需求发展趋势?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "对于制造型生产企业，应该从柔性制造的新生产方式来思考适应客户的多品种小批量需求发展趋势。柔性制造要以先进的信息技术为手段，建立可以通过参数等灵活调节的产品设计系统和生产过程系统。其中还包括对生产设备的改造，形成可重组的适应性很强的生产制造系统。"
            }
          ]
        },
        {
          "id": "mis-short021",
          "section": "第二章",
          "number": 21,
          "type": "short",
          "question": "什么时候管理信息系统的概念结构和物理结构不相同?为什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "根据管理信息系统的概念结构和物理结构的定义，当所有应用项目都由专供一个职能部门使用的、完全独立的一组程序组成时，管理信息系统的概念结构和物理结构是一致的，否则，管理信息系统的概念结构和物理结构就不相同。"
            }
          ]
        },
        {
          "id": "mis-short022",
          "section": "第二章",
          "number": 22,
          "type": "short",
          "question": "“计算机出现之前企业中没有信息系统”这一说法对不对?为什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "“计算机出现之前企业中没有信息系统”这一说法不对。这是因为，任何组织，无论有没有计算机都有数据的收集、加工、保存和使用等过程，与管理信息系统不同的是，没有计算机以前，上述过程是由手工定期或不定期地完成的，因此，即便没有计算机，企业中也存在信息系统。"
            }
          ]
        },
        {
          "id": "mis-short023",
          "section": "第二章",
          "number": 23,
          "type": "short",
          "question": "请简要说明管理信息系统的主要功能。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理信息系统除了具备信息系统的基本功能外，还具备预测、计划、控制和辅助决策等特有功能。具体是：(1)数据处理功能。包括数据收集和输入、数据传输、数据存储、数据加工和输出。(2)预测功能。运用现代数学方法、统计方法和模拟方法，根据过去的数据预测未来的情况。(3)计划功能。根据企业提供的约束条件，合理地安排各职能部门的计划，按照不同的管理层，提供相应的计划报告。(4)控制功能。根据各职能部门提供的数据，对计划的执行情况进行监测、检查、比较执行与计划的差异，对差异情况分析其原因，辅助管理人员及时以各种方法加以控制。(5)辅助决策功能。采用各种数学模型和所存储的大量数据，及时推导出有关问题的最优解或满意解，辅助各级管理人员进行决策，以期合理地利用人财物和信息资源取得较大的经济效益。"
            }
          ]
        },
        {
          "id": "mis-short024",
          "section": "第二章",
          "number": 24,
          "type": "short",
          "question": "请说明管理信息系统的金字塔式的结构的含义。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "根据管理信息系统处理的内容和管理决策的层次，我们可以把管理信息系统看成一个金字塔式的结构，其含义描述如下：首先，组织的管理是分层次的，一般可分为战略计划层(高层)、管理控制层(中层)和执行控制层(基层)。相应的管理信息系统为它们提供的信息处理与决策支持也分为三层。其次，组织的管理在分层的同时，又按管理职能分条，相应的管理信息系统也就可以分为市场销售子系统、生产子系统、财务子系统、人事管理子系统等。第三，下层的系统处理量大，上层的处理最小，下层系统为上层提供数据，形象地说，下层较“宽”、上层越来越“窄”。综合上述三点就组成了纵横交织的金字塔式的结构。"
            }
          ]
        },
        {
          "id": "mis-short025",
          "section": "第二章",
          "number": 25,
          "type": "short",
          "question": "请说明管理层次与幅度的含义。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理层次通俗一点讲，就是指管理组织划分为多少个等级。管理者的能力是有限度的，当下属人数太多时，划分层次就成为必须；管理幅度也称为管理宽度，是指一名上级管理人员直接管理下级人数的多少。"
            }
          ]
        },
        {
          "id": "mis-short026",
          "section": "第二章",
          "number": 26,
          "type": "short",
          "question": "建立一个管理信息系统必须满足哪几个方面的要求?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "建立一个管理信息系统，必须从解决实际存在的管理问题出发；管理信息系统所提供的信息必须是准确的和高质量的，错误的信息势必导致决策的失误；信息必须及时；信息量要适中，不可过多。"
            }
          ]
        },
        {
          "id": "mis-short027",
          "section": "第二章",
          "number": 27,
          "type": "short",
          "question": "简述管理信息系统有哪些作用?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理信息系统具备数据处理、计划、控制、预测和辅助决策功能，具体作用表现在：用统一标准处理和提供信息，排除使用前后矛盾的不完整的数据；完整、及时提供在管理及决策中需要的数据；利用数据关系式分析数据客观预测未来；向各级管理机构提供不同详细程度的报告，缩短分析和解释时间；用最短的时间提供尽可能精确、可靠的信息，以便使决策者选择最佳的实施方案，以提高企业的经济效益。"
            }
          ]
        },
        {
          "id": "mis-short028",
          "section": "第二章",
          "number": 28,
          "type": "short",
          "question": "MRP Ⅱ的两个假设是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "MRP Ⅱ要求生产计划是可行的，即假定有足够的设备、人力和资金来保证生产计划的实现，同时，要求物料需求计划是可行的，即有足够的供货能力和运输能力来保证完成物料供应。"
            }
          ]
        },
        {
          "id": "mis-short029",
          "section": "第二章",
          "number": 29,
          "type": "short",
          "question": "离散制造业和流程工业的主要区别在哪几方面?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1)生产模型；(2)生产计划；(3)车间管理；(4)成本核算。"
            }
          ]
        },
        {
          "id": "mis-short030",
          "section": "第二章",
          "number": 30,
          "type": "short",
          "question": "MRP Ⅱ中计划与控制的层次有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "包括经营计划即企业战略计划，描述长期生产的生产计划大纲，按照一定时间的计划展望期制定主生产计划、粗能力计划，主生产计划按BOM(物料清单)分解为物料需求计划，并进一步分解为车间作业计划。"
            }
          ]
        },
        {
          "id": "mis-short031",
          "section": "第二章",
          "number": 31,
          "type": "short",
          "question": "为什么要对一个组织的信息系统进行综合?试按横向综合和纵向综合举出实例。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统综合有利于基层的业务处理一体化，有利于信息集中统一、程序模块共享、各子系统功能无缝集成。有时对各子系统和模块进行综合也是信息系统开发的必然要求。由于信息系统开发工作量较大，一般都是分解成若干子系统或者模块并分别由不同的项目组或技术人员进行开发，而开发后的各模块必须综合才能形成一个完整的系统。"
            },
            {
              "type": "text",
              "text": "横向综合的例子有：某高校人事、工资等子系统综合在一起形成人事与薪酬管理系统，某超市采购、进货、库存控制综合到一起形成进销存管理信息系统。纵向综合的例子如某电力集团各电厂和集团总部的各级财务系统综合起来，构成该集团的综合财务子系统。"
            }
          ]
        },
        {
          "id": "mis-short032",
          "section": "第二章",
          "number": 32,
          "type": "short",
          "question": "简述看板管理与 MRP Ⅱ在管理原则上的重大差别。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "从本质上说，看板管理要求准时生产，而 MRP Ⅱ只要按计划完成任务。比如，看板管理中库存是一种不利因素，应尽可能减少，而MRP Ⅱ则把库存看作一种资源，是预防未来一些不确定性因素所必需的；看板管理的批量为生产实时需要的数量，而MRP Ⅱ的批量则可通过生产和库存模型计算得到，是预先确定的；看板管理中在制品库存应尽可能少，取消等待加工队列，而MRP Ⅱ中在制品库存是一种需要。从这些差异可以看出，看板管理对工人素质要求高，而MRP Ⅱ中，工人只需要按规章办事即可。"
            }
          ]
        },
        {
          "id": "mis-short033",
          "section": "第二章",
          "number": 33,
          "type": "short",
          "question": "管理信息系统有哪些基本要素?有何特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理信息系统的基本要素有系统的观点、数学的方法、计算机技术。其特点是：全面收集系统反映企业目标和营运情况的数据、利用计算机信息处理技术，通过数学模型的应用进行预测和控制，从而支持管理决策。"
            }
          ]
        },
        {
          "id": "mis-short034",
          "section": "第二章",
          "number": 34,
          "type": "short",
          "question": "ERP 中的全面成本管理系统有何作用?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "ERP 中的全面成本管理系统的作用是建立和保持企业的成本优势，并由企业成本领先战略体系和全面成本管理系统予以保障。"
            }
          ]
        },
        {
          "id": "mis-short035",
          "section": "第二章",
          "number": 35,
          "type": "short",
          "question": "ERP 中的战略经营系统的目标是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在多变的市场环境中建立与企业整体发展战略相适应的战略经营系统，实现基于Internet/Intranet 环境的战略信息系统，完善决策支持服务体系，为决策者提供全方位的信息支持；完善人力资源开发与管理系统，既面向市场又注重企业内部人员的培训。"
            }
          ]
        },
        {
          "id": "mis-short036",
          "section": "第二章",
          "number": 36,
          "type": "short",
          "question": "简述ERP 系统的各个功能子系统的作用。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "战略经营系统的作用是在多变的市场环境中建立与企业整体发展战略相适应的战略经营系统，完善决策支持服务体系，为决策者提供全方位的信息支持；完善人力资源开发与管理系统，既面向市场又注重企业内部人员的培训。全面成本管理系统的作用是建立和保持企业的成本优势，并由企业成本领先战略体系和全面成本管理系统予以保障。敏捷后勤管理系统的作用是解决供应柔性差、生产准备周期长等制约柔性生产的瓶颈，增强与外部协作单位技术和生产信息的及时交互，改进现场管理方法，缩短关键物料的供应周期。"
            }
          ]
        },
        {
          "id": "mis-short037",
          "section": "第二章",
          "number": 37,
          "type": "short",
          "question": "MRPⅡ的工作原理是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "MRP Ⅱ系统站在整个企业的高度进行生产、计划及一系列的管理活动，它通过对企业的生产经营活动作出有效的计划安排，把生产任务均衡的分布在生产计划期中，实现均衡生产。"
            }
          ]
        },
        {
          "id": "mis-short038",
          "section": "第二章",
          "number": 38,
          "type": "short",
          "question": "怎样理解管理信息系统是一个人机交互系统?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "MIS(管理信息系统)是一个由人、计算机等组成的能进行管理信息收集、传递、加工、存储维护和使用的系统。各级管理人员既是MIS的设计者、制造者、使用者，同时也是系统的组成部分，对MIS 的应用有着决定性的影响，在MIS 中必须高度重视人的因素。"
            }
          ]
        },
        {
          "id": "mis-short039",
          "section": "第二章",
          "number": 39,
          "type": "short",
          "question": "在 MIS 开发中，如何协调人与系统的关系?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在信息处理过程中，必须充分吸收人的经验和智慧，把计算机与人结合起来，充分发挥人和计算机各自的长处。在系统设计中，应从以下几个方面着手，努力保持人和计算机之间的和谐：(1)人性化界面；(2)人与机器的合理分工；(3)合理规划云服务系统及数据的边缘计算。此外，信息处理与人的关系还表现在系统开发和应用的过程中。对各类人员进行计算机技术和现代管理方法的培训也应是系统开发的重要内容之一。"
            }
          ]
        },
        {
          "id": "mis-short040",
          "section": "第二章",
          "number": 40,
          "type": "short",
          "question": "为什么说组织规模是管理信息系统最重要的因素之一?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "因为组织规模决定着管理信息系统应用的目标和规模，在管理信息系统建设上，根据组织规模确定系统的规模和目标是系统分析人员的首要任务。"
            }
          ]
        },
        {
          "id": "mis-short041",
          "section": "第三章",
          "number": 41,
          "type": "short",
          "question": "数据处理经历了哪些阶段，各有什么特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据处理先后经历了简单数据处理、文件系统和数据库系统阶段。在简单数据处理阶段，数据与程序没有分离，需要手工安排数据的存放方式和处理过程，因此数据处理仅用于简单数据计算的场合。文件管理阶段有了专门的数据文件，数据采用统一方式组织，能够满足复杂数据处理的需要。数据库系统阶段通过数据模型和数据库系统的组织，数据及其联系被统一考虑到数据库结构中，实现了全局数据的统一，满足大型信息系统应用的要求。"
            }
          ]
        },
        {
          "id": "mis-short042",
          "section": "第三章",
          "number": 42,
          "type": "short",
          "question": "线性表的顺序结构和链表结构各有何优缺点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "顺序存储结构物理地址与记录的逻辑顺序一致，为直接存取结构，可以根据初始地址和记录长度直接读取所需记录，但插入删除操作时，为了保持记录的有序，需要做大量的数据移动操作，因此适合记录比较稳定的情况。链表结构插入删除记录不需要移动记录，但查找时需要从头一个个查起，所以适合经常需要进行插入删除操作的情况。"
            }
          ]
        },
        {
          "id": "mis-short043",
          "section": "第三章",
          "number": 43,
          "type": "short",
          "question": "简述数据库系统的组成。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据库系统由计算机系统、数据库、数据库管理系统以及操作和使用这些数据的人员组成。"
            }
          ]
        },
        {
          "id": "mis-short044",
          "section": "第三章",
          "number": 44,
          "type": "short",
          "question": "文件组织是数据在计算机内存中的组织，请简要评述。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "文件组织分为内部文件组织和外部文件组织。内部文件组织是文件在内存中的组织，外部文件组织则是文件在外部存贮设备上的组织方式及输入输出方法。"
            }
          ]
        },
        {
          "id": "mis-short045",
          "section": "第三章",
          "number": 45,
          "type": "short",
          "question": "简述计算机网络的重要概念。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "计算机网络概念比较广泛，一般是指采用同轴电缆、双绞线、光缆和无线通信等传输介质，把分布在不同地理位置的计算机设备连接起来，实现通信和资源共享。一个计算机网络从概念上可以分为通信子网和资源子网两部分。"
            }
          ]
        },
        {
          "id": "mis-short046",
          "section": "第三章",
          "number": 46,
          "type": "short",
          "question": "简述客户/服务器模式的网络结构的优点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "客户/服务器计算模式的特点是把数据库的读写操作放在服务器端进行，而应用计算工作则分布在各个客户端的工作站。在数据查询操作中，客户机和服务器端的通信仅是查询请求和查询结果。其优点体现在：通过客户机和服务器间功能的合理分布，实现了负荷均衡，提高了整体性能；减少了网络间数据的频繁传输，避免了网络过分拥塞；开放性好，便于扩充新的应用，实现规模优化；可重用性好，维护工作量小，资源可利用性高，整体应用成本低。"
            }
          ]
        },
        {
          "id": "mis-short047",
          "section": "第三章",
          "number": 47,
          "type": "short",
          "question": "Extranet带来好处的同时，也为企业信息的安全保密带来了麻烦，请简要回答如何看待这种矛盾。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "相互合作的企业为了共同的利益交互信息必须以相互信任为前提，这是 Extranet有效运行的基础。信息安全保密问题只能通过采取安全保密措施予以解决，不能因此而放弃信息交互和相互合作。企业可以制定有效的规则和规章，采用安全保密技术来防止信息泄密、篡改或破坏等事件的发生，以确保企业内部信息的安全。"
            }
          ]
        },
        {
          "id": "mis-short048",
          "section": "第三章",
          "number": 48,
          "type": "short",
          "question": "简述 MapReduce技术的基本原理。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "MapReduce是谷歌提出的一种大规模数据的分布式处理模型，用于大规模数据集的并行计算。其可以通过映射(map)和化简(reduce)两种主要操作来实现对海量数据的搜索、挖掘、分析与理解。对于不同的大规模数据来说，可以使用多个不同的 map函数进行操作，而每一个 map函数也可以对一部分的原始数据进行操作，这就使得不同的 map函数之间是相互独立的，因此可以将不同的 map函数进行并行处理。在 map 函数处理大规模数据时，reduce函数能够对 map函数所产生的部分中间结果进行合并，而且不同 reduce函数得到的合并结果互不相交，因此，这些结果通过连接即可形成完整的结果集，也可以将不同的 reduce函数进行并行处理。"
            }
          ]
        },
        {
          "id": "mis-short049",
          "section": "第三章",
          "number": 49,
          "type": "short",
          "question": "简述数据通信系统的组成及其工作模型。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据通信系统由中央处理装置、终端设备、通信线路及相关设备组成。其工作原理为，发送端把信息编码，经过通信信道发送给接收端，接收端经解码，得到通信数据。"
            }
          ]
        },
        {
          "id": "mis-short050",
          "section": "第三章",
          "number": 50,
          "type": "short",
          "question": "网络通信信道有哪几种?它们各有何优缺点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "点一点信道网络、共享信道网络。点一点信道是在每个结点间建立一个通路，代价较高，不过当线路出故障时，仅两个结点间的通信受影响。而共享信道则是多个结点共享一个通信线路，当线路出现故障时，影响面较大。"
            }
          ]
        },
        {
          "id": "mis-short051",
          "section": "第三章",
          "number": 51,
          "type": "short",
          "question": "简述客户、服务器模式的优点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "通过客户机和服务器的功能合理分布，均衡负荷，从而可以在不增加系统资源的情况下提高系统的整体性能；系统开放性好；系统可重用性好。"
            }
          ]
        },
        {
          "id": "mis-short052",
          "section": "第三章",
          "number": 52,
          "type": "short",
          "question": "简述OSI模型。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "OSI/RF 由物理层、数据链路层、网络层、传输层、会话层、表示层、应用层七个层次构成，每一层均具体规定了通信双方应遵守的约定。"
            }
          ]
        },
        {
          "id": "mis-short053",
          "section": "第三章",
          "number": 53,
          "type": "short",
          "question": "云计算的部署模式有哪几种?简述他们的特点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "依据云计算部署模式的不同，可以将其分为公有云、私有云、社区云和混合云四类。"
            },
            {
              "type": "text",
              "text": "公有云提供的云服务通常遍布整个互联网，能够服务于几乎不限数量的、拥有相同基本架构的客户。公有云的费用一般较低、甚至免费，但公有云的安全性和隐私性一直受到用户的关注。"
            },
            {
              "type": "text",
              "text": "私有云是针对某单个机构量身定制的云，如一些大型金融公司或政府机构。这些企业一方面出于其自身数据的安全性和保密性的要求，另一方面也拥有一定的经济实力和技术储备，能够支持私有云的开发、运行、部署和维护过程。"
            },
            {
              "type": "text",
              "text": "社区云是专为一些相对独立、相互关联的机构服务，如供应链上的关联企业。这些企业从其自身的业务流程来看是相互独立的，有着各自的管理机构和运行机制，然而由于他们彼此之间存在的供应链关系，使得供应链上下游企业的生产计划之间还存在一定的联系，需要进行信息的交互与资源协调。"
            },
            {
              "type": "text",
              "text": "混合云则表现为以上多种云配置的组合，能够为一些复杂的商业计划提供支持。例如，利用公有云服务为用户提供便捷的云计算访问，同时将用户安全性和保密性要求较高的数据部署在其自身的私有云环境中，通过访问控制实现公有云和私有云的交互。这样不仅能够降低用户的使用成本，同时也能够提高云服务的可靠性与安全性。"
            }
          ]
        },
        {
          "id": "mis-short054",
          "section": "第三章",
          "number": 54,
          "type": "short",
          "question": "什么是关系模型?关系模型有哪些特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "关系模型是建立在数学概念的基础之上，应用关系代数和关系演算等数学理论处理数据库系统的方法。在关系模型下，数据的逻辑结构是一张二维表，它的概念单一，关系规范化，用户对数据的检索和操作实际上是从原二维表中得到一个子集。"
            }
          ]
        },
        {
          "id": "mis-short055",
          "section": "第四章",
          "number": 55,
          "type": "short",
          "question": "诺兰阶段模型把信息系统的成长过程划分为哪几个阶段?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "诺兰阶段模型把信息系统的成长过程划分为初装、蔓延、控制、集成、数据管理和成熟六个阶段。"
            }
          ]
        },
        {
          "id": "mis-short056",
          "section": "第四章",
          "number": 56,
          "type": "short",
          "question": "诺兰阶段模型的实用意义何在?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "诺兰阶段模型的实用意义在于无论是在确定开发管理信息系统的策略，或者在制定管理信息系统规划的时候，都可以利用诺兰阶段模型来判明本单位当前处于哪一生长阶段，进而根据该阶段特征来指导 MIS 建设。"
            }
          ]
        },
        {
          "id": "mis-short057",
          "section": "第四章",
          "number": 57,
          "type": "short",
          "question": "“自下而上”和“自上而下”两种MIS 的开发策略各有何优缺点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "“自下而上”开发策略的优点是能保证最终的系统可以运行——尽管所开发的系统不十分完美；缺点是缺乏整体的优化，并且开发过程中，存在大量的重复工作。“自上而下”的开发策略的优点是整体性和逻辑性强；缺点是复杂、繁琐。"
            }
          ]
        },
        {
          "id": "mis-short058",
          "section": "第四章",
          "number": 58,
          "type": "short",
          "question": "什么是企业流程重组?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "从管理信息系统开发的角度讲，企业流程重组就是站在信息的高度，对企业流程的重新思考和再设计，是一个系统工程，包含在系统规划、系统分析、系统设计、系统实施与评价等整个规划与开发过程之中。"
            }
          ]
        },
        {
          "id": "mis-short059",
          "section": "第四章",
          "number": 59,
          "type": "short",
          "question": "制定 MIS 战略规划时使用BSP 法主要想解决什么问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "制定MIS 战略规划时使用BSP法主要是为了确定出未来信息系统的总体结构，明确系统的子系统组成和开发子系统的先后顺序；对数据进行统一规划、管理和控制，明确各子系统之间的数据交换关系，保证信息的一致性。"
            }
          ]
        },
        {
          "id": "mis-short060",
          "section": "第四章",
          "number": 60,
          "type": "short",
          "question": "结构化系统开发方法优缺点是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "结构化系统开发方法的优点是注重开发过程的整体性、全局性，因此特别适合开发大型 MIS；缺点是开发过程繁琐，周期长，难以适应环境的变化。"
            }
          ]
        },
        {
          "id": "mis-short061",
          "section": "第四章",
          "number": 61,
          "type": "short",
          "question": "原型法优缺点是什么?阐述MIS 规划的意义和内涵。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "原型法的优点是简易，用户容易接受；缺点是返工现象特别严重，不适合开发大型系统。"
            }
          ]
        },
        {
          "id": "mis-short062",
          "section": "第四章",
          "number": 62,
          "type": "short",
          "question": "使用U/C矩阵进行子系统划分的步骤有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "使用U/C矩阵进行子系统划分的步骤如下："
            },
            {
              "type": "text",
              "text": "(1)画一个数据关系表。在表的第一行填入各项“数据类”，在表的第一列填入各项“功能”。(2)如果某一功能使用了某种数据类，便在表中间的矩阵的相应交叉点上写个U，如果某一功能产生了某种数据类，便在相应的交叉点上写C。(3)按逻辑关系以及发生的先后顺序重排各个功能。(4)重排数据类，原则是使得所有的“C”尽可能靠近矩阵的主对角线。(5)分组，即把 U和C比较密集的区域框成一个个组，也就是子系统。"
            }
          ]
        },
        {
          "id": "mis-short063",
          "section": "第四章",
          "number": 63,
          "type": "short",
          "question": "系统战略规划的作用和内容各是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统战略规划的作用是合理利用信息资源(信息、信息技术、信息生产者)以节省 MIS 投资；明确 MIS 的任务；为将来的评估工作提供依据。内容包括 MIS 的目标(MIS 应实现的功能)、约束(实现MIS 的环境、条件)及总体结构(由哪些子系统构成)；组织的现状(包括软硬件、人员配备及开发费用等)；业务流程的现状、存在的问题、流程重组等；对影响规划的IT 发展的预测。"
            }
          ]
        },
        {
          "id": "mis-short064",
          "section": "第四章",
          "number": 64,
          "type": "short",
          "question": "为什么使用U/C矩阵进行子系统划分，其结果不是唯一的?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "从使用U/C矩阵进行子系统划分的步骤可见，整个划分的过程中人为的主观因素起到了很大的作用，比如功能组和数据类的排位、C较密集区域的划分等，因此，不同的人划分的结果可能是不一样的。"
            }
          ]
        },
        {
          "id": "mis-short065",
          "section": "第五章",
          "number": 65,
          "type": "short",
          "question": "外部实体不认真进行系统分析会给管理信息系统开发带来何种危害?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "草率从事系统分析，对信息需求、信息来源等基本问题掌握不清就盲目进行工作量大的系统设计和编程工作，必会使系统功能难以满足用户要求，或者导致大量修改，甚至推倒重来，严重地浪费人力、物力，拖延开发进度。"
            }
          ]
        },
        {
          "id": "mis-short066",
          "section": "第五章",
          "number": 66,
          "type": "short",
          "question": "外部实体绘制管理业务流程图采用哪四种符号?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理业务流程图采用的四种符号如图5.2所示。"
            },
            {
              "type": "image",
              "src": "assets/mis/mis-short066-answer-1.png",
              "alt": "管理信息系统 第五章 第 66 题参考答案配图",
              "width": 378,
              "height": 167
            }
          ]
        },
        {
          "id": "mis-short067",
          "section": "第五章",
          "number": 67,
          "type": "short",
          "question": "试述新系统边界分析的内容。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "分析新系统的边界就是要针对数据流程图分析哪些部分由计算机完成，哪些部分由人工完成，从而明确新系统的人机接口。"
            }
          ]
        },
        {
          "id": "mis-short068",
          "section": "第五章",
          "number": 68,
          "type": "short",
          "question": "系统分析应做好哪几项工作?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统分析的具体工作主要是：(1)详细调查；(2)对资料作系统化分析；(3)提出新系统的逻辑设计。"
            }
          ]
        },
        {
          "id": "mis-short069",
          "section": "第五章",
          "number": 69,
          "type": "short",
          "question": "处理逻辑的定义包括哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "处理逻辑定义应写明处理逻辑名称、编号、简述、输入、处理过程、输出和处理频率。"
            }
          ]
        },
        {
          "id": "mis-short070",
          "section": "第五章",
          "number": 70,
          "type": "short",
          "question": "试述绘制数据流程图的四种符号。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "绘制数据流程图时采用的符号如图5.3所示。"
            },
            {
              "type": "image",
              "src": "assets/mis/mis-short070-answer-1.png",
              "alt": "管理信息系统 第五章 第 70 题参考答案配图",
              "width": 397,
              "height": 196
            }
          ]
        },
        {
          "id": "mis-short071",
          "section": "第五章",
          "number": 71,
          "type": "short",
          "question": "在系统分析阶段，为什么要分析数据变动频率的大小?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据变动频率的大小与将来进行数据库文件设计时采用何种文件有关，通常将变动频率最小的固定属性的数据存放在主文件中，把具有个体基本不变但数据的值是频繁变动的固定个体变动属性的数据存放在周转文件中，而把个体和其值都是频繁变动的随机变动属性的数据存放在随机文件中。"
            }
          ]
        },
        {
          "id": "mis-short072",
          "section": "第五章",
          "number": 72,
          "type": "short",
          "question": "试述表格分配图的作用。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在管理中经常有一些一式多份的单据或报告被分发到多个部门。为了描述这些单据或报告的业务关系和流经去向，可以采用表格分配图。表格分配图是一种描述管理业务流程的图。"
            }
          ]
        },
        {
          "id": "mis-short073",
          "section": "第五章",
          "number": 73,
          "type": "short",
          "question": "可行性分析报告应包括哪些基本的内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "可行性分析报告的内容包括：(1)项目概况；(2)项目目标；(3)开发项目所需资源和预算安排；(4)期望的效益；(5)关于可行性的结论。"
            }
          ]
        },
        {
          "id": "mis-short074",
          "section": "第五章",
          "number": 74,
          "type": "short",
          "question": "能不能说管理信息系统结构就是管理职能中的组织机构?为什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理职能中组织机构的概念不同于管理信息系统的结构。组织机构是执行管理任务的体系，而管理信息系统结构则是收集和加工信息的体系。"
            }
          ]
        },
        {
          "id": "mis-short075",
          "section": "第五章",
          "number": 75,
          "type": "short",
          "question": "数据字典对数据项定义是针对数据的哪种特性进行的，定义的内容是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据字典中对数据项的定义是从数据的静态特性方面进行的，其中包括数据项的名称、编号、别名、简述、取值范围和长度等。"
            }
          ]
        },
        {
          "id": "mis-short076",
          "section": "第五章",
          "number": 76,
          "type": "short",
          "question": "系统详细调查中，有关系统输出方面，应调查哪些问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统详细调查时，有关输出方面，系统分析人员应调查：原系统的输出(包括输出报告，查询内容，决策方案等)是什么?输出的目的是什么?哪些输出可以合并或取消?目前输出的精确度如何?是否有必要进一步提高?如何提高?"
            }
          ]
        },
        {
          "id": "mis-short077",
          "section": "第五章",
          "number": 77,
          "type": "short",
          "question": "判断表主要表达哪几方面的逻辑关系?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "判断表用来表达条件、决策规则和应采取的行动之间的逻辑关系。"
            }
          ]
        },
        {
          "id": "mis-short078",
          "section": "第五章",
          "number": 78,
          "type": "short",
          "question": "如何表达新系统的逻辑模型?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "新系统的逻辑模型通常用以下内容表达：(1)新系统的目标；(2)新系统功能结构图；(3)新系统数据流程图；(4)新系统数据字典；(5)关于处理逻辑的说明。"
            }
          ]
        },
        {
          "id": "mis-short079",
          "section": "第五章",
          "number": 79,
          "type": "short",
          "question": "输出分析应分析哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "输出分析应分析各种输出报表的目的和使用范围以及输出速度能否满足使用要求。此外，还要弄清对数据查询的要求。"
            }
          ]
        },
        {
          "id": "mis-short080",
          "section": "第五章",
          "number": 80,
          "type": "short",
          "question": "按动态特性可把数据项分为哪几类?它们各有何特点，试举例说明。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据按动态特性可分为固定值属性数据、固定个体变动属性数据和随机变动属性数据三类。其中固定值属性数据项的值基本固定不变，如工资系统中的基本工资；对固定个体变动属性数据项来说，其总体具有相对固定的个体集，但其值是变动的属性，例如工资系统中的托儿费扣款；对随机变动属性的数据项来说，其个体和值都是随机变动的，如病假扣款。"
            }
          ]
        },
        {
          "id": "mis-short081",
          "section": "第五章",
          "number": 81,
          "type": "short",
          "question": "系统开发时，为什么要把系统划分为子系统?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "把系统划分为子系统，可以简化分析和设计工作，因为子系统之间的接口明确以后，每一子系统的设计和调试可以基本上互不干扰地独立地进行，将来修改或扩充系统时也不至于因改动局部而变动全局。"
            }
          ]
        },
        {
          "id": "mis-short082",
          "section": "第五章",
          "number": 82,
          "type": "short",
          "question": "有哪些描述处理逻辑的工具?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "常用的描述处理逻辑的工具有判断树和判断表。"
            }
          ]
        },
        {
          "id": "mis-short083",
          "section": "第五章",
          "number": 83,
          "type": "short",
          "question": "什么是管理业务流程图?它的作用是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理业务流程图是一种表明系统内各单位、人员之间业务关系、作业顺序和管理信息流动的流程图。系统分析人员可以利用它找出业务流程中的不合理部分(如迂回等)。"
            }
          ]
        },
        {
          "id": "mis-short084",
          "section": "第五章",
          "number": 84,
          "type": "short",
          "question": "数据字典是用来对数据流程图上的哪些元素做出详细定义和说明的?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据字典用来对数据流程图中的数据项、数据结构、数据流、处理逻辑、数据存储和外部实体做出详细定义和说明。"
            }
          ]
        },
        {
          "id": "mis-short085",
          "section": "第五章",
          "number": 85,
          "type": "short",
          "question": "管理业务流程图在描述抽象信息流的作用方面有何不足之处?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "管理业务流程图虽然形象地描述了信息的流动和存储情况，但并未完全把信息流抽象出来，其中夹杂着许多物质的要素，如产品，图样等。为了实现计算机应用，还必须绘制数据流程图。"
            }
          ]
        },
        {
          "id": "mis-short086",
          "section": "第五章",
          "number": 86,
          "type": "short",
          "question": "什么是数据流程图?它主要反映什么情况?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据流程图是全面描述信息系统逻辑模型的工具，它反映的是信息在系统中流动、处理和存储的情况。"
            }
          ]
        },
        {
          "id": "mis-short087",
          "section": "第五章",
          "number": 87,
          "type": "short",
          "question": "系统分析阶段为什么要对分析数据进行存储?这项工作具体包括哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在系统分析阶段进行数据存储分析的内容包括：(1)对原系统的存储内容进行分析，如分析原有单据、账册，研究其设置的必要性和增删其数据项的方案；(2)考虑是否有必要增加新的存储文件，如有必要则提出初步的方案；(3)为便于检索，确定和增加代码项。做这些工作的目的是为将来系统设计阶段的数据库设计或文件设计做好准备。"
            }
          ]
        },
        {
          "id": "mis-short088",
          "section": "第五章",
          "number": 88,
          "type": "short",
          "question": "数据字典中数据结构描述的是什么内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在数据字典中，数据结构描述了数据项之间、数据项与数据结构之间或数据结构与其他数据结构之间的关系。"
            }
          ]
        },
        {
          "id": "mis-short089",
          "section": "第五章",
          "number": 89,
          "type": "short",
          "question": "系统分析报告中应写入哪些主要内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统分析报告中应包括：对原系统的分析、新系统逻辑模型、对新系统信息量估算、新系统的数据处理方式以及设备选用初步意见等。"
            }
          ]
        },
        {
          "id": "mis-short090",
          "section": "第五章",
          "number": 90,
          "type": "short",
          "question": "数据存储定义应在系统分析阶段的哪项工作中完成?定义中应包括哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据存储定义应在系统分析阶段建立数据字典时进行。定义的内容包括数据存储的名称、编号、组成、简述、关键字和与其关联的处理等。"
            }
          ]
        },
        {
          "id": "mis-short091",
          "section": "第六章",
          "number": 91,
          "type": "short",
          "question": "试述我国身份证号中代码的意义，它属于哪种码?这种码有哪些优点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "现行的身份证代码为18位，由4段组成，是典型的区间码(第三段中有顺序码)，其中：6位数字表示居民的出生地区，其中2位表示省级行政区，2位表示地区级，2位表示县级；8位数字表示居民的出生日期，其中4位表示年、2位表示月、2位表示日；3位数字表示同地区、同日出生居民的编号，其中前两位是顺序码，后一位奇数表示男性、偶数表示女性；1位数字或英文字母，是校验位。区间码的优点是信息处理可靠，排序、分类、检索容易。"
            }
          ]
        },
        {
          "id": "mis-short092",
          "section": "第六章",
          "number": 92,
          "type": "short",
          "question": "上下关联区间码和多面码都属于区间码，试述它们的异同点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "上下关联区间码和多面码都属于区间码，都把整个码分成若干区间，码中每一区间的数值和位置都代表一定的意义。但上下关联区间码的区间之间有一定关联，例如会计核算代码，若用左位代表核算科目，则右边位代表核算项目，其中核算项目是从属于该种核算科目的。而多面码的各区间之间没有这种严格的关联。"
            }
          ]
        },
        {
          "id": "mis-short093",
          "section": "第六章",
          "number": 93,
          "type": "short",
          "question": "能不能说从数据流程图到绘制信息系统流程图是一种单纯的符号改换?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "不能认为从数据流程图到绘制信息系统流程图是一种单纯的符号改换。因为数据流程图综合反映了数据在系统中流动、处理和存储的情况，它不仅包含将来由计算机处理的部分，而且还包含了将来不用计算机处理的部分。而信息系统流程图表示的则仅是计算机处理的流程和人机接口部分。所以在绘制信息系统流程图时，要分析和确定人和计算机的分工及系统的边界。"
            }
          ]
        },
        {
          "id": "mis-short094",
          "section": "第六章",
          "number": 94,
          "type": "short",
          "question": "什么是逻辑校验?试举例说明。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "逻辑校验是校验数据的逻辑性或逻辑关系，例如检查月份是否超过12，如果超过12，就是输入的月份有错。"
            }
          ]
        },
        {
          "id": "mis-short095",
          "section": "第六章",
          "number": 95,
          "type": "short",
          "question": "程序设计说明书应包括哪些主要内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "程序设计说明书应包括：程序名、所属系统及子系统名、功能、数据关系图、输入文件和输出文件的格式及程序。"
            }
          ]
        },
        {
          "id": "mis-short096",
          "section": "第六章",
          "number": 96,
          "type": "short",
          "question": "什么是代码?为什么要设计代码?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "代码是代表事物名称、属性和状态等的符号。代码可以为事物提供一个概要而不含糊的认定，便于记录、记忆、存储和检索，节省时间和空间，提高处理效率。"
            }
          ]
        },
        {
          "id": "mis-short097",
          "section": "第六章",
          "number": 97,
          "type": "short",
          "question": "什么是数据输入的重复校验?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据输入的重复校验指的是对同一数据先后输入两次，然后由计算机程序自动予以对比校验，如两次输入内容不一致，计算机显示或打印出错的信息。"
            }
          ]
        },
        {
          "id": "mis-short098",
          "section": "第六章",
          "number": 98,
          "type": "short",
          "question": "什么是数据输入的格式校验?试举例说明。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "这里所谓格式检验，指的是检查数据记录中各数据项的位数和位置是否符合预定要求。例如，姓名的最大位数是17位，现故意把姓名规定为18位，则该栏最后一位应当是空白，如果计算机校验时发现该位不是空白，就认为输入有错。"
            }
          ]
        },
        {
          "id": "mis-short099",
          "section": "第六章",
          "number": 99,
          "type": "short",
          "question": "在代码的结构中有时要设置校验位，其目的何在?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在一些重要代码的代码结构中设置校验位，主要是为了保证输入的正确性。特别是对于那些作为主关键字的代码，保证其输入中不发生错误更为重要。"
            }
          ]
        },
        {
          "id": "mis-short100",
          "section": "第六章",
          "number": 100,
          "type": "short",
          "question": "系统设计报告应包括哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统设计报告中应包括总体设计、代码设计、文件设计和输入输出设计方案，以及程序设计说明书。"
            }
          ]
        },
        {
          "id": "mis-short101",
          "section": "第六章",
          "number": 101,
          "type": "short",
          "question": "主文件和处理文件主要存放何种属性的数据?它们之间有什么联系?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "主文件中主要存放具有固定半固定属性的数据记录，由于它的数据变动不频繁，所以主要是按期更新的问题。而处理文件则主要存放具有随机变动属性的数据记录。主文件更新时，通常先要建立一个处理文件，其中存放下一次更新主文件所需要的全部数据记录，然后在某个时间再去进行批处理更新。"
            }
          ]
        },
        {
          "id": "mis-short102",
          "section": "第六章",
          "number": 102,
          "type": "short",
          "question": "为了保证系统的灵活性，在系统设计阶段，应贯彻何种重要的设计思想?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "为了保证系统的灵活性，系统设计中应尽量采用模块化结构，因为这样做有利于提高各部分的独立性，减少各子系统之间的数据依赖性。模块化是一种重要的设计思想。"
            }
          ]
        },
        {
          "id": "mis-short103",
          "section": "第六章",
          "number": 103,
          "type": "short",
          "question": "什么是模块化设计思想?试述其具体做法。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "模块化设计思想是把信息系统分解成一些规模较小的、功能较简单的模块，这些模块具有自己的相对独立性，模块之间的相互联系则通过一定的方式，予以规定和说明。模块化可以明显提高系统的灵活性，建立、修改、扩充都更方便。"
            }
          ]
        },
        {
          "id": "mis-short104",
          "section": "第六章",
          "number": 104,
          "type": "short",
          "question": "按大类分，代码有哪些种类?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "代码的种类有：顺序码、区间码、助忆码和缩写码等。"
            }
          ]
        },
        {
          "id": "mis-short105",
          "section": "第六章",
          "number": 105,
          "type": "short",
          "question": "系统响应时间指的是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统的响应时间是从用户向系统发出一个作业请求开始到系统处理后给出结果的时间。"
            }
          ]
        },
        {
          "id": "mis-short106",
          "section": "第六章",
          "number": 106,
          "type": "short",
          "question": "什么是功能模块?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "信息系统中由计算机完成的某项具体工作的部分被称作一个功能模块。小的功能模块可能是程序中的一个组成部分，而大的功能模块则可能包含一组程序。"
            }
          ]
        },
        {
          "id": "mis-short107",
          "section": "第六章",
          "number": 107,
          "type": "short",
          "question": "试述控制总数校验的原理。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "进行数据输入的控制总数校验时，工作人员是先用手工算出总数然后再输入计算机。在数据输入过程中，由计算机将累加得到的总数与人工输入的总数进行对比校验。"
            }
          ]
        },
        {
          "id": "mis-short108",
          "section": "第六章",
          "number": 108,
          "type": "short",
          "question": "区间码有哪些优缺点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "区间码的优点是处理比较可靠，易于排序、分类和检索。缺点是当分类属性较多时，码可能很长，维护起来比较困难。"
            }
          ]
        },
        {
          "id": "mis-short109",
          "section": "第六章",
          "number": 109,
          "type": "short",
          "question": "文件设计主要应确定哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "文件设计要合理确定文件类别、文件介质、文件组织方式和存取方法。"
            }
          ]
        },
        {
          "id": "mis-short110",
          "section": "第六章",
          "number": 110,
          "type": "short",
          "question": "什么是数据关系图?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据关系图是围绕数据处理功能来反映数据之间关系的图，它表示了由哪些输入数据产生什么中间数据并得到什么输出数据。数据关系图综合起来可形成信息系统流程图。"
            }
          ]
        },
        {
          "id": "mis-short111",
          "section": "第六章",
          "number": 111,
          "type": "short",
          "question": "系统设计的任务是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统设计的任务是按照系统分析阶段提出的逻辑模型的要求进行系统的总体设计和具体的物理设计。"
            }
          ]
        },
        {
          "id": "mis-short112",
          "section": "第六章",
          "number": 112,
          "type": "short",
          "question": "采用周转文件是为了防止数据丢失吗?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "采用周转文件是为了数据处理过程中便于根据不同的数据属性分别处理。此举是为了使数据的共享和使用更便利，不是为了防止数据丢失。"
            }
          ]
        },
        {
          "id": "mis-short113",
          "section": "第六章",
          "number": 113,
          "type": "short",
          "question": "数据文件有哪些类型?各有何优缺点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据文件有顺序文件、索引文件等结构。顺序文件查找方便，但在有新记录加入时，需要进行排序操作，因此在文件很大时，操作很费时间。而索引文件建立了记录与索引的对应关系，只需要对索引进行排序，但索引文件需占用额外的存储空间。"
            }
          ]
        },
        {
          "id": "mis-short114",
          "section": "第六章",
          "number": 114,
          "type": "short",
          "question": "文件设计时，首先应设计共享文件吗?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "对。由于共享文件涉及的数据与多个子系统相关，为了保证全局数据的一致性，应首先设计共享文件。"
            }
          ]
        },
        {
          "id": "mis-short115",
          "section": "第六章",
          "number": 115,
          "type": "short",
          "question": "索引表本身不必排序，只要对与它相关的数据文件排序就可以，这种说法正确吗?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "错。索引表是文件查找的工具，需要排序。而数据文件不需要排序，只要建立和索引文件的对应关系，即可通过索引表查找。"
            }
          ]
        },
        {
          "id": "mis-short116",
          "section": "第六章",
          "number": 116,
          "type": "short",
          "question": "关系数据模型的基本性质是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "关系中每个数据项必须是不可分的数据项。关系中列是同质的，各列命名相异，次序任意。关系中各行相异，顺序是任意的。"
            }
          ]
        },
        {
          "id": "mis-short117",
          "section": "第六章",
          "number": 117,
          "type": "short",
          "question": "简述实体联系模型。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "实体联系模型(E-R模型)用实体及其联系表示事物及其联系，由实体、属性、联系组成，用来表示数据的概念模型。"
            }
          ]
        },
        {
          "id": "mis-short118",
          "section": "第六章",
          "number": 118,
          "type": "short",
          "question": "数据库设计具体包括哪三部分设计?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据库设计是在选定数据库管理系统的基础上建立数据库的过程，具体包括概念结构设计、逻辑结构设计和物理结构设计三个部分。"
            }
          ]
        },
        {
          "id": "mis-short119",
          "section": "第六章",
          "number": 119,
          "type": "short",
          "question": "简述第一范式和第二范式。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "符合第一范式的关系，元组中的每一个分量都是不可分割的数据项。第二范式中，关系不仅满足第一范式而且所有非主属性完全依赖于其主码。"
            }
          ]
        },
        {
          "id": "mis-short120",
          "section": "第六章",
          "number": 120,
          "type": "short",
          "question": "简述数据库的安全性、完整性、并发控制和数据库恢复。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据库的安全性是指保护数据库以防止不合法的使用所造成的数据泄漏、更改和破坏的发生。可通过对用户进行识别和鉴定、存取控制、OS级安全保护等措施使安全性得到保障。完整性是用来保证关系和数据的一致性的，包括实体完整性、参照完整性、用户定义完整性。并发控制是指当多个用户同时存取、修改数据库时，可能会发生互相干扰而得到错误的结果并使数据库的完整性遭到破坏的情况，因此必须对多用户的并发操作加以控制、协调。数据库恢复是指当计算机软、硬件或网络通信线路发生故障而破坏了数据或对数据库的操作失败使数据出现错误或丢失时，系统应能进行应急处理，把数据库恢复到正常状态。"
            }
          ]
        },
        {
          "id": "mis-short121",
          "section": "第六章",
          "number": 121,
          "type": "short",
          "question": "直接文件组织方式的查找速度低于索引文件组织方式吗?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "直接文件采用杂凑法直接把记录对应到存储地址上，它可以直接读取相应记录，不需要查找过程，是所有文件组织里查找速度最快的。"
            }
          ]
        },
        {
          "id": "mis-short122",
          "section": "第六章",
          "number": 122,
          "type": "short",
          "question": "磁盘上的记录是采取顺序存储还是随机地存储?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "磁盘是随机存取的存储设备，不要求记录按顺序存储，但对大型文件，按顺序存储记录会提高存取效率。"
            }
          ]
        },
        {
          "id": "mis-short123",
          "section": "第七章",
          "number": 123,
          "type": "short",
          "question": "试述结构化程序设计的优点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "结构化程序设计的特点是把任何程序都设计成顺序结构、循环结构和选择结构三种基本逻辑结构组成的程序。这种方法的优点是所编写的程序结构清楚、层次分明、逻辑性强、规范化好，各组成部分的独立性强，便于理解、修改、扩充和推广。程序设计是艺术性很强的工作。早期，程序规模不是很大时，艺术的成分多一些，对于程序维护的影响也不是很大。但是，现代信息系统中程序的规模已经是空前的巨大，要有很多人协同完成，经历的时间也比较长。因此，要有一定的规矩，结构化程序设计的思想就是这些规矩中的一个方面。这种方法能指导人们用良好的思想方法去设计程序。"
            }
          ]
        },
        {
          "id": "mis-short124",
          "section": "第七章",
          "number": 124,
          "type": "short",
          "question": "程序调试包括哪两方面内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "程序调试的内容包括语法调试和对程序进行逻辑检查两个方面。"
            }
          ]
        },
        {
          "id": "mis-short125",
          "section": "第七章",
          "number": 125,
          "type": "short",
          "question": "用新研制的管理信息系统替换原有系统通常采用何种方法?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "用新系统取代旧系统通常采用平行转换的方法，即新旧两系统同时运行，并对照两者的输出，利用原系统的正确数据来检测新系统。"
            }
          ]
        },
        {
          "id": "mis-short126",
          "section": "第七章",
          "number": 126,
          "type": "short",
          "question": "用结构化程序设计方法设计程序时，程序由哪几种基本的逻辑结构组成?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "用结构化程序设计方法设计程序时，程序由顺序结构、循环结构和选择结构三种逻辑结构组成。"
            }
          ]
        },
        {
          "id": "mis-short127",
          "section": "第七章",
          "number": 127,
          "type": "short",
          "question": "程序员编写程序的主要根据是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "程序员编写程序的主要根据是系统设计阶段已编写出来的程序设计说明书。"
            }
          ]
        },
        {
          "id": "mis-short128",
          "section": "第七章",
          "number": 128,
          "type": "short",
          "question": "系统实施阶段包括哪些主要工作内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "系统实施阶段的主要工作内容包括物理系统的实施、程序设计与调试、人员培训、系统转换和评价等。"
            }
          ]
        },
        {
          "id": "mis-short129",
          "section": "第七章",
          "number": 129,
          "type": "short",
          "question": "对程序设计的主要要求有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "程序设计应满足可维护性、可靠性、可理解性和程序效率等要求。"
            }
          ]
        },
        {
          "id": "mis-short130",
          "section": "第七章",
          "number": 130,
          "type": "short",
          "question": "为什么说程序的可理解性和可维护性往往比程序效率更为重要?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "近年来，由于硬件价格大幅下降，程序效率(如节省存储空间、提高计算机运行效率等)已经不像以前那样举足轻重了。而另一方面，MIS中的应用程序一般都要运行3~10年，程序的维护工作量很大。为了维护人员能方便地维护他人编写的程序，可理解性和可维护性就显得特别重要。"
            }
          ]
        },
        {
          "id": "mis-short131",
          "section": "第七章",
          "number": 131,
          "type": "short",
          "question": "如何进行程序总调后的“实况考试”?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "程序总调以后进行的实况考试是以原手工系统能得到正确结果的原始数据作为新系统的输入，由计算机处理后，将所得结果与手工作业结果相核对，以此来检验系统的正确性。"
            }
          ]
        },
        {
          "id": "mis-short132",
          "section": "第七章",
          "number": 132,
          "type": "short",
          "question": "模块化程序设计中应注意哪些问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在模块化程序设计中应注意：(1)模块的独立性。在系统中模块之间应尽可能地相互独立，减少模块间的耦合，即信息交互，以便于将模块作为一个独立的子系统开发。(2)模块的大小划分要适当。模块中包含的子模块数要合适，这样既便于模块的单独开发，又便于系统的重构。(3)模块的功能要简单。底层模块一般应完成一项独立的处理任务。(4)共享的功能模块应集中。对于可供各模块共享的处理功能，应集中在一个上层模块中，供各模块引用。"
            }
          ]
        },
        {
          "id": "mis-short133",
          "section": "第八章",
          "number": 133,
          "type": "short",
          "question": "与传统开发方法相比，面向对象的系统开发方法主要解决了哪些问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "解决了两大问题：首先是传统的系统模型之中除了分离的信息和功能模型，行为模型变得越来越需要建立。而现有的工具无法检查和验证信息和功能模型联合起来的一致性和精确度。其次是如何从分析平滑地过渡到设计的问题。"
            }
          ]
        },
        {
          "id": "mis-short134",
          "section": "第八章",
          "number": 134,
          "type": "short",
          "question": "试述消息的目的及消息的运作原理。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "消息是对象之间的一种通信机制，目的在于帮助一个类或对象类执行责任。一个类或对象类通过消息向另一方提出执行特定服务的请求并且获得反馈或者返回。"
            }
          ]
        },
        {
          "id": "mis-short135",
          "section": "第八章",
          "number": 135,
          "type": "short",
          "question": "试简述UML 的主要内容。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "UML包括一些可以相互组合图表的图元素，以及组合这些元素的法规。各种图元素是UML展示某个系统的多个视图，这些图描述了系统的组成结构及功能结构，UML还提供组织和扩展这些图的方法。多个视图组成一个模型(model)，系统的UML模型有点像建筑物按照比例缩小并经修饰后的建筑模型。从组成结构角度看，UML包括类图、对象图、用例图、顺序图、状态图、活动图、协作图、组件图和包图等若干种图元素。"
            }
          ]
        },
        {
          "id": "mis-short136",
          "section": "第八章",
          "number": 136,
          "type": "short",
          "question": "为什么面向对象系统开发过程需要如此多的图形工具来支持?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "主要原因在于，系统开发过程中不同阶段不同开发人员的认识不尽相同，如果没有易于理解的表示法系统，开发过程就存在很大风险。每一种UML图都提供一种组成特殊视图的方式，允许开发人员从多个视点考察一个系统，满足其在开发过程中不同阶段的需要。值得注意的是并不是每个UML模型都必须包含所有的图，大多数UML模型只包含上面所有图的子集。"
            }
          ]
        },
        {
          "id": "mis-short137",
          "section": "第八章",
          "number": 137,
          "type": "short",
          "question": "从系统开发的角度看，消息传递模型有何意义?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "发送给某个对象的消息包含要求接收对象去执行某些活动的信息，接收到消息的对象经过解释予以响应，对象间的这种相互合作的机制被称为“消息传递”。从系统分析与设计的角度看，利用顺序图等模型标识对象消息传递的过程，其最终目的是为了确认消息接收对象所应具备的方法。理解这一点，对面向对象的系统设计，特别是设计类的完善，具有重要意义。"
            }
          ]
        },
        {
          "id": "mis-short138",
          "section": "第九章",
          "number": 138,
          "type": "short",
          "question": "超文本和普通文本的主要区别是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "超文本和普通文本的主要区别是超文本含有指向其他文本的链接点。"
            }
          ]
        },
        {
          "id": "mis-short139",
          "section": "第九章",
          "number": 139,
          "type": "short",
          "question": "如果某人的E-mail 地址是 cml@ sina.com.cn,试问其邮件服务器的域名是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "其邮件服务器的域名是sina.com.cn"
            }
          ]
        },
        {
          "id": "mis-short140",
          "section": "第九章",
          "number": 140,
          "type": "short",
          "question": "什么是 Web? 它有哪些特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Web是 Internet网上的一种超文本的信息检索服务程序。它具有的超链接功能可以支持文本、图像、声音和视频等多种数据类型。特点："
            },
            {
              "type": "text",
              "text": "(1)服务快速、信息制作容易、协议规范；"
            },
            {
              "type": "text",
              "text": "(2) Web是分布式的，它并不是将信息集中放在一台服务器上，而是依靠URL(资源定位器)来实现信息在逻辑上的一体化；"
            },
            {
              "type": "text",
              "text": "(3) Web与平台无关，不论何种平台，都可通过浏览器访问 Internet；"
            },
            {
              "type": "text",
              "text": "(4) Web是动态的、交互的。"
            }
          ]
        },
        {
          "id": "mis-short141",
          "section": "第九章",
          "number": 141,
          "type": "short",
          "question": "www中的超链接的定位信息是用什么来表示的?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "www中的超链接的定位信息是用统一资源定位器(URL)来表示的。"
            }
          ]
        },
        {
          "id": "mis-short142",
          "section": "第九章",
          "number": 142,
          "type": "short",
          "question": "请说出 Internet上最有名的三种服务。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Internet 上最有名的三种服务是: www,FTP 和 E-mail."
            }
          ]
        },
        {
          "id": "mis-short143",
          "section": "第九章",
          "number": 143,
          "type": "short",
          "question": "为什么人们常把超文本称为超媒体?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "这是因为超媒体发展了超文本所链接的信息类型，使超文本可以包含声音和图像等多媒体信息。"
            }
          ]
        },
        {
          "id": "mis-short144",
          "section": "第十章",
          "number": 144,
          "type": "short",
          "question": "项目管理具有哪些特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目管理具有如下特点：(1)项目管理的对象是项目。(2)系统工程思想贯穿项目管理的全过程。(3)项目管理的组织是临时的，具有柔性。(4)项目管理的体制是基于团队管理的个人负责制，项目经理是整个项目组中协调、控制的关键。(5)项目管理是一个管理过程，处理各种冲突和意外事件是项目管理的主要工作。(6)项目管理的方法、工具和技术手段具有先进性。"
            }
          ]
        },
        {
          "id": "mis-short145",
          "section": "第十章",
          "number": 145,
          "type": "short",
          "question": "项目选择包括哪几个步骤?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目选择包括评估各种需求和机会，然后决定哪一个应该以项目的形式来实施。每个机会的收益和结果、优势和劣势、增加值和减少值都需要认定和评估。项目选择包括4个步骤：首先，制定一套评估机会的标准。这些标准可能包含定性和定量的因素。其次，列出每个机会所基于的假设。再次，收集每个机会的数据和信息，确保做出一个正确的项目选择决定。最后，对照标准评估每一个机会。"
            }
          ]
        },
        {
          "id": "mis-short146",
          "section": "第十章",
          "number": 146,
          "type": "short",
          "question": "可行性研究包括哪些内容?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目可行性研究的内容因行业特点而差异很大，一般应包括投资必要性、技术可行性、财务可行性、组织可行性、经济可行性、社会可行性和风险因素及对策。"
            }
          ]
        },
        {
          "id": "mis-short147",
          "section": "第十章",
          "number": 147,
          "type": "short",
          "question": "项目有哪几种开发方式?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "根据资源、技术力量和外部环境等因素，项目可以选择独立开发、委托开发和合作开发三种不同的开发方式。独立开发是指企业依靠自己的力量独立完成项目。当企业拥有熟悉本企业管理业务的各种人员，而从事专业服务的企业具有完成项目所需的各类技术人员时，合作开发是一种较好的选择。委托开发是指当企业本身不具备独立完成项目的能力和条件时，由企业提出项目的目标、需求等方面的要求，将整个项目的具体工作转交给委托开发商进行，最后根据委托开发合同，开发商将产品或服务交付企业，企业进行全面的验收。"
            }
          ]
        },
        {
          "id": "mis-short148",
          "section": "第十章",
          "number": 148,
          "type": "short",
          "question": "项目监控包括哪几方面的工作?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目监控包括项目跟踪、项目控制、变更管理和质量保证四个方面的工作。项目跟踪是指项目各级管理人员根据项目的规划和目标，在项目实施的整个过程中对项目的进度、质量、成本、风险以及影响项目的内外部因素进行及时的、连续的、系统的记录和报告的系列活动过程。项目控制是指在项目按事先制定的计划朝着最终目标前进的过程中，项目管理者根据项目跟踪提供的信息，对比原定计划和目标，找出偏差，分析原因，研究纠偏对策，实施纠偏措施的全过程。变更管理是指对于正常发生的变更提出变更请求，表述变更的原因，提出变更实施方案或计划，并在变更影响分析中，关注变更对成本、进度的影响，变更的风险，影响范围，变更本身需要花费的资源等。项目质量保证就是由项目外部的角色，以独立的眼光对项目进行观察，目的在于按照计划对项目的质量加以独立的监督。"
            }
          ]
        },
        {
          "id": "mis-short149",
          "section": "第十章",
          "number": 149,
          "type": "short",
          "question": "质量保证人员的职责是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "质量保证人员的职责是参与评审有关项目文件、参与评审变更、跟踪项目实施状况、审计项目过程规范的遵循情况等，并负责向项目经理的上级汇报工作。简而言之，QA的职责就是发现产品和过程的问题，并向有关部门报告问题，督促跟踪问题的解决。"
            }
          ]
        },
        {
          "id": "mis-short150",
          "section": "第十章",
          "number": 150,
          "type": "short",
          "question": "项目收尾阶段包括哪些工作?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "项目收尾阶段包括范围核实、合同收尾和行政收尾三方面的工作。范围核实是指项目结束或项目阶段结束时，项目团队将其成果交付给使用者之前，项目接收方会同项目团队、项目监理等有关方面对项目的工作成果进行审查，查核项目规定范围内的工作或活动是否已经完成，应交付的成果是否令人满意。若检查合格，项目成果将由项目接收方及时接收，实现投资转入生产或使用，同时总结经验教训，为后续项目做准备。合同收尾是指结束合同并结清账目，包括解决所有未尽事宜。合同收尾是成果验收，同时还要将项目记录加以更新以反映项目的最后成果，并将其归档以备后用。行政收尾是指项目成员负责对所有的项目记录进行系统的整理，将一套完整的项目记录交由有关方面存档，并将所有与本项目有关的数据记录加以更新，仅保留那些反映项目最后真实情况的数据资料，以避免日后查阅时引起不必要的麻烦。行政收尾结束时，项目成员要让业主或发起人正式验收自己的项目成果，出具书面的验收文件，并将其分发给有关各方，宣布项目的正式结束。"
            }
          ]
        },
        {
          "id": "mis-short151",
          "section": "第十章",
          "number": 151,
          "type": "short",
          "question": "试述非货币指标在评价管理信息系统中的重要意义，并举例说明。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在评价管理信息系统的指标体系中有许多指标是不能直接用货币指标来衡量的，例如减少手工计算量和抄写量、减轻繁琐重复性劳动等，但这些效果往往十分重要。因为管理人员从繁琐的事务性工作中解脱出来以后，就可能有更多精力去考虑改进管理问题。所以说，非货币指标在评价 MIS中具有重要的意义。"
            }
          ]
        },
        {
          "id": "mis-short152",
          "section": "第十章",
          "number": 152,
          "type": "short",
          "question": "开发管理信息系统时，为了实现对项目工作的计划管理，通常采用何种技术?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "为了在管理信息系统开发中对项目进行计划管理，通常采用甘特图或网络计划技术，目的是用最少的时间和资源消耗来完成预定的计划目标。"
            }
          ]
        },
        {
          "id": "mis-short153",
          "section": "第十章",
          "number": 153,
          "type": "short",
          "question": "系统投入运行后，哪些原因要求系统人员对系统进行维护?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "环境的变更和业务量的增减等都可能要求对系统及时进行维护。"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "dm",
    "name": "数据挖掘与机器学习",
    "subtitle": "第一章至第八章作业题及答案",
    "sourceLabel": "学习通《数据挖掘与机器学习》第一章至第八章作业",
    "description": "覆盖第一章至第八章的学习通作业题：客观题可随机刷题，简答题可直接查阅题目和参考答案。",
    "sourceFile": "《数据挖掘与机器学习》第一章至第八章作业题及答案.docx",
    "objective": {
      "total": 71,
      "typeOrder": [
        "single",
        "judge"
      ],
      "typeLabels": {
        "single": "单选题",
        "multiple": "多选题",
        "judge": "判断题"
      },
      "typeCounts": {
        "single": 34,
        "multiple": 0,
        "judge": 37
      },
      "sections": [
        {
          "name": "第一章",
          "count": 10,
          "typeCounts": {
            "single": 5,
            "judge": 5
          }
        },
        {
          "name": "第二章",
          "count": 8,
          "typeCounts": {
            "single": 3,
            "judge": 5
          }
        },
        {
          "name": "第三章",
          "count": 8,
          "typeCounts": {
            "single": 4,
            "judge": 4
          }
        },
        {
          "name": "第四章",
          "count": 7,
          "typeCounts": {
            "single": 3,
            "judge": 4
          }
        },
        {
          "name": "第五章",
          "count": 9,
          "typeCounts": {
            "single": 5,
            "judge": 4
          }
        },
        {
          "name": "第六章",
          "count": 10,
          "typeCounts": {
            "single": 5,
            "judge": 5
          }
        },
        {
          "name": "第七章",
          "count": 9,
          "typeCounts": {
            "single": 4,
            "judge": 5
          }
        },
        {
          "name": "第八章",
          "count": 10,
          "typeCounts": {
            "single": 5,
            "judge": 5
          }
        }
      ],
      "questions": [
        {
          "id": "dm-s001",
          "section": "第一章",
          "number": 1,
          "type": "single",
          "stem": "CRISP-DM过程模型中，数据理解不包含以下哪一项?",
          "options": [
            {
              "key": "A",
              "text": "描述数据"
            },
            {
              "key": "B",
              "text": "格式化数据"
            },
            {
              "key": "C",
              "text": "探索数据"
            },
            {
              "key": "D",
              "text": "检验数据质量"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "数据理解阶段包括描述数据、探索数据和检验数据质量；格式化数据属于数据准备阶段，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s002",
          "section": "第一章",
          "number": 2,
          "type": "single",
          "stem": "以下哪项是数据挖掘的主要目标?",
          "options": [
            {
              "key": "A",
              "text": "数据存储"
            },
            {
              "key": "B",
              "text": "数据可视化"
            },
            {
              "key": "C",
              "text": "从数据中发现有用的模式"
            },
            {
              "key": "D",
              "text": "数据加密"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "数据挖掘旨在从大量数据中提取有效的、新颖的、潜在有用的可理解模式；存储、可视化、加密都不是其主要目标，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s003",
          "section": "第一章",
          "number": 3,
          "type": "single",
          "stem": "以下不属于大数据特点的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据量大"
            },
            {
              "key": "B",
              "text": "价值密度高"
            },
            {
              "key": "C",
              "text": "形式多样"
            },
            {
              "key": "D",
              "text": "产生和处理速度快"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "大数据具有数据量大、形式多样、速度快、价值密度低的特点，价值密度高不是大数据的特征，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s004",
          "section": "第一章",
          "number": 4,
          "type": "single",
          "stem": "以下对于机器学习的说法，正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "分类和聚类都是有监督学习"
            },
            {
              "key": "B",
              "text": "分类和聚类都是无监督学习"
            },
            {
              "key": "C",
              "text": "分类是有监督学习，聚类是无监督学习"
            },
            {
              "key": "D",
              "text": "分类是无监督学习，聚类是有监督学习"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "分类使用带类别标签的数据训练模型，属于有监督学习；聚类在没有标签的数据上按相似性分组，属于无监督学习，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s005",
          "section": "第一章",
          "number": 5,
          "type": "single",
          "stem": "以下哪项是监督学习的典型应用?",
          "options": [
            {
              "key": "A",
              "text": "聚类分析"
            },
            {
              "key": "B",
              "text": "图像分类"
            },
            {
              "key": "C",
              "text": "主成分分析"
            },
            {
              "key": "D",
              "text": "关联规则挖掘"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "图像分类利用带标签的图像训练模型，是典型的监督学习应用；聚类、主成分分析和关联规则挖掘都不需要类别标签，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s006",
          "section": "第二章",
          "number": 6,
          "type": "single",
          "stem": "以下对文档数据库的描述，正确的共有几项（ ）。 (1) 文档由若干个键值对构成，每个文档里的键值对必须是唯一的。 (2) 文档数据库的存储模式主要包括键值对、文档、集合和数据库。 (3) 集合由若干个文档构成，集合没有固定的结构。 (4) 文档数据库允许使用值进行查询。",
          "options": [
            {
              "key": "A",
              "text": "一项"
            },
            {
              "key": "B",
              "text": "二项"
            },
            {
              "key": "C",
              "text": "三项"
            },
            {
              "key": "D",
              "text": "四项"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "四项均正确：文档内键唯一，文档数据库按“键值对—文档—集合—数据库”组织，集合结构灵活，并支持使用值进行查询，故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s007",
          "section": "第二章",
          "number": 7,
          "type": "single",
          "stem": "以下对于数据仓库的描述，正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "数据仓库的数据是面向主题组织的，一个主题通常与多个操作型信息系统相关"
            },
            {
              "key": "B",
              "text": "数据仓库的数据随时间变化是指可在不同时间对其进行删除和修改等操作"
            },
            {
              "key": "C",
              "text": "在一个多主题的数据仓库中，不允许多个事实表共享某一个或多个维表"
            },
            {
              "key": "D",
              "text": "以上都正确"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "数据仓库面向主题组织，一个主题常需整合多个操作型系统的数据；其“随时间变化”指保存历史并定期追加，不是随意删除修改，且多个事实表可以共享维表，故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s008",
          "section": "第二章",
          "number": 8,
          "type": "single",
          "stem": "Cassandra是哪种类型的NoSQL数据库?（ ）",
          "options": [
            {
              "key": "A",
              "text": "文档数据库"
            },
            {
              "key": "B",
              "text": "键-值数据库"
            },
            {
              "key": "C",
              "text": "图数据库"
            },
            {
              "key": "D",
              "text": "列族数据库"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "Cassandra 属于列族（宽列）数据库，以列族形式存储海量数据并支持横向扩展，不是文档、键值或图数据库，故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s009",
          "section": "第三章",
          "number": 9,
          "type": "single",
          "stem": "如果属性销售额的最小、最大值分别为285万元和3255万元，利用最大最小规范化的方法将属性值映射到0~1之间，则属性销售额为1245万元将被转化为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "0.6768"
            },
            {
              "key": "B",
              "text": "0.3825"
            },
            {
              "key": "C",
              "text": "0.3232"
            },
            {
              "key": "D",
              "text": "0.4192"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "最小最大规范化公式为 (x−min)/(max−min)，代入得 (1245−285)/(3255−285)=960/2970≈0.3232，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s010",
          "section": "第三章",
          "number": 10,
          "type": "single",
          "stem": "主成分分析法是解决原始数据中存在的哪个问题的常用方法（ ）",
          "options": [
            {
              "key": "A",
              "text": "数据异常"
            },
            {
              "key": "B",
              "text": "数据不平衡"
            },
            {
              "key": "C",
              "text": "数据高维"
            },
            {
              "key": "D",
              "text": "数据不一致"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "主成分分析通过线性变换把高维数据映射到少数主成分上，在保留主要方差信息的同时实现降维，主要用于解决数据高维问题，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s011",
          "section": "第三章",
          "number": 11,
          "type": "single",
          "stem": "假设浙江工商大学经济统计学专业2024级16名学生的月支出（千元）如下：2.1、2.7、1.9、4.2、3.7、4.3、2.6、3.4、2.9、3.2、2.0、1.8、3.5、3.6、2.8、3.1，若采用等深分箱法分成4箱，则3.5在第几个箱内（ ）。",
          "options": [
            {
              "key": "A",
              "text": "第一个"
            },
            {
              "key": "B",
              "text": "第二个"
            },
            {
              "key": "C",
              "text": "第三个"
            },
            {
              "key": "D",
              "text": "第四个"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "将 16 个数据从小到大排列后按每箱 4 个等深划分，3.5 排在第 12 位，落在第三箱（第 9～12 位），故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s012",
          "section": "第三章",
          "number": 12,
          "type": "single",
          "stem": "在使用独热编码（One-Hot Encoding）处理分类数据时，如果一个特征有n个不同的类别值，那么经过独热编码后将有多少个特征?（ ）",
          "options": [
            {
              "key": "A",
              "text": "n-1"
            },
            {
              "key": "B",
              "text": "n"
            },
            {
              "key": "C",
              "text": "n+1"
            },
            {
              "key": "D",
              "text": "2n"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "独热编码为每个类别各设一个 0/1 特征，n 个不同类别通常会产生 n 个特征，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s013",
          "section": "第四章",
          "number": 13,
          "type": "single",
          "stem": "若{a,c}、{a,f}、{c,f}、和{a,c,f}都是频繁项集，它们的计数分别是8、5、4、4，则关联规则if a and c then f的置信度是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "1/2"
            },
            {
              "key": "B",
              "text": "4/5"
            },
            {
              "key": "C",
              "text": "5/8"
            },
            {
              "key": "D",
              "text": "以上都不对"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "规则 {a,c}→{f} 的置信度等于 support({a,c,f})/support({a,c})=4/8=1/2，故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s014",
          "section": "第四章",
          "number": 14,
          "type": "single",
          "stem": "如果{{麦片,酸奶,柚子}，{酸奶,西瓜,柚子}，{麦片,酸奶,西瓜}，{麦片,酸奶,樱桃}，{麦片,西瓜,柚子}}为频繁三项集，则通过自连接并剪枝后的候选四项集有（ ）个。",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "2"
            },
            {
              "key": "C",
              "text": "3"
            },
            {
              "key": "D",
              "text": "4"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "自连接并剪枝后，只有 {麦片,酸奶,西瓜,柚子} 的四个三项子集都是频繁项集，其余候选均被剪掉，因此候选四项集只有 1 个，故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s015",
          "section": "第四章",
          "number": 15,
          "type": "single",
          "stem": "有关强关联规则的叙述正确的是（ ）",
          "options": [
            {
              "key": "A",
              "text": "满足最小支持度阈值的规则都是强关联规则"
            },
            {
              "key": "B",
              "text": "满足最小置信度阈值的规则都是强关联规则"
            },
            {
              "key": "C",
              "text": "满足最小支持度阈值和最小置信度阈值的规则都是强关联规则"
            },
            {
              "key": "D",
              "text": "强关联规则的提升度都大于1"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "强关联规则必须同时满足最小支持度阈值和最小置信度阈值；只满足其中之一不能称为强关联规则，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s016",
          "section": "第五章",
          "number": 16,
          "type": "single",
          "stem": "熵表示为消除不确定性所需的信息量，投掷一枚硬币的熵是（ ）比特。",
          "options": [
            {
              "key": "A",
              "text": "1"
            },
            {
              "key": "B",
              "text": "2.6"
            },
            {
              "key": "C",
              "text": "3.2"
            },
            {
              "key": "D",
              "text": "1.8"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "均匀硬币正反面概率各为 1/2，熵 H=−(1/2·log₂1/2 + 1/2·log₂1/2)=1 比特，故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s017",
          "section": "第五章",
          "number": 17,
          "type": "single",
          "stem": "决策树中不包含（ ）。",
          "options": [
            {
              "key": "A",
              "text": "根节点"
            },
            {
              "key": "B",
              "text": "内部节点"
            },
            {
              "key": "C",
              "text": "外部节点"
            },
            {
              "key": "D",
              "text": "叶子节点"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "决策树由根节点、内部节点、分支和叶子节点构成，不包含“外部节点”这一组成部分，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s018",
          "section": "第五章",
          "number": 18,
          "type": "single",
          "stem": "下列属于C5.0算法特点的是（ ）。 (1)集成了MDLP方法对连续属性离散化 (2)使用悲观剪枝法以避免过拟合 (3)能处理带有缺失值的数据集 (4)偏向于选择取值数目多的属性",
          "options": [
            {
              "key": "A",
              "text": "(1) (2) (3)"
            },
            {
              "key": "B",
              "text": "(1) (2) (4)"
            },
            {
              "key": "C",
              "text": "(2) (3) (4)"
            },
            {
              "key": "D",
              "text": "(1) (2) (3) (4)"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "C5.0 集成了 MDLP 连续属性离散化、悲观剪枝和缺失值处理，并使用信息增益率降低对多取值属性的偏好，所以 (4) 错误，选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s019",
          "section": "第五章",
          "number": 19,
          "type": "single",
          "stem": "以下对于ID3算法描述，不正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "ID3算法使用信息增益作为最佳分裂属性的选择标准"
            },
            {
              "key": "B",
              "text": "ID3算法不能处理连续型属性"
            },
            {
              "key": "C",
              "text": "ID3算法不能处理带有缺失值的数据集"
            },
            {
              "key": "D",
              "text": "ID3算法偏向于选择取值数目少的属性"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "ID3 使用信息增益选择分裂属性，而信息增益会偏向取值数目较多的属性，不是较少；A、B、C 的描述均正确，故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s020",
          "section": "第五章",
          "number": 20,
          "type": "single",
          "stem": "下列对分类方法的描述，正确的共有几项（ ）。 (1)模型在训练集上的误差称为泛化误差 (2)数据集至少划分成训练集和测试集 (3)模型在测试集上的误差称为经验误差 (4)准确率越高的模型分类性能越好",
          "options": [
            {
              "key": "A",
              "text": "一项"
            },
            {
              "key": "B",
              "text": "二项"
            },
            {
              "key": "C",
              "text": "三项"
            },
            {
              "key": "D",
              "text": "四项"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "只有 (2) 正确：训练集误差称为经验误差，测试集误差称为泛化误差；准确率高也不一定分类性能好，例如类别不平衡时还需参考其他指标，故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s021",
          "section": "第六章",
          "number": 21,
          "type": "single",
          "stem": "Bagging方法通常使用什么技术来创建每个模型的训练数据集?（ ）",
          "options": [
            {
              "key": "A",
              "text": "随机特征选择"
            },
            {
              "key": "B",
              "text": "交叉验证"
            },
            {
              "key": "C",
              "text": "强化学习"
            },
            {
              "key": "D",
              "text": "自助采样"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "Bagging 通过有放回的自助采样（Bootstrap）为每个基学习器生成训练子集；随机特征选择是随机森林的额外机制，故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s022",
          "section": "第六章",
          "number": 22,
          "type": "single",
          "stem": "以下对集成学习的描述，正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "Bagging 算法集成中，基学习器具有不同的权重"
            },
            {
              "key": "B",
              "text": "Boosting 算法通过加权投票方式实现基学习器集成"
            },
            {
              "key": "C",
              "text": "集成学习只能是分类问题的集成"
            },
            {
              "key": "D",
              "text": "同一个集成学习任务中，只允许同一种算法生成不同的基学习器"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "Boosting 根据基学习器的表现赋予不同权重，通过加权投票/加权结合完成集成；Bagging 通常等权投票，集成学习也可用于回归且允许异构基学习器，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s023",
          "section": "第六章",
          "number": 23,
          "type": "single",
          "stem": "在Boosting过程中，如果一个样本被弱学习器连续多次正确分类，那么该样本的权重会怎样变化?（ ）",
          "options": [
            {
              "key": "A",
              "text": "权重逐渐增加"
            },
            {
              "key": "B",
              "text": "权重保持不变"
            },
            {
              "key": "C",
              "text": "权重逐渐减少"
            },
            {
              "key": "D",
              "text": "权重首先增加，然后减少"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "Boosting 会提高被错分样本的权重、降低被正确分类样本的权重，使后续学习器更关注难分样本，因此连续正确分类的样本权重会逐渐减小，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s024",
          "section": "第六章",
          "number": 24,
          "type": "single",
          "stem": "以下哪种方法是通过逐步拟合残差来提升模型性能的?",
          "options": [
            {
              "key": "A",
              "text": "随机森林"
            },
            {
              "key": "B",
              "text": "AdaBoost"
            },
            {
              "key": "C",
              "text": "GBDT"
            },
            {
              "key": "D",
              "text": "Stacking"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "GBDT 每轮训练新的弱学习器去拟合当前模型的残差（负梯度），逐步提升模型性能；AdaBoost 通过调整样本权重训练，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s025",
          "section": "第六章",
          "number": 25,
          "type": "single",
          "stem": "Bagging方法的主要目的是什么?",
          "options": [
            {
              "key": "A",
              "text": "降低模型的偏差"
            },
            {
              "key": "B",
              "text": "降低模型的方差"
            },
            {
              "key": "C",
              "text": "提高模型的解释性"
            },
            {
              "key": "D",
              "text": "减少训练时间"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "Bagging 并行训练多个基学习器并平均或投票，主要降低模型方差、抑制过拟合；降低偏差主要是 Boosting 的作用，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s026",
          "section": "第七章",
          "number": 26,
          "type": "single",
          "stem": "贝叶斯信念网络由两部分组成，分别是有向无环图和（ ）。",
          "options": [
            {
              "key": "A",
              "text": "条件概率"
            },
            {
              "key": "B",
              "text": "先验概率"
            },
            {
              "key": "C",
              "text": "后验概率"
            },
            {
              "key": "D",
              "text": "条件概率表"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "贝叶斯信念网络由表示变量及依赖关系的有向无环图和描述条件概率分布的条件概率表组成，故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s027",
          "section": "第七章",
          "number": 27,
          "type": "single",
          "stem": "以下有关朴素贝叶斯分类算法的叙述，正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "朴素贝叶斯分类算法基于描述属性是相关的假设"
            },
            {
              "key": "B",
              "text": "朴素贝叶斯分类算法是一种基于概率的分类算法"
            },
            {
              "key": "C",
              "text": "朴素贝叶斯分类算法是一种无监督的学习方法"
            },
            {
              "key": "D",
              "text": "以上都不对"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "朴素贝叶斯以贝叶斯定理为基础，是在属性条件独立假设下进行概率分类的有监督算法：A 错在“相关假设”，C 错在“无监督”，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s028",
          "section": "第七章",
          "number": 28,
          "type": "single",
          "stem": "以下有关TAN贝叶斯分类算法的叙述，正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "TAN贝叶斯分类算法允许输出变量节点与某些输入变量节点无有向边相连"
            },
            {
              "key": "B",
              "text": "TAN贝叶斯分类算法允许输入变量间存在相关性"
            },
            {
              "key": "C",
              "text": "TAN贝叶斯分类算法允许输入变量节点存在2个以上父节点"
            },
            {
              "key": "D",
              "text": "以上都对"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "TAN 用树结构描述输入属性之间的依赖，允许输入变量间存在相关性；类变量与所有属性相连，每个属性除类变量外最多只有一个属性父节点，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s029",
          "section": "第七章",
          "number": 29,
          "type": "single",
          "stem": "在TAN贝叶斯分类模型中，最大权重跨度树是用于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "选择最佳的分类特征"
            },
            {
              "key": "B",
              "text": "最小化决策树的深度"
            },
            {
              "key": "C",
              "text": "确定属性之间的依赖结构"
            },
            {
              "key": "D",
              "text": "计算每个节点的熵"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "TAN 以条件互信息为边权构造最大权重生成树，用来确定输入属性之间的依赖结构，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s030",
          "section": "第八章",
          "number": 30,
          "type": "single",
          "stem": "以下关于前馈神经网络的叙述中正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "前馈神经网络只有输入层和输出层"
            },
            {
              "key": "B",
              "text": "前馈神经网络中每一层只接受来自前一层单元的输入"
            },
            {
              "key": "C",
              "text": "前馈神经网络中存在反馈"
            },
            {
              "key": "D",
              "text": "以上都是正确的"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "前馈神经网络中信号单向从输入层经隐藏层传到输出层，每层只接收前一层的输出，不存在反馈连接，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s031",
          "section": "第八章",
          "number": 31,
          "type": "single",
          "stem": "以下关于神经网络的描述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "神经网络中，隐藏层的神经元的个数可以通过网络学习获得"
            },
            {
              "key": "B",
              "text": "神经网络中，同一层节点必须相互独立"
            },
            {
              "key": "C",
              "text": "基于BP算法的前馈神经网络由于误差信号的反向传递过程，所以存在反馈"
            },
            {
              "key": "D",
              "text": "以上都不对"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "隐藏层神经元个数是需人工设定的超参数；同一层节点共同提取特征并非必须相互独立；误差反向传播只是训练算法，不使前馈网络变成反馈网络，因此 A、B、C 都不对，选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s032",
          "section": "第八章",
          "number": 32,
          "type": "single",
          "stem": "BP神经网络，利用梯度下降法，在计算时，取，以下描述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "η是学习率，一般取值在0〜1之间"
            },
            {
              "key": "B",
              "text": "η是学习率，取值越大，调整得越快，所以越大越好"
            },
            {
              "key": "C",
              "text": "η是学习率，取值越小，越不容易错过极小点，所以越小越好"
            },
            {
              "key": "D",
              "text": "在梯度下降中，沿着梯度的方向调整，可以使误差函数最快达到极小点"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "η 是学习率，控制每次权重更新的步长，一般取 0～1 之间的小值；过大会振荡甚至发散，过小收敛慢，且梯度下降应沿负梯度方向调整，故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s033",
          "section": "第八章",
          "number": 33,
          "type": "single",
          "stem": "神经网络中的误差反向传播算法用于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "初始化网络权重"
            },
            {
              "key": "B",
              "text": "调整网络结构"
            },
            {
              "key": "C",
              "text": "更新网络权重和偏置"
            },
            {
              "key": "D",
              "text": "选择激活函数"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "误差反向传播算法把输出误差逐层反传，利用链式法则计算梯度，用于更新网络权重和偏置，故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-s034",
          "section": "第八章",
          "number": 34,
          "type": "single",
          "stem": "一个人工神经元，有3个输入变量，其值分别为0.6，0.5，0.2，每个变量的权重分别为0.25，0.6，0.15，偏置为0.1，如采用Sigmoid激活函数，则其输出为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "0.3589"
            },
            {
              "key": "B",
              "text": "0.6411"
            },
            {
              "key": "C",
              "text": "0.4061"
            },
            {
              "key": "D",
              "text": "0.5939"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "净输入 z=0.6×0.25+0.5×0.6+0.2×0.15+0.1=0.58，经 Sigmoid 激活后输出 1/(1+e^(-0.58))≈0.6411，故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j001",
          "section": "第一章",
          "number": 1,
          "type": "judge",
          "stem": "从系统设计看，遵循 Fayyad 标准的数据挖掘过程模型始于商业理解，终于知识发现。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。Fayyad 过程模型从数据出发、以知识发现结束；从商业理解开始的模型是 CRISP-DM。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j002",
          "section": "第一章",
          "number": 2,
          "type": "judge",
          "stem": "监督学习需要标注数据，而无监督学习不需要标注数据。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。监督学习利用带标签样本学习输入到输出的映射，无监督学习只使用无标签数据发现结构。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j003",
          "section": "第一章",
          "number": 3,
          "type": "judge",
          "stem": "数据挖掘和机器学习的目标完全相同。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。数据挖掘侧重从数据中发现有用模式与知识，机器学习侧重构建具有泛化能力的学习模型，二者目标有交集但并不完全相同。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j004",
          "section": "第一章",
          "number": 4,
          "type": "judge",
          "stem": "跨行业数据挖掘标准过程模型CRISP-DM是线性的，各个阶段必须严格按顺序执行。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。CRISP-DM 各阶段之间可以循环和回溯，并非线性地严格按顺序执行一次。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j005",
          "section": "第一章",
          "number": 5,
          "type": "judge",
          "stem": "基于技术角度划分的第二代数据挖掘系统实现了与预言模型系统集成，并支持半结构化数据和Web数据。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。与预言模型系统集成并支持半结构化数据和 Web 数据是更高级（第三代）数据挖掘系统的特征，不是第二代。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j006",
          "section": "第二章",
          "number": 6,
          "type": "judge",
          "stem": "键值数据库不允许键的内容有实际意义，所以键不具有信息记录的作用。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。键值数据库的键可以包含有业务含义的信息并用于查询，只是数据访问主要依靠键定位值。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j007",
          "section": "第二章",
          "number": 7,
          "type": "judge",
          "stem": "列族数据库以列为单位存储，列无须预先定义，可随时增加。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。列族数据库按列族存储，列无须预先定义，可以根据需要随时增加。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j008",
          "section": "第二章",
          "number": 8,
          "type": "judge",
          "stem": "技术元数据主要为数据仓库的最终用户服务，使不懂计算机技术的业务人员能够正确、有效地使用数据仓库中的数据进行分析。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。技术元数据主要面向数据仓库的开发和管理人员；服务于最终用户的是业务元数据。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j009",
          "section": "第二章",
          "number": 9,
          "type": "judge",
          "stem": "数据仓库中，数据越详细，其粒度级别越低；数据越综合，其粒度级别也越高。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。粒度越细（级别越低）数据越详细；经过汇总后数据越综合，粒度级别越高。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j010",
          "section": "第二章",
          "number": 10,
          "type": "judge",
          "stem": "图数据库中标签用于对节点进行分组，一个节点只允许有一个标签。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。图数据库中的标签用于对节点分组，但一个节点可以拥有多个标签，不是只能有一个。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j011",
          "section": "第三章",
          "number": 11,
          "type": "judge",
          "stem": "对于不平衡数据，使用欠采样可以增加少数类样本的数量，以达到平衡的要求。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。欠采样通过减少多数类样本数量来平衡数据；增加少数类样本数量的是过采样。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j012",
          "section": "第三章",
          "number": 12,
          "type": "judge",
          "stem": "等深分箱法是指每个箱子具有相同的区间范围。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。等深分箱要求每个箱内的样本数量大致相同；各箱区间范围相同是等宽分箱法的特点。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j013",
          "section": "第三章",
          "number": 13,
          "type": "judge",
          "stem": "在数据预处理中，只要是异常数据，都应该将其去除。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。异常值可能是测量错误，也可能是真实的极端情况，应先分析原因，再决定删除、修正或保留。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j014",
          "section": "第三章",
          "number": 14,
          "type": "judge",
          "stem": "聚集主要指对数据进行不同维度的汇总，使用聚集后高粒度的值代替原始值，可实现数值归约的目的。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。聚集对数据进行汇总，用更综合的统计值代替原始细节数据，能够减少数据量并实现数值归约。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j015",
          "section": "第四章",
          "number": 15,
          "type": "judge",
          "stem": "如果{打印机、水笔、移动硬盘}是频繁项集，则{打印机、移动硬盘}一定是频繁项集。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。频繁项集的所有非空子集也一定是频繁项集，这来自支持度的反单调性（先验性质）。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j016",
          "section": "第四章",
          "number": 16,
          "type": "judge",
          "stem": "频繁项集是满足最小支持度阈值和最小置信度阈值的项集。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。频繁项集只需满足最小支持度阈值；最小置信度阈值用于筛选关联规则，两者不能混为一谈。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j017",
          "section": "第四章",
          "number": 17,
          "type": "judge",
          "stem": "如果一个项集不是频繁的，则它的所有超集也一定不是频繁的。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。项集的支持度不小于其超集的支持度；非频繁项集的超集支持度更低，也一定不是频繁项集。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j018",
          "section": "第四章",
          "number": 18,
          "type": "judge",
          "stem": "如果一条关联规则的置信度为100%，则该规则的前项和后项在数据集中总是同时出现。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。置信度为 100% 表示所有包含前项的记录都包含后项，即前项出现时后项必然同时出现（不要求反方向成立）。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j019",
          "section": "第五章",
          "number": 19,
          "type": "judge",
          "stem": "事件发生的可能性越大，其所包含的信息量也越大。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。信息量 I=−log₂(p)，事件发生的概率越大，包含的信息量越小；必然事件的信息量为 0。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j020",
          "section": "第五章",
          "number": 20,
          "type": "judge",
          "stem": "C5.0决策树算法剪枝方法中，节点错误率是使用该节点错误率区间估计的下限来代替点估计错误率。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。C5.0（C4.5）的悲观剪枝使用节点错误率置信区间的上限代替点估计，而不是下限。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j021",
          "section": "第五章",
          "number": 21,
          "type": "judge",
          "stem": "CART分类树使用基尼指数衡量数据集中各类别分布的不均匀程度，值越接近1，表示数据集越不纯。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。基尼指数越大表示类别分布越不纯，CART 分类树以基尼指数最小作为划分准则。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j022",
          "section": "第五章",
          "number": 22,
          "type": "judge",
          "stem": "如果一个决策树模型在训练集上表现良好，但在测试集上表现不佳，则可能出现了欠拟合。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。训练集表现好而测试集表现明显变差，说明模型泛化能力差，通常属于过拟合；欠拟合在训练集上表现也差。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j023",
          "section": "第六章",
          "number": 23,
          "type": "judge",
          "stem": "方差(Variance)指的是学习器的预测结果与真实数据之间差异的期望值，评判的是模型的准确性。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。预测结果与真实值差异的期望描述的是偏差；方差衡量不同训练集上预测结果的波动，反映模型稳定性。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j024",
          "section": "第六章",
          "number": 24,
          "type": "judge",
          "stem": "在分类问题中，Bagging法通常使用多数投票法来决定最终的类別。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。Bagging 在分类任务中对各基分类器的预测结果采用多数投票法得到最终输出。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j025",
          "section": "第六章",
          "number": 25,
          "type": "judge",
          "stem": "Stacking方法通过训练一个元学习器来结合多个基学习器的预测结果。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。Stacking 通过训练一个元学习器，把多个基学习器的预测结果组合起来，得到最终预测。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j026",
          "section": "第六章",
          "number": 26,
          "type": "judge",
          "stem": "随机森林中的每棵决策树都是独立训练的，彼此之间没有依赖关系。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。随机森林中的每棵决策树基于自助采样和随机特征子集独立并行训练，树与树之间没有依赖关系。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j027",
          "section": "第六章",
          "number": 27,
          "type": "judge",
          "stem": "AdaBoost和GBDT都是基于Bagging的集成学习方法。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。AdaBoost 和 GBDT 都属于 Boosting 集成方法；Bagging 的代表是随机森林。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j028",
          "section": "第七章",
          "number": 28,
          "type": "judge",
          "stem": "朴素贝叶斯算法是一种精确的分类算法。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。朴素贝叶斯依赖属性条件独立假设，该假设现实中往往不成立，因此它不是精确的分类算法。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j029",
          "section": "第七章",
          "number": 29,
          "type": "judge",
          "stem": "贝叶斯信念网络图中，每个节点代表一个随机变量，每条有向边表示变量之间的依赖关系。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。贝叶斯信念网络用节点表示随机变量，用有向边表示变量之间的依赖关系。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j030",
          "section": "第七章",
          "number": 30,
          "type": "judge",
          "stem": "贝叶斯网络是一种无向图模型。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。贝叶斯网络是有向无环图模型；无向图模型是马尔可夫随机场等，不是贝叶斯网络。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j031",
          "section": "第七章",
          "number": 31,
          "type": "judge",
          "stem": "贝叶斯信念网络中条件概率表把各节点和它的直接父节点关联起来。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。条件概率表描述每个节点在其直接父节点取值组合下的条件概率分布，把节点与直接父节点关联起来。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j032",
          "section": "第七章",
          "number": 32,
          "type": "judge",
          "stem": "TAN贝叶斯算法是基于描述属性独立性假设前提。",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。TAN 用树结构放宽了朴素贝叶斯的属性条件独立假设，允许输入属性之间存在依赖关系。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j033",
          "section": "第八章",
          "number": 33,
          "type": "judge",
          "stem": "BP反向传播网络是一种反馈式神经网络。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。BP 网络通常指采用误差反向传播训练的前馈神经网络，工作信号前向传递，网络结构没有反馈连接。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j034",
          "section": "第八章",
          "number": 34,
          "type": "judge",
          "stem": "基于BP算法的前馈神经网络在工作信号正向传递过程中，网络连接权值会发生变化。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。前馈神经网络在正向传播时只计算各层输出和误差，连接权值保持不变；权值更新发生在误差反向传播阶段。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j035",
          "section": "第八章",
          "number": 35,
          "type": "judge",
          "stem": "卷积神经网络中，池化层实际上在卷积层的基础上又进行了一次特征提取。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。池化层对卷积层输出的特征图进行下采样和统计，进一步压缩特征、保留主要信息，相当于又一次特征提取。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j036",
          "section": "第八章",
          "number": 36,
          "type": "judge",
          "stem": "使用ReLU激活函数可以在一定程度上缓解梯度消失问题。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "√"
          ],
          "explanation": "正确。ReLU 在正区间的导数为 1，可以缓解 Sigmoid 等激活函数在深层网络中造成的梯度消失问题。",
          "explanationAdjusted": false
        },
        {
          "id": "dm-j037",
          "section": "第八章",
          "number": 37,
          "type": "judge",
          "stem": "全连接层(Fully Connected Layer)在 CNN 中主要用于特征提取。（ ）",
          "options": [
            {
              "key": "√",
              "text": "正确"
            },
            {
              "key": "×",
              "text": "错误"
            }
          ],
          "answer": [
            "×"
          ],
          "explanation": "错误。CNN 的卷积层和池化层负责特征提取，全连接层通常位于末端，主要用于把特征映射到分类或回归输出。",
          "explanationAdjusted": false
        }
      ]
    },
    "subjective": {
      "total": 52,
      "typeOrder": [
        "short"
      ],
      "typeLabels": {
        "term": "名词解释",
        "short": "简答题"
      },
      "typeCounts": {
        "term": 0,
        "short": 52
      },
      "sections": [
        {
          "name": "第一章",
          "count": 9
        },
        {
          "name": "第二章",
          "count": 7
        },
        {
          "name": "第三章",
          "count": 11
        },
        {
          "name": "第四章",
          "count": 3
        },
        {
          "name": "第五章",
          "count": 5
        },
        {
          "name": "第六章",
          "count": 5
        },
        {
          "name": "第七章",
          "count": 4
        },
        {
          "name": "第八章",
          "count": 8
        }
      ],
      "items": [
        {
          "id": "dm-short001",
          "section": "第一章",
          "number": 1,
          "type": "short",
          "question": "什么是数据挖掘?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据挖掘是从大量的、不完全的、有噪声的、模糊的、随机的数据中，提取隐含在其中的、有效的、新颖的、潜在有用的并且最终可理解的模式的非平凡过程。"
            }
          ]
        },
        {
          "id": "dm-short002",
          "section": "第一章",
          "number": 2,
          "type": "short",
          "question": "简述第四代数据挖掘系统的特点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "第四代数据挖掘系统旨在挖掘嵌入式系统、移动系统及各种普适计算设备产生的各种类型数据。以智能化、自动化、实时化为核心，结合大数据、云计算和 AI 技术，显著提升了数据挖掘的效率和实用性。物联网的不断发展，云计算、雾计算技术的广泛应用，将会进一步推动第四代数据挖掘系统的研究与发展。"
            }
          ]
        },
        {
          "id": "dm-short003",
          "section": "第一章",
          "number": 3,
          "type": "short",
          "question": "什么是云计算?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "云计算不仅是技术，更是一种全新的商业服务模式。云计算服务，以云资源为实现基础，以云计算技术为实现保障，以低成本、按需付费的形式，向用户提供软(硬)件基础设施、计算平台和软件服务，使用户在无基础投入的前提下直接实现数据的存储、管理和分析，也可利用提供的云服务平台创建和开发应用程序，或直接使用云服务平台提供的各类服务软件。"
            }
          ]
        },
        {
          "id": "dm-short004",
          "section": "第一章",
          "number": 4,
          "type": "short",
          "question": "什么是大数据?如何理解大数据被认为是下一个社会发展阶段的石油和金矿。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "大数据是超出了典型(传统、常用)硬件环境和软件工具收集、存储、管理和分析能力的数据集。大数据“4V”特征：数据量大(Volume)、产生的速度快(Velocity)、形式多样(Variety)、价值密度低但价值量大(Value)。各个国家把大数据当作一种全新的社会资源，并把大数据产业的发展提升到国家战略发展的高度。类比于石油资源，从石油的勘探、开采、运输、提炼到石油产品的生产与销售等多个环节形成了石油产业，对于大数据的生产、采集、传输、存储、分析及应用则形成了大数据产业。物理的网络(物体的流动)、交易网络、社交网络产生的大数据的流动、融合、分析及应用，会产生无限的可能，从而改变我们的生产方式与生活方式。"
            }
          ]
        },
        {
          "id": "dm-short005",
          "section": "第一章",
          "number": 5,
          "type": "short",
          "question": "什么是多模态数据挖掘?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "多模态数据挖掘是指从多种类型的数据(如文本、图像、音频、视频等)中提取有价值的信息和知识，以提高数据挖掘的有效性和应用范围。随着多媒体数据的快速增长，多模态数据挖掘成为数据挖掘领域的一个重要研究方向。多模态数据挖掘涉及多个核心技术，主要包括多模态数据表示、多模态数据融合、跨模态对齐(时间对齐、语义对齐等)、多模态数据挖掘模型(如 CNN+LSTM：用于视频+音频分析)等。"
            }
          ]
        },
        {
          "id": "dm-short006",
          "section": "第一章",
          "number": 6,
          "type": "short",
          "question": "请分析说明 Fayyad 过程模型。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Fayyad 等将知识发现过程定义为：从数据中鉴别出有效模式的非平凡过程，该模式是新颖的、可能有用的和最终可理解的。Fayyad 过程模型包括数据选择(data selection)、数据预处理(data preprocessing)、数据转换(data transformation)、数据挖掘(data mining)、模式解释与评价(pattern interpretation)。这个过程包括了数据挖掘过程中必要的各个处理阶段，并且也形成了一个可以根据各个处理阶段的结果来决定是否返回以前的阶段进行再处理的闭环过程。但是，Fayyad 过程模型从数据入手，到知识结束，过多地偏重于从技术的角度来理解数据挖掘过程，缺乏应用层面的体现，如商业问题的分析、知识的使用等。"
            }
          ]
        },
        {
          "id": "dm-short007",
          "section": "第一章",
          "number": 7,
          "type": "short",
          "question": "请分析说明 CRISP-DM 过程模型。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "CRISP-DM(cross-industry standard process for data mining，即跨行业数据挖掘过程标准)强调，数据挖掘不单是数据的组织或者呈现，也不仅是数据分析和统计建模，而是一个从理解业务需求、寻求解决方案到接受实践检验的完整过程。CRISP-DM 过程模型包括商业理解(business understanding)、数据理解(data understanding)、数据准备(data preparation)、建模(modeling)、评价(evaluation)和部署(deployment)六个阶段。如下图所示："
            },
            {
              "type": "image",
              "src": "assets/dm/dm-short007-answer-1.png",
              "alt": "数据挖掘与机器学习 第一章 第 7 题参考答案配图",
              "width": 454,
              "height": 392
            },
            {
              "type": "text",
              "text": "外圈形象地表达了数据挖掘过程的循环特性。一个数据挖掘项目并不是一次部署完就结束，在挖掘的过程中或部署过程中获得的经验可能会触发新的商业问题。后续的挖掘过程将从前一次的经验中受益。内部的箭头表示阶段之间最重要和最频繁发生的关联关系。阶段间的顺序不是严格不变的，可以根据具体的任务需要进行来回选择。(每一阶段的具体内容请参考教材)"
            }
          ]
        },
        {
          "id": "dm-short008",
          "section": "第一章",
          "number": 8,
          "type": "short",
          "question": "数据挖掘的功能有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "常见的数据挖掘功能可以概括为六个方面：数据描述、聚类、偏差检测(异常检测)、关联分析、预测和分类。"
            }
          ]
        },
        {
          "id": "dm-short009",
          "section": "第一章",
          "number": 9,
          "type": "short",
          "question": "什么是机器学习?按学习方式不同，机器学习可以分成哪几种?分别具有什么特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "机器学习是指计算机利用各种学习算法，从输入的数据中学习，识别复杂的模式，从而作出智能的决断。机器学习的基础是数据，核心是各种学习算法，只有通过这些算法，机器才能识别分析这些数据，获得知识，从而不断提升自身性能。机器学习的算法很多，根据学习方式不同，可以分为有监督学习(supervised learning)、无监督学习(unsupervised learning)、半监督学习(semi-supervised learning)和强化学习(reinforcement learning)。用于有监督学习训练的数据集包含输入(特征)和输出(目标)，也称为有标记的数据集。用于无监督学习训练的数据集只包含输入(特征)，而没有输出(目标)，也称为无标记数据集。有两个数据集用于半监督学习，一个为有标记的数据集，一个为无标记的数据集，通常无标记数据集的数据量要远远大于有标记数据集的数据量。一般而言，半监督学习侧重于在有标记数据集中加入无标记数据来增强学习效果，适用于现实场景中获取标注数据成本高，但未标注数据丰富的情况。强化学习是智能体(agent)在尝试的过程中学习在特定的环境下选择哪种行动可以得到最大的回报。"
            }
          ]
        },
        {
          "id": "dm-short010",
          "section": "第二章",
          "number": 10,
          "type": "short",
          "question": "从数据形态看，数据可以分为哪些类型，各有什么特征?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据按存在形态可以分为结构化数据、半结构化数据和非结构化数据三种。结构化数据指可以按特定的数据结构来表示的数据，主要指存储在关系型数据库或数据仓库中的数据。这类数据由二维表结构来表示，以行为单位，一行数据表示一个实体的信息，每一行数据的属性(列)是相同的，每一列数据不可以再细分且数据类型相同。半结构化数据介于完全结构化数据和完全无结构化数据之间。它具有结构化的特点，包含某些标记，可以用来分隔语义元素，以及对记录和字段进行分层，所以不能简单地将它组织成一个文件按照非结构化数据处理；但因为结构会变化，所以也不能使用关系型数据库或其他数据库二维表的形式来表示。非结构化数据是指结构不规则或不完整，没有预定义的数据模型，不方便用二维逻辑表结构来表示的数据，包括文本、图像、音频、视频等。"
            }
          ]
        },
        {
          "id": "dm-short011",
          "section": "第二章",
          "number": 11,
          "type": "short",
          "question": "从数据所处的环境看，数据可以分为哪些类型?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "根据数据所处的环境，可以把数据分为三种类型：生产数据、原始数据和分析数据。生产数据存在于生产环境，是生产应用系统实时运行所产生的数据；分析数据是对原始数据经过 ETL 过程等优化后存放于数据分析环境的数据；原始数据既不属于生产环境，也不属于分析环境，是一种从生产环境解耦的过渡形态的数据。"
            }
          ]
        },
        {
          "id": "dm-short012",
          "section": "第二章",
          "number": 12,
          "type": "short",
          "question": "请分析关系型数据库的特点、优点及其局限性。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "参考教材 2.2。"
            }
          ]
        },
        {
          "id": "dm-short013",
          "section": "第二章",
          "number": 13,
          "type": "short",
          "question": "传统数据仓库有哪些主要特征?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "传统数据仓库(traditional data warehouse)是基于关系型数据库管理系统(RDBMS)构建的，用于整合、存储和分析来自不同数据源的大规模历史数据的系统。其拥有以下四个特点："
            },
            {
              "type": "text",
              "text": "(1) 数据仓库的数据是面向主题的；"
            },
            {
              "type": "text",
              "text": "(2) 数据仓库的数据是集成的；"
            },
            {
              "type": "text",
              "text": "(3) 数据仓库的数据是随时间变化的；"
            },
            {
              "type": "text",
              "text": "(4) 数据仓库的数据是非易失的。"
            }
          ]
        },
        {
          "id": "dm-short014",
          "section": "第二章",
          "number": 14,
          "type": "short",
          "question": "请分析星形模型、雪花模型和星座模型的异同。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 同：都符合数据仓库的四大特点，都包含事实表和维表。"
            },
            {
              "type": "text",
              "text": "(2) 异：星形模型通常包括一个大的高度规范化的事实表和多个允许非规范化的维表。以事实表为核心，维度表只与事实表关联，维度表之间没有联系。雪花模型是对星形模型的扩展，每一个维表都可以连接多个详细类别表，使星形模型中非规范化的维表进一步规范化。一般一个星形模型或一个雪花模型对应一个主题，它们都有多个维表，但是只有一个事实表。在一个多主题的数据仓库中，存在多个事实表共享某一个或多个维表的情况，就形成星座模型。"
            }
          ]
        },
        {
          "id": "dm-short015",
          "section": "第二章",
          "number": 15,
          "type": "short",
          "question": "目前流行的 NoSQL 数据库有哪几种模式?各有什么特点?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "NoSQL 即 Not Only SQL，是对非关系型数据库的泛称。NoSQL 没有采用统一的技术标准来定义和操作数据库，以分布式的数据处理技术为主。从数据存储类型看，目前流行的 NoSQL 数据库主要为键值数据库、文档数据库、列族数据库和图数据库 4 种模式。特点请参考教材 2.4 相应章节。"
            }
          ]
        },
        {
          "id": "dm-short016",
          "section": "第二章",
          "number": 16,
          "type": "short",
          "question": "简述大数据平台的核心组件及其功能。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "大数据平台是一个用于采集、存储、处理、分析和管理海量数据的技术架构和工具集合。它通过分布式存储、分布式计算等，提供批量处理(batch processing)和实时处理(stream processing)的能力，帮助企业或机构挖掘数据价值，实现高效计算、实时分析和智能决策。"
            },
            {
              "type": "text",
              "text": "当下大数据平台中数据采集层、数据存储层及数据处理与分析层的核心组件及其功能请参考教材 2.5 相应章节。(略)"
            }
          ]
        },
        {
          "id": "dm-short017",
          "section": "第三章",
          "number": 17,
          "type": "short",
          "question": "对于格式化数据而言，原始数据一般会存在哪些问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "对于格式化数据而言，原始数据一般存在以下问题：数据缺失；数据异常；数据重复；数据不一致；数据高维性及数据不平衡等。"
            }
          ]
        },
        {
          "id": "dm-short018",
          "section": "第三章",
          "number": 18,
          "type": "short",
          "question": "数据预处理与特征工程的主要任务可以概括为哪几个方面，每个方面主要解决什么问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据预处理的主要任务可以概括为四个方面：数据清洗；数据集成与平衡；特征构造与变换；数据归约。数据清洗主要处理的是每个数据源中的数据缺失、数据异常和数据重复的问题。数据集成主要处理的是多数据源集成时数据不一致和数据冗余的问题，从而实现多个数据源数据的一致化，并通过相关分析等去除冗余属性；数据平衡是分类任务中的重要环节，使用合适的方法处理好不平衡数据，使训练集中各个类别的样本数量大致相同或保持一定的比例关系，从而提升模型对少数类的识别能力。特征构造与变换是特征工程中的重要步骤，旨在通过对原始数据的加工和处理，生成更具代表性和区分能力的特征，从而提升模型的性能和泛化能力。数据归约即数据缩减，对于格式化数据而言，主要指数据行(记录)的缩减、列(属性)的缩减及数值的归约。"
            }
          ]
        },
        {
          "id": "dm-short019",
          "section": "第三章",
          "number": 19,
          "type": "short",
          "question": "缺失数据处理的指导性思想是什么?常用的填充方法有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "缺失数据处理的指导性思想是首先分析需不需要填补或能不能填补，然后在确认需要且可填补的情况下，结合数据特点选择合适的方法进行填补。常用的缺失数据填充方法可归纳为以下几个方面：(1) 使用一个固定的值填充缺失值；(2) 使用属性平均值填充缺失值；(3) 使用同一类别的均值填充缺失值；(4) 使用成数推导值填充缺失值；(5) 使用前向/后向值填充缺失值；(6) 使用最可能的值填充缺失值。"
            }
          ]
        },
        {
          "id": "dm-short020",
          "section": "第三章",
          "number": 20,
          "type": "short",
          "question": "如何处理异常数据?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "首先使用一定的方法（如对于结构化数据，常用的方法有：可视化方法、置信区间检验方法、箱型图分析法、基于距离的方法和基于聚类的方法等）找出异常数据；然后判断找出的异常是错误导致的还是事物、现象的异常但真实地发展变化，若是错误导致的，则可将孤立点视为噪声或异常而丢弃，或者运用数据平滑技术按数据分布特征修匀数据，或者寻找不受异常点影响的健壮性建模方法。若为后一类情况，则可以寻找原因，进一步挖掘出有意义的信息。"
            }
          ]
        },
        {
          "id": "dm-short021",
          "section": "第三章",
          "number": 21,
          "type": "short",
          "question": "数据集成主要考虑哪些问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "针对格式化数据，数据集成主要考虑模式匹配及数值一致化和删除冗余数据两个方面问题。模式匹配及数值一致化主要解决的是不同数据源中行和列的识别与匹配及一致化属性值的计算方法、计量单位、空间范围和时间范围等方面。冗余是指存在重复的信息。最明显的冗余是数据中存在两个或多个重复的记录，或者是同一个属性多次出现，或某个属性和其他属性具有明显的相关性。这类冗余较为容易发现，可以直接删除。而有些冗余比较隐蔽，我们可以使用相关分析加以判别。"
            }
          ]
        },
        {
          "id": "dm-short022",
          "section": "第三章",
          "number": 22,
          "type": "short",
          "question": "什么是不平衡数据?对于不平衡数据，常用的处理方法是什么?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据不平衡指的是原始数据中不同类别的样本量差异非常大，主要出现在与分类相关的挖掘任务中。对于不平衡数据，常用的处理方法有：通过过采样或欠采样解决不平衡；通过集成方法解决不平衡；通过调整模型类别权重解决不平衡，这种方法不需要对样本本身做处理，只需要在计算和建模过程中，针对不同类别调整其权重进行平衡化处理。"
            }
          ]
        },
        {
          "id": "dm-short023",
          "section": "第三章",
          "number": 23,
          "type": "short",
          "question": "什么是分箱?分箱常用的方法有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "分箱是一种将连续型变量转换成序数变量或者类别变量的技术。分箱可分为无指导的简单分箱和有指导的信息分箱。无指导的简单分箱常用的有等宽分箱法和等深分箱法等。有指导的信息分箱常用的如最小熵分箱法等。"
            }
          ]
        },
        {
          "id": "dm-short024",
          "section": "第三章",
          "number": 24,
          "type": "short",
          "question": "常见的特征构造与特征转换的方法有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "特征构造的方法主要包括：基于领域知识的特征构造；特征交互和多项式特征；时间序列的特征构造。特征转换的方法主要包括：定性数据数值化；定量数据离散化；定量数据规范化。"
            }
          ]
        },
        {
          "id": "dm-short025",
          "section": "第三章",
          "number": 25,
          "type": "short",
          "question": "时间序列数据中，如何进行特征构造?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "时间序列的特征构造的目标是从时间序列数据中提取那些能揭示趋势、周期性、季节性或其他隐藏模式的特征，以帮助模型更好地捕捉数据的规律。常见的特征构造方法包括：(1) 时间戳相关特征: 通过提取时间戳信息，可以构造日期特征、时间特征、工作日/节假日特征等；(2) 滞后特征：指使用先前时间点的数据(如前一时刻、前几时刻的数据)作为当前时间点的特征，适用于那些具有时间依赖性或滞后效应的场景。包括滞后1期、滞后N期和季节性滞后等；(3) 滚动窗口特征：指通过在时间序列上滑动一个固定大小的窗口并计算窗口内的统计量，将其作为当前时间点的特征。包括滚动平均、滚动标准差、滚动最大值/最小值、滚动中位数和滚动总和等；(4) 扩展窗口特征：指从固定的起点开始，逐步扩展窗口大小，计算窗口内的基本统计量或其他特征，将其作为当前时间点的特征。包括基本统计量和其他特征。"
            }
          ]
        },
        {
          "id": "dm-short026",
          "section": "第三章",
          "number": 26,
          "type": "short",
          "question": "什么是数据归约?数据归约要注意哪些问题?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "数据归约即数据缩减，对于格式化数据而言，主要指数据行(记录)的缩减、列(属性)的缩减及数值的归约。数据归约要注意以下两个问题：用于数据归约的时间应当小于在归约后的数据上挖掘节省的时间；归约后的数据集可以获得与原数据集相同或几乎相同的分析结果。"
            }
          ]
        },
        {
          "id": "dm-short027",
          "section": "第三章",
          "number": 27,
          "type": "short",
          "question": "属性归约常用的方法有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "首先可以对属性进行预处理，若存在数值型属性为常量或差异较小，属性值为空值，属性值呈现稀疏性，属性为单调类别变量这四类情况，可以考虑去掉该属性，以实现属性归约的目的；然后可以采用属性子集选择、主成分分析、聚类分析等方法进行属性选择，以实现属性归约的目的。(略)"
            }
          ]
        },
        {
          "id": "dm-short028",
          "section": "第四章",
          "number": 28,
          "type": "short",
          "question": "说明关联分析的基本过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "关联分析的第一步，就是根据最小支持度阈值，找出事务数据集中所有的频繁项集；第二步就是根据最小置信度阈值，产生强关联规则；最后，选取提升度大于1的强关联规则。"
            }
          ]
        },
        {
          "id": "dm-short029",
          "section": "第四章",
          "number": 29,
          "type": "short",
          "question": "解释 Apriori 算法如何应用 Apriori 性质提升寻找频繁项集的效率?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "Apriori 性质：若 L 是一个频繁项集，则 L 的每一个非空子集都是一个频繁项集。Apriori 性质的反单调性：如果一个项集不是频繁的，则它的所有超集也一定不是频繁的。(1) 通过剪枝减少候选项集：在每一轮迭代(例如从频繁 k-项集生成 k+1-候选项集时)，先检查候选项集的所有 k-子集是否都在频繁 k-项集中，若存在子集不频繁，直接剪枝该候选项集，无需计算其支持度。(2) 逐层搜索：从频繁 1-项集开始，逐步生成更高阶的候选项集(2-项集、3-项集等)，避免暴力枚举所有可能的项集组合。每一层仅基于上一层的频繁项集生成候选，大幅减少计算量。(3) 减少数据库扫描次数：通过频繁项集传递性，非频繁项集的超集不会被生成，因此无需在后续扫描中计算它们的支持度。"
            }
          ]
        },
        {
          "id": "dm-short030",
          "section": "第四章",
          "number": 30,
          "type": "short",
          "question": "在关联规则中，如果同时满足支持度和置信度阈值，是否可以保证该关联规则一定是有用的?请说明理由。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "在关联规则挖掘中，即使一条规则同时满足支持度和置信度的阈值，也不能保证该规则一定是有用的。支持度用于衡量规则的普遍性(数据集中出现的频率)，置信度用于衡量规则的可靠性，一条同时满足支持度和置信度阈值的规则，如果忽略了规则后项的支持度，则可能没有实际意义。所以，需要进一步结合规则的提升度来衡量，只有提升度大于 1 的强关联规则才有可能有用。具体适用性要结合领域知识判断。"
            }
          ]
        },
        {
          "id": "dm-short031",
          "section": "第五章",
          "number": 31,
          "type": "short",
          "question": "简述决策树构建的基本过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 决策树生长过程"
            },
            {
              "type": "text",
              "text": "第一，如何从众多的输入变量中选择一个当前最佳的分组变量; 第二，如何从选定的分组变量中找到最佳的分割点用于分支。"
            },
            {
              "type": "text",
              "text": "(2) 决策树的剪枝过程"
            },
            {
              "type": "text",
              "text": "主要分为预修剪和后修剪两种。预修剪技术主要用于限制树的完全生长，常用的方法有：第一，节点中的样本为同类或空时，停止生长；第二，指定节点样本量的最小值，当节点中样本量少于最小值时，停止生长；第三，指定树的深度，当树的深度达到指定值时，停止生长。后修剪技术是等待决策树充分生长后再根据一定的标准进行修剪，剪去不具有一般代表性的树枝。采用后剪枝技术的决策树算法，其剪枝的标准也不尽相同，最基本的标准，如可以使用错误率等。"
            }
          ]
        },
        {
          "id": "dm-short032",
          "section": "第五章",
          "number": 32,
          "type": "short",
          "question": "结合 ID3 算法的基本原理，分析其优缺点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "ID3 算法以信息增益为度量标准，用于决策树节点的属性选择，每次优先选取对分类提供信息量最多的属性，以构造一棵熵值下降最快的决策树，到叶子节点处的熵值为零，即每个叶子节点对应的实例集中的实例都属于同一类。算法逻辑简单，清晰直观，可解释性强，计算效率高，处理离散属性能力强。"
            },
            {
              "type": "text",
              "text": "ID3 算法只能处理离散型属性；ID3 算法通过信息增益的方式来选择最优划分属性，会使其倾向于选择取值类别多的属性；ID3 算法不能处理带有缺失值的数据集；ID3 算法没有考虑剪枝。"
            }
          ]
        },
        {
          "id": "dm-short033",
          "section": "第五章",
          "number": 33,
          "type": "short",
          "question": "分析 C5.0 算法较 ID3 算法做了哪些改进?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "C5.0 算法基于 ID3 算法所作的改进：集成了对连续属性的离散化，可以处理连续型变量；使用信息增益率来选择最优划分属性；增加了对缺失值的处理策略，遇到属性值有缺失，会将带有缺失值的样本临时剔除，并进行权重调整处理；使用悲观估计法对树进行剪枝，还可以结合损失代价。"
            }
          ]
        },
        {
          "id": "dm-short034",
          "section": "第五章",
          "number": 34,
          "type": "short",
          "question": "解释 CART 算法是如何工作的，它如何实现分类和回归问题。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 对任意样本集 S，在所有特征的所有可能切点上做一次“二分”；"
            },
            {
              "type": "text",
              "text": "(2) 用一个不纯度指标评估这次二分的效果，对于分类问题，不纯度指标用 Gini 指数，回归问题，用最小平方误差；"
            },
            {
              "type": "text",
              "text": "(3) 选出让不纯度下降最大的那组〈特征，阈值〉作为当前节点的分裂准则； (4) 递归地往下长，直到满足停止规则，对于分类问题，叶节点输出为到达该叶子的训练样本中数量最多的类别，回归问题，叶节点输出为该叶子内训练样本 y 的均值；"
            },
            {
              "type": "text",
              "text": "(5) 最后做剪枝。"
            }
          ]
        },
        {
          "id": "dm-short035",
          "section": "第五章",
          "number": 35,
          "type": "short",
          "question": "简述分类模型常用的评价指标。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 基于混淆矩阵的评价指标"
            },
            {
              "type": "table",
              "rows": [
                [
                  "实际 \\ 预测",
                  "预测为正",
                  "预测为负"
                ],
                [
                  "实际为正",
                  "TP",
                  "FN"
                ],
                [
                  "实际为负",
                  "FP",
                  "TN"
                ]
              ]
            },
            {
              "type": "text",
              "text": "准确率(Accuracy) =(TP+TN)/(TP+TN+FN+FP)；适用场景：类别均衡的二分类或多分类问题；局限：数据不平衡时失效。"
            },
            {
              "type": "text",
              "text": "精确率(Precision)= TP/(TP+FP)；适用场景：注重减少误报。"
            },
            {
              "type": "text",
              "text": "召回率(Recall/Sensitivity)= TP/(TP+FN)；适用场景：避免漏检。"
            },
            {
              "type": "text",
              "text": "F1 分数(F1-Score)= F1=2×Precision×Recall/(Precision+Recall)；适用场景：数据不平衡或需综合评估性能。"
            },
            {
              "type": "text",
              "text": "(2) ROC 曲线与 AUC 值 AUC 值为 ROC 曲线下的面积，值越接近 1 模型区分能力越强。"
            }
          ]
        },
        {
          "id": "dm-short036",
          "section": "第六章",
          "number": 36,
          "type": "short",
          "question": "列出集成学习的主要类型，并说明每种类型的特点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) Bagging 法"
            },
            {
              "type": "text",
              "text": "并行训练：基学习器独立训练，适合并行化；"
            },
            {
              "type": "text",
              "text": "减少方差：通过自助采样生成多个训练子集，降低模型对数据波动的敏感性。 投票/平均：分类任务采用投票法，回归任务采用平均法。"
            },
            {
              "type": "text",
              "text": "(2) Boosting 法"
            },
            {
              "type": "text",
              "text": "串行训练：基学习器按顺序训练，后续模型聚焦前序模型的错误样本。"
            },
            {
              "type": "text",
              "text": "减少偏差：通过迭代调整样本权重或损失函数，逐步优化模型。"
            },
            {
              "type": "text",
              "text": "加权结合：根据模型性能分配权重(如 AdaBoost)，或直接叠加(如 Gradient Boosting)。"
            },
            {
              "type": "text",
              "text": "(3) Stacking 法"
            },
            {
              "type": "text",
              "text": "分层训练："
            },
            {
              "type": "text",
              "text": "第一层：多个基学习器(可异构，如 SVM、决策树、KNN)独立训练。"
            },
            {
              "type": "text",
              "text": "第二层：用基学习器的输出作为新特征，训练元模型(Meta-Model，如逻辑回归)。 结合多样性：通过元模型学习如何最优组合基学习器的预测。"
            }
          ]
        },
        {
          "id": "dm-short037",
          "section": "第六章",
          "number": 37,
          "type": "short",
          "question": "说明随机森林的构建过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "当数据集包含 N 个样本和 M 个特征变量时，随机森林的构建过程描述如下： (1) 生成训练数据集对于每棵决策树，使用自助采样从原始数据集中有放回地随机抽取 N 个样本， 形成新的训练集。 (2) 特征选择对于每棵树的每个节点，从 M 个特征中随机选择 m 个特征，形成特征候选集。 (3) 构建决策树基于自助采样得到的样本集，从选定的 m 个特征中选择最佳分支变量与分裂点进行分裂，创建两个子节点。每个子节点的分裂过程可递归地进行，直到满足预设的停止条件。 (4) 集成多棵决策树重复步骤 1 到 3，构建全部的决策树(数量为 n_estimators)，每棵树的构建可并行进行，最终形成随机森林。 (5) 分类和回归"
            },
            {
              "type": "text",
              "text": "在分类问题中，对于每个样本，使用 n 棵树进行预测，然后通过多数投票的方式确定最终的类别。"
            },
            {
              "type": "text",
              "text": "在回归问题中，对于每个样本，使用 n 棵树给出预测值，然后计算这些预测值的平均值作为最终的预测结果。"
            }
          ]
        },
        {
          "id": "dm-short038",
          "section": "第六章",
          "number": 38,
          "type": "short",
          "question": "解释什么是随机森林中的 OOB(Out-Of-Bag)估计及其作用。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "由于随机森林使用自助采样来创建训练集，这意味着在每个训练数据集中， 大约有 36.8%的原始数据不会被选中(即留在“袋外”)，这些未被选中的数据构成了 OOB(Out-of-Bag)样本集。使用这些数据来评估模型的性能称为 OOB 估计。"
            },
            {
              "type": "text",
              "text": "作用："
            },
            {
              "type": "text",
              "text": "(1) 评估模型性能"
            },
            {
              "type": "text",
              "text": "通过比较 OOB 样本在随机森林中的预测结果和实际标签，可以估计模型的泛化误差。由于 OOB 样本是随机选择的，通常代表了整个数据集的分布，因此可以较好地估计模型的泛化性能。"
            },
            {
              "type": "text",
              "text": "(2) 特征重要性评估"
            },
            {
              "type": "text",
              "text": "通过随机置换 OOB 样本中的某个特征值，观察 OOB 误差的变化。若误差显著增加，说明该特征重要（因为模型依赖它进行正确预测）。"
            }
          ]
        },
        {
          "id": "dm-short039",
          "section": "第六章",
          "number": 39,
          "type": "short",
          "question": "简述 AdaBoost 二分类算法的基本原理。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "AdaBoost 是一种经典的集成学习算法，通过组合多个弱分类器构建强分类器，尤其适用于二分类问题。其核心思想是迭代调整样本权重，使后续模型更关注之前分类错误的样本。基本原理的逐步说明参考教材 6.3.1。"
            },
            {
              "type": "image",
              "src": "assets/dm/dm-short039-answer-1.png",
              "alt": "数据挖掘与机器学习 第六章 第 39 题参考答案配图",
              "width": 510,
              "height": 201
            }
          ]
        },
        {
          "id": "dm-short040",
          "section": "第六章",
          "number": 40,
          "type": "short",
          "question": "阐述 GBDT 回归算法的实现过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "假定训练数据集 T = {(x₁,y₁), (x₂,y₂), …, (x_N,y_N)}，其中 x_i ∈ X 表示样本空间，最大迭代次数为 M，损失函数为 L。GBDT 回归算法（y 为连续型变量）描述如下。"
            },
            {
              "type": "text",
              "text": "(1) 初始化弱学习器为常数："
            },
            {
              "type": "text",
              "text": "f_0(x) = argmin_c Σ_(i=1)^N L(y_i, c)"
            },
            {
              "type": "text",
              "text": "（平方损失下，c 取所有 y_i 的均值）"
            },
            {
              "type": "text",
              "text": "(2) 对于 m = 1, 2, …, M，迭代训练弱学习器："
            },
            {
              "type": "text",
              "text": "(a) 对样本 i = 1, 2, …, N，计算负梯度（残差近似）："
            },
            {
              "type": "text",
              "text": "r_(mi) = − [ ∂L(y_i, f(x_i)) / ∂f(x_i) ] 在 f(x)=f_(m−1)(x) 处的取值"
            },
            {
              "type": "text",
              "text": "(b) 利用 (x_i, r_(mi))，i = 1, 2, …, N，拟合一棵 CART 回归树，得到第 m 棵回归树，其对应的叶子节点区域为 R_(mj)，j = 1, 2, …, J。J 为回归树 m 的叶子节点的个数。"
            },
            {
              "type": "text",
              "text": "(c) 对叶子节点区域 R_(mj)，计算最佳拟合值："
            },
            {
              "type": "text",
              "text": "c_(mj) = argmin_c Σ_(x_i ∈ R_(mj)) L(y_i, f_(m−1)(x_i) + c)"
            },
            {
              "type": "text",
              "text": "(d) 更新强学习器："
            },
            {
              "type": "text",
              "text": "f_m(x) = f_(m−1)(x) + Σ_(j=1)^J c_(mj) · I(x ∈ R_(mj))"
            },
            {
              "type": "text",
              "text": "其中函数 I() 取值：如果样本落在了节点上，I = 1，否则 I = 0。"
            },
            {
              "type": "text",
              "text": "(3) 获得最终强学习器："
            },
            {
              "type": "text",
              "text": "f(x) = f_M(x) = Σ_(m=1)^M Σ_(j=1)^J c_(mj) · I(x ∈ R_(mj))"
            }
          ]
        },
        {
          "id": "dm-short041",
          "section": "第七章",
          "number": 41,
          "type": "short",
          "question": "简述贝叶斯分类的基本过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 贝叶斯网络结构学习与节点参数估计过程。在网络中存在许多变量的情况下，学习网络结构的过程会非常耗时。因此，通常会采取一些约束条件、启发式算法等方法来优化网络拓扑结构的搜索过程，从而使学习效率提高。"
            },
            {
              "type": "text",
              "text": "(2) 基于学习的网络结构与节点参数估计类条件概率，预测新样本的类别。"
            }
          ]
        },
        {
          "id": "dm-short042",
          "section": "第七章",
          "number": 42,
          "type": "short",
          "question": "阐述朴素贝叶斯分类原理。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "朴素贝叶斯分类假设输入变量之间条件独立，即假设所有特征在给定类别的条件下都是相互独立的，每个特征独立地对分类结果发生影响。"
            },
            {
              "type": "text",
              "text": "给定一个未知类别的样本 X，朴素贝叶斯分类将 X 划分到具有最大后验概率的类 Cᵢ 中，也就是把 X 预测为 Cᵢ 类，当且仅当：P(Cᵢ|X) > P(Cⱼ|X)，对任意 j ≠ i，j = 1, 2, …, m"
            },
            {
              "type": "text",
              "text": "根据贝叶斯定理："
            },
            {
              "type": "text",
              "text": "P(Cᵢ|X) = P(X|Cᵢ) · P(Cᵢ) / P(X)"
            },
            {
              "type": "text",
              "text": "由于 P(X) 对所有的类都是常数，只需求出分子部分 P(X|Cᵢ)·P(Cᵢ) 最大的值即可。"
            },
            {
              "type": "text",
              "text": "因为朴素贝叶斯假定了 X₁, X₂, …, Xₙ 之间互相条件独立，所以有："
            },
            {
              "type": "text",
              "text": "P(X|Cᵢ) = ∏(k=1 到 n) P(Xₖ|Cᵢ)"
            },
            {
              "type": "text",
              "text": "对于某个新样本 x，其描述属性为 {x₁, x₂, …, xₙ}，则可通过下式预测其所属类别，即把新样本预测为分子部分取值最大的类："
            },
            {
              "type": "text",
              "text": "C* = argmax(Cᵢ) [ P(Cᵢ) · ∏(k=1 到 n) P(xₖ|Cᵢ) ]"
            },
            {
              "type": "text",
              "text": "其中，P(Cᵢ) 是类先验概率，P(xₖ|Cᵢ) 是类条件概率。"
            }
          ]
        },
        {
          "id": "dm-short043",
          "section": "第七章",
          "number": 43,
          "type": "short",
          "question": "阐述 TAN 贝叶斯网络构建过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 计算所有输入变量对Xi和Xj的条件互信息。"
            },
            {
              "type": "text",
              "text": "I(Xᵢ; Xⱼ | Y) = Σ_(xᵢ,xⱼ,y) P(xᵢ, xⱼ, y) · log [ P(xᵢ, xⱼ | y) / ( P(xᵢ | y) · P(xⱼ | y) ) ]"
            },
            {
              "type": "text",
              "text": "(2) 依次找到与变量Xi具有最大条件互信息的变量Xj，并以无向边连接节点Xi和节点Xj，得到最大权重跨度树。"
            },
            {
              "type": "text",
              "text": "(3) 将无向边转为有向边。任选一个输入变量节点作为根节点，所有无向边改为有向边，方向朝外。"
            },
            {
              "type": "text",
              "text": "(4) 输出变量节点作为父节点与所有输入变量节点相连。"
            }
          ]
        },
        {
          "id": "dm-short044",
          "section": "第七章",
          "number": 44,
          "type": "short",
          "question": "结合 7.6 节内容，掌握英文文本预处理常用方法。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "英文文本预处理通常包括以下几个方面。"
            },
            {
              "type": "text",
              "text": "(1)将所有字符转换为小写。"
            },
            {
              "type": "text",
              "text": "(2)删除文本中的所有数字。"
            },
            {
              "type": "text",
              "text": "(3)去除文本中的所有标点符号。"
            },
            {
              "type": "text",
              "text": "(4)去除文本中的常见英文停用词。"
            },
            {
              "type": "text",
              "text": "(5)去除文本首尾的多余空格。"
            },
            {
              "type": "text",
              "text": "Python 实现参考教材 7.6。R 语言的相关实现可参考《数据挖掘方法与应用》 （徐雪琪编著）7.5。"
            }
          ]
        },
        {
          "id": "dm-short045",
          "section": "第八章",
          "number": 45,
          "type": "short",
          "question": "简述神经元的特点。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "神经元通过电-化学信号的转换与传递，实现信息的接收、整合和输出，其阈值特性、单向传导和可塑性是神经系统复杂功能(如感知、决策、学习)的基础。这些特点启发了人工神经网络的设计，人工神经元模拟生物神经元的工作方式，首先从各输入端接受输入信息；然后根据连接权值，汇总所有输入信息；最后对汇总信息使用激活函数 f 进行变换，将其结果映射到一定的取值范围内。但生物神经元的动态性和复杂性远超当前人工神经元。"
            }
          ]
        },
        {
          "id": "dm-short046",
          "section": "第八章",
          "number": 46,
          "type": "short",
          "question": "常用的激活函数有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "常用的激活函数包括：线性函数、[0,1] 阶跃函数、(0,1) 型 Sigmoid 函数、ReLU 函数和 Softmax 函数等。"
            }
          ]
        },
        {
          "id": "dm-short047",
          "section": "第八章",
          "number": 47,
          "type": "short",
          "question": "神经网络的拓扑结构包含哪些元素?从信息传播的方向分，可以分为哪些类型?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "神经网络的拓扑结构包含元素包括：网络中层的数目、网络中每一层内的节点数以及网络中的信息是否允许向后传播。"
            },
            {
              "type": "text",
              "text": "从信息传播的方向分，可以分为前馈神经网络和反馈神经网络。"
            }
          ]
        },
        {
          "id": "dm-short048",
          "section": "第八章",
          "number": 48,
          "type": "short",
          "question": "前馈神经网络训练时，常用的迭代结束条件有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "常用的迭代结束条件：预测误差小于设定的阈值；或前一周期所有的权值调整量都小于设定的阈值；或前一周期正确分类的样本百分比达到设定的阈值；或训练周期数超过设定的阈值；或超过预先设定的时间等。"
            }
          ]
        },
        {
          "id": "dm-short049",
          "section": "第八章",
          "number": 49,
          "type": "short",
          "question": "以二层前馈神经网络为例，简述 BP 算法的学习过程。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "(1) 选择一组训练样本集，每个样本由输入信息和期望的输出结果两部分组成；(2) 随机初始化隐藏层和输出层中每条有向加权边的权值及偏置；(3) 从训练样本集中取一组或一个样本，把输入信息输入到神经网络输入层中；(4) 分别计算经神经元处理后隐藏层及输出层节点的输出；(5) 计算网络的实际输出和期望输出的误差；(6) 从输出层反向计算到隐藏层，并按照某种能使误差向减小方向发展的原则（梯度下降法），调整网络中各神经元的连接权值及偏置；(7) 对训练样本集中的每一组或第一个样本重复（3）-（6）步骤，直到对整个训练样本集的误差达到要求为止。也可从工作信号的正向传播和误差信号的反向传播两个方面来分析。"
            }
          ]
        },
        {
          "id": "dm-short050",
          "section": "第八章",
          "number": 50,
          "type": "short",
          "question": "什么是梯度下降法?常用的梯度下降法有哪些?",
          "answerBlocks": [
            {
              "type": "text",
              "text": "梯度下降法是一种用于最小化目标函数的迭代优化算法，广泛应用于机器学习、深度学习和数值优化中。其核心思想是通过计算函数的梯度并沿梯度反方向逐步调整参数，最终逼近函数的最小值点。"
            },
            {
              "type": "text",
              "text": "根据每次学习(更新参数)使用的样本量，常用的梯度下降法分为批量梯度下降(Batch Gradient Descent)、随机梯度下降(Stochastic Gradient Descent, SGD)和小批量梯度下降(Mini-batch Gradient Descent)三类。"
            }
          ]
        },
        {
          "id": "dm-short051",
          "section": "第八章",
          "number": 51,
          "type": "short",
          "question": "简述卷积神经网络的结构及每个组成部分的作用。",
          "answerBlocks": [
            {
              "type": "text",
              "text": "除了输入层，典型的卷积神经网络通常还包括若干个卷积层、激活层、池化层和全连接层(隐藏层和输出层)。其中，池化层不是必需的，有时候会被省略。卷积层是卷积神经网络的核心。卷积层通过卷积运算，基于“局部感知”和“参数共享”实现降维处理和提取特征的目的。激活层的作用类似于 BP 神经网络中神经元使用激活函数的作用，其将前一卷积层中的输出，通过非线性的激活函数转换，用以模拟任意函数，从而增强网络的表征能力。池化就是把小区域的特征通过整合得到新特征的过程。池化层实际上在卷积层的基础上又进行了一次特征提取，最直接的结果是降低了下一层待处理的数据量。在 CNN 的前面几层是卷积、激活和池化(可以被省略)的多轮交替转换，这些层中的数据通常是多维的。而全连接层就是传统的多层感知机，它的拓扑结构就是一个简单的 n×1 的模式。"
            }
          ]
        },
        {
          "id": "dm-short052",
          "section": "第八章",
          "number": 52,
          "type": "short",
          "question": "解释卷积核、步长及填充",
          "answerBlocks": [
            {
              "type": "text",
              "text": "卷积核是一个小的权重矩阵(通常为 3×3、5×5 等)，在输入数据(如图像)上滑动，通过局部区域的加权计算提取特征(如边缘、纹理等)。每个卷积核检测输入中的特定模式，多个卷积核可提取不同特征，生成多通道的输出。步长为卷积核在输入上每次滑动的像素数。步长为 1 时逐像素移动；步长为 2 时跳跃移动。步长越大，输出尺寸越小(降维效果)，大步长减少计算量，但可能丢失信息。填充指在输入数据的边缘周围添加额外的像素(通常为 0)，以控制输出尺寸或保留边界信息。"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "sustainability",
    "name": "责任与可续管理",
    "subtitle": "作业题库（140 道单选题）",
    "sourceLabel": "学习通《责任与可续管理》作业",
    "description": "覆盖《责任与可续管理》课程作业的 140 道单选题：可随机刷题、自定义题量、查看解析与复习易错题。",
    "sourceFile": "作业详情_题目与正确答案.docx",
    "objective": {
      "total": 140,
      "typeOrder": [
        "single"
      ],
      "typeLabels": {
        "single": "单选题",
        "multiple": "多选题",
        "judge": "判断题"
      },
      "typeCounts": {
        "single": 140,
        "multiple": 0,
        "judge": 0
      },
      "sections": [],
      "questions": [
        {
          "id": "sustainability-s001",
          "section": "课程作业",
          "number": 1,
          "type": "single",
          "stem": "某企业员工在不知情的情况下执行了一项存在伦理问题的工作指令。事后调查发现，该员工没有参与制定相关决策，也缺乏识别问题所必需的信息。根据关于道德责任的论述，判断其是否应承担道德责任，重点应考察（ ）。",
          "options": [
            {
              "key": "A",
              "text": "行为者是否具有较高的工作职位"
            },
            {
              "key": "B",
              "text": "行为是否给企业造成经济损失"
            },
            {
              "key": "C",
              "text": "行为是否引发公众批评"
            },
            {
              "key": "D",
              "text": "行为的因果关联、行为者的知情程度及自由选择程度"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "判断道德责任需看行为与后果的因果联系、行为者的知情程度和自由选择程度，而非职位或经济损失。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s002",
          "section": "课程作业",
          "number": 2,
          "type": "single",
          "stem": "某企业因经营调整需要裁减部分岗位。下列哪项安排最能体现程序公正?（ ）",
          "options": [
            {
              "key": "A",
              "text": "采用与岗位相关的统一标准，但评估过程和名单只向管理层公开"
            },
            {
              "key": "B",
              "text": "优先保留工龄较长的员工，以单一客观指标减少程序中的主观判断"
            },
            {
              "key": "C",
              "text": "按照相同标准支付离职补偿，以结果一致替代员工对过程的参与"
            },
            {
              "key": "D",
              "text": "明确并公开适用标准，按一致程序评估，允许相关员工表达意见和提出异议"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "程序公正强调规则公开、程序一致，并保障相关人员表达意见和提出异议的权利，D 最符合。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s003",
          "section": "课程作业",
          "number": 3,
          "type": "single",
          "stem": "“同工同酬”中的“同工”是指（ ）",
          "options": [
            {
              "key": "A",
              "text": "劳动数量、劳动质量和工作年限均相同"
            },
            {
              "key": "B",
              "text": "不只是岗位相同、劳动的'量'相同，还应包括劳动的'质'相同"
            },
            {
              "key": "C",
              "text": "岗位名称和职责范围相同"
            },
            {
              "key": "D",
              "text": "劳动数量相同，质量差异通过绩效奖金调节"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "同工同酬中的“同工”不仅要求岗位和劳动数量相同，还包括劳动质量相同。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s004",
          "section": "课程作业",
          "number": 4,
          "type": "single",
          "stem": "伦理优越主义认为（ ）",
          "options": [
            {
              "key": "A",
              "text": "跨国经营应以东道国实际接受的规范为最终标准，外部伦理原则不宜介入评价"
            },
            {
              "key": "B",
              "text": "跨国公司应遵守普遍核心规范，同时接受不违背核心规范的地方差异"
            },
            {
              "key": "C",
              "text": "跨国公司应在各国一致适用普遍原则，不考虑当地制度与文化的合理差异"
            },
            {
              "key": "D",
              "text": "本国的伦理优于他国的伦理，跨国公司在国外经营时应继续奉行本国的伦理标准"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "伦理优越主义认为本国伦理优于他国伦理，跨国公司在国外经营时仍应奉行本国伦理标准。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s005",
          "section": "课程作业",
          "number": 5,
          "type": "single",
          "stem": "下列何种情形最符合伦理两难?",
          "options": [
            {
              "key": "A",
              "text": "两种可行方案中一种对企业更有利、另一种对客户更有利，但都不违反任何义务"
            },
            {
              "key": "B",
              "text": "正确行为与获取回扣之间需要选择"
            },
            {
              "key": "C",
              "text": "两项道德义务各可履行但不能同时履行"
            },
            {
              "key": "D",
              "text": "管理者因缺乏相关信息，无法确定某一行为是否违反伦理规范"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "伦理两难是指两项道德义务各自可以履行但不能同时履行。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s006",
          "section": "课程作业",
          "number": 6,
          "type": "single",
          "stem": "科斯在《企业的性质》中提出的核心观点是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业是通过分工与协作提高生产效率的社会组织形式"
            },
            {
              "key": "B",
              "text": "企业是对市场的替代，通过内部权威配置资源以节约交易成本"
            },
            {
              "key": "C",
              "text": "企业是专门从事商品生产和交换并以营利为目的的经济组织"
            },
            {
              "key": "D",
              "text": "企业是社会的器官，应关注与各种利益相关者的和谐互动"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "科斯认为企业是对市场的替代，通过内部权威配置资源以节约交易成本。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s007",
          "section": "课程作业",
          "number": 7,
          "type": "single",
          "stem": "企业之所以应该承担环境保护责任，一是因为企业对环境有影响，有影响就有责任；二是因为（ ）",
          "options": [
            {
              "key": "A",
              "text": "企业在环境治理中投入越多，越能够获得长期的品牌溢价"
            },
            {
              "key": "B",
              "text": "企业是社会的一分子，应当承担保护人类共同家园的责任"
            },
            {
              "key": "C",
              "text": "环境保护属于政府的公共职能，企业只需遵守相应的法律规定"
            },
            {
              "key": "D",
              "text": "企业的污染治理成本可以通过产品价格转嫁给消费者承担"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "企业作为社会的一分子，应当承担保护人类共同家园的责任，这是企业承担环境责任的重要依据。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s008",
          "section": "课程作业",
          "number": 8,
          "type": "single",
          "stem": "环境的国际公平性要求发达国家要尽可能减少对全球公共资源的污染和破坏，并且（ ）",
          "options": [
            {
              "key": "A",
              "text": "勇敢地承担起其在早期工业化过程中对环境污染和生态破坏的责任"
            },
            {
              "key": "B",
              "text": "要求各国按照相同比例减排，以形式平等避免发展阶段影响责任分配"
            },
            {
              "key": "C",
              "text": "通过对发展中国家提供资金补偿，替代发达国家本国的减排义务"
            },
            {
              "key": "D",
              "text": "依据各国当前排放规模分配减排责任，不再追溯工业化早期的历史排放"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "国际环境公平要求发达国家承担早期工业化造成环境污染和生态破坏的历史责任，并减少对全球公共资源的破坏。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s009",
          "section": "课程作业",
          "number": 9,
          "type": "single",
          "stem": "某企业销售的一批饮水设备存在质量问题，已导致部分消费者支付额外维修费用。企业发现问题后，哪项做法最符合补偿公正?（ ）",
          "options": [
            {
              "key": "A",
              "text": "公开说明问题并道歉，承诺今后避免出现同类问题"
            },
            {
              "key": "B",
              "text": "对所有已售产品统一延长保修期，但不弥补消费者已经支付的额外维修费用"
            },
            {
              "key": "C",
              "text": "对已发生维修的消费者提供优惠券，并在后续产品中改进质量"
            },
            {
              "key": "D",
              "text": "向受影响消费者提供维修或更换，并合理弥补已造成的损失"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "补偿公正要求对受影响的消费者提供维修或更换，并合理弥补其已经遭受的损失。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s010",
          "section": "课程作业",
          "number": 10,
          "type": "single",
          "stem": "中国传统的道德修养方法包括（ ）等。",
          "options": [
            {
              "key": "A",
              "text": "学习求知、内省自讼、克己自律、竞争取胜、慎独"
            },
            {
              "key": "B",
              "text": "学习求知、舆论监督、克己自律、积善为德、慎独"
            },
            {
              "key": "C",
              "text": "学习求知、内省自讼、克己自律、积善为德、慎独"
            },
            {
              "key": "D",
              "text": "学习求知、内省自讼、利益驱动、积善为德、慎独"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "中国传统道德修养方法包括学习求知、内省自讼、克己自律、积善为德和慎独等。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s011",
          "section": "课程作业",
          "number": 11,
          "type": "single",
          "stem": "某客服系统能够自动回答大多数问题，但偶尔会提供错误的退款说明。企业最需要建立哪项安排?（ ）",
          "options": [
            {
              "key": "A",
              "text": "设置人工复核和纠错渠道，并明确处理责任"
            },
            {
              "key": "B",
              "text": "对错误回答事后统一补发优惠券，并统计错误发生次数"
            },
            {
              "key": "C",
              "text": "提高训练数据规模和模型更新频率，以降低错误发生率"
            },
            {
              "key": "D",
              "text": "在用户协议中声明系统回答仅供参考，由用户自行核实退款规则"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "自动化客服可能给出错误信息，企业应设置人工复核和纠错渠道并明确处理责任，保障用户权益。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s012",
          "section": "课程作业",
          "number": 12,
          "type": "single",
          "stem": "关于弗里德曼的企业社会责任观点，下列理解最准确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业应在遵守法律和基本社会规则的前提下，按照所有者意愿开展经营活动、追求利润。"
            },
            {
              "key": "B",
              "text": "企业管理者可依据个人道德偏好配置企业资源，只要这种配置有助于长期声誉"
            },
            {
              "key": "C",
              "text": "企业应把利益相关者利益均衡置于利润目标之上，即使这违背所有者的合法意愿"
            },
            {
              "key": "D",
              "text": "企业应以所有者利益为唯一决策标准，法律与社会规则仅构成经营成本"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "弗里德曼认为企业应在遵守法律和基本社会规则的前提下，按所有者意愿经营并追求利润。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s013",
          "section": "课程作业",
          "number": 13,
          "type": "single",
          "stem": "从广告的真实性看，可能存在伦理争议的广告可分为四类，即（ ）",
          "options": [
            {
              "key": "A",
              "text": "不真实广告、欺骗性广告、夸大广告、虚假广告"
            },
            {
              "key": "B",
              "text": "吹捧性广告、对比广告、欺骗性广告、半真实广告"
            },
            {
              "key": "C",
              "text": "吹捧性广告、不真实广告、欺骗性广告和半真实广告"
            },
            {
              "key": "D",
              "text": "真实广告、不真实广告、欺骗性广告、误导性广告"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "按广告真实性划分，可能引发伦理争议的广告包括吹捧性广告、不真实广告、欺骗性广告和半真实广告。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s014",
          "section": "课程作业",
          "number": 14,
          "type": "single",
          "stem": "企业伦理的主要研究对象涉及什么?",
          "options": [
            {
              "key": "A",
              "text": "企业及其成员经营行为的善恶与应当"
            },
            {
              "key": "B",
              "text": "企业经营活动中利益分配的结果及其公平程度"
            },
            {
              "key": "C",
              "text": "企业经营活动的经济效益与社会效益之比"
            },
            {
              "key": "D",
              "text": "企业及其成员经营行为的合法性与合规性"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "企业伦理主要研究企业及其成员经营行为的善恶与应当。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s015",
          "section": "课程作业",
          "number": 15,
          "type": "single",
          "stem": "某制造企业改造生产线，降低单位产品的能耗和废水排放。评价这一举措时，最直接涉及 ESG 的哪个维度?（ ）",
          "options": [
            {
              "key": "A",
              "text": "社会（S）"
            },
            {
              "key": "B",
              "text": "与治理（G）"
            },
            {
              "key": "C",
              "text": "治理（G）"
            },
            {
              "key": "D",
              "text": "环境（E）"
            },
            {
              "key": "E",
              "text": "环境（"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "降低单位产品能耗和废水排放直接体现环境（E）维度。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s016",
          "section": "课程作业",
          "number": 16,
          "type": "single",
          "stem": "判断行为是否具有伦理相关性，主要看什么?",
          "options": [
            {
              "key": "A",
              "text": "行为是否出自行为者的主观故意并造成了实际损害"
            },
            {
              "key": "B",
              "text": "是否受一定意识支配并涉及他人或社会的利害"
            },
            {
              "key": "C",
              "text": "行为是否给企业带来了可计量的经济后果"
            },
            {
              "key": "D",
              "text": "行为是否违反了法律法规的明确规定"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "判断行为是否具有伦理相关性，主要看其是否受意识支配并涉及他人或社会的利害。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s017",
          "section": "课程作业",
          "number": 17,
          "type": "single",
          "stem": "关于企业社会响应与企业社会业绩的区别，下列理解最准确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业社会响应属于法律强制要求，企业社会业绩仅涉及自愿承担的慈善责任。"
            },
            {
              "key": "B",
              "text": "企业社会响应主要评价企业是否盈利，企业社会业绩主要评价企业的公益捐赠规模。"
            },
            {
              "key": "C",
              "text": "企业社会响应与企业社会业绩只是不同学者使用的名称，二者在分析重点上没有区别。"
            },
            {
              "key": "D",
              "text": "企业社会响应侧重企业如何回应社会问题和要求，企业社会业绩侧重企业履行社会责任的实际表现。"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "企业社会响应侧重企业如何回应社会问题和要求，企业社会业绩侧重企业履行社会责任的实际表现。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s018",
          "section": "课程作业",
          "number": 18,
          "type": "single",
          "stem": "咨询业务对注册会计师行业的发展起着“双刃剑”的作用，一方面有利于会计师事务所增加收入、分散风险，另一方面（ ）",
          "options": [
            {
              "key": "A",
              "text": "会使咨询团队成为审计结论的主要责任主体，改变注册会计师的法定职责"
            },
            {
              "key": "B",
              "text": "可以利用客户知识降低审计成本，因此通常不会改变审计判断的客观性"
            },
            {
              "key": "C",
              "text": "会使所有咨询活动自动适用法定审计程序，从而扩大审计报告范围"
            },
            {
              "key": "D",
              "text": "有可能影响审计的独立性"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "咨询业务可能使会计师事务所与客户产生利益关联或自我评价威胁，从而影响审计独立性。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s019",
          "section": "课程作业",
          "number": 19,
          "type": "single",
          "stem": "商家明知产品存在安全隐患，却未向消费者说明。根据契约论，主要违反了哪项义务?（ ）",
          "options": [
            {
              "key": "A",
              "text": "不得利用优势地位强迫交易的义务"
            },
            {
              "key": "B",
              "text": "信息披露义务"
            },
            {
              "key": "C",
              "text": "按照约定提供产品的履约义务"
            },
            {
              "key": "D",
              "text": "产品发生损害后进行补偿的义务"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "商家明知产品存在安全隐患却不向消费者说明，主要违反了契约论中的信息披露义务。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s020",
          "section": "课程作业",
          "number": 20,
          "type": "single",
          "stem": "根据ISO 26000对社会责任的界定，下列哪项最符合其核心要求（ ）。",
          "options": [
            {
              "key": "A",
              "text": "组织通过透明和道德的行为，对其决策和活动给社会及环境造成的影响承担责任。"
            },
            {
              "key": "B",
              "text": "组织主要对其有意造成的直接影响负责，供应链和间接环境影响不属于责任范围"
            },
            {
              "key": "C",
              "text": "组织应把公益投入作为社会责任的主要内容，经营活动造成的影响属于合规管理范围"
            },
            {
              "key": "D",
              "text": "组织履行社会责任的核心是遵守强制性规范，并自愿披露超出法律要求的活动"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "ISO 26000 强调组织通过透明和道德的行为，对其决策和活动给社会及环境造成的影响承担责任。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s021",
          "section": "课程作业",
          "number": 21,
          "type": "single",
          "stem": "研究销售绩效考核制度如何影响员工的虚假宣传行为，属于企业伦理学中的（ ）。",
          "options": [
            {
              "key": "A",
              "text": "解释性研究"
            },
            {
              "key": "B",
              "text": "描述性研究"
            },
            {
              "key": "C",
              "text": "对策性研究"
            },
            {
              "key": "D",
              "text": "规范性研究"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "研究绩效考核制度如何影响员工虚假宣传行为，旨在解释变量间的因果关系，属于解释性研究。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s022",
          "section": "课程作业",
          "number": 22,
          "type": "single",
          "stem": "关于企业社会责任的四个基本问题，下列哪组表述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业为什么盈利、如何盈利、利润如何分配、如何提高社会声誉。"
            },
            {
              "key": "B",
              "text": "企业应当追求什么目标、采用什么战略、建立什么制度、如何评价经营绩效。"
            },
            {
              "key": "C",
              "text": "企业承担哪些法律责任、如何接受监管、怎样披露信息、如何开展公益活动。"
            },
            {
              "key": "D",
              "text": "谁负责、对谁负责、负责什么、负责到什么程度。"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "企业社会责任的四个基本问题是谁负责、对谁负责、负责什么、负责到什么程度。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s023",
          "section": "课程作业",
          "number": 23,
          "type": "single",
          "stem": "某企业依法排放污染物，但排放活动仍对周边居民造成一定影响。企业认为既然已经符合排放标准，就不存在进一步考虑伦理责任的必要。下列判断最合理的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "若居民损害能够得到充分补偿，企业可以用补偿责任替代污染预防责任"
            },
            {
              "key": "B",
              "text": "法律合规是重要依据，但企业仍应考虑其经营活动对利益相关者造成的影响及相应伦理要求。"
            },
            {
              "key": "C",
              "text": "超出排放标准的环境措施属于自愿公益投入，与企业日常经营责任相分离"
            },
            {
              "key": "D",
              "text": "排放达标表明企业已完成相关责任，进一步减排主要取决于成本收益比较"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "法律合规是重要依据，但企业仍需考虑经营活动对利益相关者的影响及相应的伦理要求。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s024",
          "section": "课程作业",
          "number": 24,
          "type": "single",
          "stem": "企业伦理所要调节的核心关系是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业与消费者之间的商品交换关系"
            },
            {
              "key": "B",
              "text": "企业内部的行政管理关系"
            },
            {
              "key": "C",
              "text": "人、组织、社会与自然之间的利益关系"
            },
            {
              "key": "D",
              "text": "企业与政府之间的法律关系"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "企业伦理调节的核心是人、组织、社会与自然之间的利益关系。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s025",
          "section": "课程作业",
          "number": 25,
          "type": "single",
          "stem": "定价策略中的伦理问题可分为两大类，其中妨碍公平竞争的定价策略包括（ ）",
          "options": [
            {
              "key": "A",
              "text": "暴利价格、价格欺诈"
            },
            {
              "key": "B",
              "text": "误导性定价、暴利价格"
            },
            {
              "key": "C",
              "text": "歧视性定价、暴利价格"
            },
            {
              "key": "D",
              "text": "串谋定价、掠夺性定价、歧视性定价"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "妨碍公平竞争的定价策略包括串谋定价、掠夺性定价和歧视性定价。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s026",
          "section": "课程作业",
          "number": 26,
          "type": "single",
          "stem": "康德要求把人同时看作目的，其核心含义是什么?",
          "options": [
            {
              "key": "A",
              "text": "只要行为准则能够被普遍化，就无须再审查是否把特定个人仅当作工具"
            },
            {
              "key": "B",
              "text": "不得在交易或雇佣关系中把他人作为实现共同目标的手段"
            },
            {
              "key": "C",
              "text": "尊重人的尊严与自主选择，不仅把人当工具"
            },
            {
              "key": "D",
              "text": "只要当事人形式上表示同意，就可以推定其尊严与自主性得到尊重"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "康德“人是目的”的思想要求尊重人的尊严与自主选择，不能仅把他人当作实现目的的工具。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s027",
          "section": "课程作业",
          "number": 27,
          "type": "single",
          "stem": "某企业管理者曾向员工承诺按期发放奖金，但企业遭遇突发经营困难，履行承诺可能影响其他员工的基本工资支付。按照罗斯的显见义务论，管理者应当（ ）。",
          "options": [
            {
              "key": "A",
              "text": "承诺义务形成在先，因而在义务冲突中原则上始终优先于后来出现的工资义务"
            },
            {
              "key": "B",
              "text": "相互冲突的义务应统一折算为经济后果，再选择企业损失最小的方案"
            },
            {
              "key": "C",
              "text": "基本工资涉及人数更多，应直接以受影响人数确定其优先顺序"
            },
            {
              "key": "D",
              "text": "识别相互冲突的义务，并结合具体情境判断何种义务应当优先"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "罗斯的显见义务论要求识别相互冲突的义务，并结合具体情境判断何种义务应当优先。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s028",
          "section": "课程作业",
          "number": 28,
          "type": "single",
          "stem": "某企业改进生产流程，减少次品和原料浪费，降低生产成本并提高经营效率。该行为最直接体现哪类责任?（ ）",
          "options": [
            {
              "key": "A",
              "text": "伦理责任"
            },
            {
              "key": "B",
              "text": "法律责任"
            },
            {
              "key": "C",
              "text": "慈善责任"
            },
            {
              "key": "D",
              "text": "经济责任"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "改进生产流程、减少次品和浪费、降低成本并提高效率，最直接体现企业的经济责任。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s029",
          "section": "课程作业",
          "number": 29,
          "type": "single",
          "stem": "在环境公平的不同维度中，强调当代人在利用自然资源时，应当保障未来世代合理发展机会的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "代内环境公平"
            },
            {
              "key": "B",
              "text": "代际环境公平"
            },
            {
              "key": "C",
              "text": "国内环境公平"
            },
            {
              "key": "D",
              "text": "国际环境公平"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "代际环境公平强调当代人在利用自然资源时应保障未来世代的合理发展机会。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s030",
          "section": "课程作业",
          "number": 30,
          "type": "single",
          "stem": "讨论企业、管理者与员工分别承担什么责任，主要回答哪个问题?",
          "options": [
            {
              "key": "A",
              "text": "负责什么"
            },
            {
              "key": "B",
              "text": "对谁负责"
            },
            {
              "key": "C",
              "text": "谁负责"
            },
            {
              "key": "D",
              "text": "负责到什么程度"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "讨论企业、管理者与员工分别承担什么责任，主要回答“谁负责”的问题。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s031",
          "section": "课程作业",
          "number": 31,
          "type": "single",
          "stem": "“大数据杀熟”得以发生的前提条件是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "平台拥有垄断势力或市场支配地位"
            },
            {
              "key": "B",
              "text": "消费者对价格高度敏感"
            },
            {
              "key": "C",
              "text": "买卖双方之间存在信息不对称"
            },
            {
              "key": "D",
              "text": "平台采用算法进行动态定价"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "“大数据杀熟”能够实施的前提是平台拥有垄断势力或市场支配地位，否则消费者可以选择其他平台。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s032",
          "section": "课程作业",
          "number": 32,
          "type": "single",
          "stem": "某企业在招聘普通行政人员时，要求所有应聘者的身高必须达到175厘米，而该岗位的实际工作内容与身高并无直接关系。这一招聘规定主要体现了（ ）。",
          "options": [
            {
              "key": "A",
              "text": "直接歧视"
            },
            {
              "key": "B",
              "text": "企业自主确定录用标准的用人自由"
            },
            {
              "key": "C",
              "text": "间接歧视"
            },
            {
              "key": "D",
              "text": "与岗位核心职责存在必要联系的职业资格要求"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "身高要求与行政岗位核心职责无直接关系，却会不成比例地排除部分群体，属于间接歧视。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s033",
          "section": "课程作业",
          "number": 33,
          "type": "single",
          "stem": "某企业采购负责人在供应商招标期间，收到一家参与投标的供应商赠送的礼品。判断其接受礼品的行为是否合乎伦理，最合理的做法是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "礼品价值处于公司限额内且已经登记，就可以推定不存在实质利益冲突"
            },
            {
              "key": "B",
              "text": "只有礼品足以改变采购结果时才构成伦理问题，主观影响不必单独评价"
            },
            {
              "key": "C",
              "text": "象征性礼品可以在招标结束后补充披露，不影响接受行为本身的正当性"
            },
            {
              "key": "D",
              "text": "综合考虑礼品价值、赠送目的、双方职位、公司政策及法律规定"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "判断收受礼品是否合乎伦理，应综合考虑礼品价值、赠送目的、双方职位、公司政策及法律规定。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s034",
          "section": "课程作业",
          "number": 34,
          "type": "single",
          "stem": "卡罗尔模型的四个层次，从塔底到塔顶依次是什么?（ ）",
          "options": [
            {
              "key": "A",
              "text": "经济责任、伦理责任、法律责任、慈善责任"
            },
            {
              "key": "B",
              "text": "经济责任、法律责任、慈善责任、伦理责任"
            },
            {
              "key": "C",
              "text": "法律责任、经济责任、慈善责任、伦理责任"
            },
            {
              "key": "D",
              "text": "经济责任、法律责任、伦理责任、慈善责任"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "卡罗尔模型自下而上依次为经济责任、法律责任、伦理责任和慈善责任。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s035",
          "section": "课程作业",
          "number": 35,
          "type": "single",
          "stem": "某企业将“有过职业空档的人不适合管理岗位”的经验判断写成筛选规则，并交由系统自动执行。从科技伦理角度看，首先应检查什么?（ ）",
          "options": [
            {
              "key": "A",
              "text": "这一判断是否合理，以及自动执行会影响哪些人"
            },
            {
              "key": "B",
              "text": "系统开发方是否提供了算法运行的技术说明文件"
            },
            {
              "key": "C",
              "text": "系统的筛选结果与人工筛选结果的一致程度是否达到预期"
            },
            {
              "key": "D",
              "text": "系统是否对所有应聘者采用同一套筛选标准并保持前后一致"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "将经验判断写成自动筛选规则，首先应审查该判断是否合理，以及自动执行会影响哪些人。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s036",
          "section": "课程作业",
          "number": 36,
          "type": "single",
          "stem": "关于商业秘密保护与竞业限制之间的关系，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业支付足额补偿后，竞业限制的期限和地域范围主要由双方合同约定决定"
            },
            {
              "key": "B",
              "text": "商业秘密保护是竞业限制的自然延伸，限制范围可依企业识别的竞争风险确定"
            },
            {
              "key": "C",
              "text": "竞业限制应当兼顾企业保护商业秘密的利益与员工自由择业的权利"
            },
            {
              "key": "D",
              "text": "员工离职后只需对技术秘密承担保密义务，经营信息通常不再受原企业约束"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "竞业限制应当兼顾企业保护商业秘密的利益与员工自由择业的权利，限制范围与期限需合理。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s037",
          "section": "课程作业",
          "number": 37,
          "type": "single",
          "stem": "企业慈善与企业社会责任的关系，哪项最准确?",
          "options": [
            {
              "key": "A",
              "text": "慈善与企业社会责任都指企业自愿回馈社会，只是使用场景不同"
            },
            {
              "key": "B",
              "text": "企业社会责任主要由法律强制形成，慈善则属于责任体系之外的自愿活动"
            },
            {
              "key": "C",
              "text": "慈善位于责任层次的顶端，因此可以在一定程度上补偿其他责任缺失"
            },
            {
              "key": "D",
              "text": "慈善是相关组成内容，但不能涵盖全部社会责任"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "慈善是企业社会责任的组成部分，但不能涵盖全部社会责任。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s038",
          "section": "课程作业",
          "number": 38,
          "type": "single",
          "stem": "消费者问题产生的根源在于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "社会分工与商品交换使生产者与使用者分离"
            },
            {
              "key": "B",
              "text": "市场竞争不充分，企业凭借垄断地位损害消费者利益"
            },
            {
              "key": "C",
              "text": "消费者收入差距扩大，导致低收入群体议价能力不足"
            },
            {
              "key": "D",
              "text": "消费者权利意识增强，对产品和服务的期望不断提高"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "社会分工与商品交换使生产者与使用者分离，由此产生信息不对称等问题，是消费者问题的重要根源。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s039",
          "section": "课程作业",
          "number": 39,
          "type": "single",
          "stem": "某企业为了提高工作效率，计划通过电子设备对员工的工作行为进行监控。从伦理角度来看，下列做法最为合理的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "只要监控数据不对外披露，企业可以在不事先通知的情况下收集工作行为数据"
            },
            {
              "key": "B",
              "text": "制定合理的监控制度，事先告知员工，并明确监控行为的适当界限"
            },
            {
              "key": "C",
              "text": "员工同意监控政策后，企业无须再审查监控目的与数据收集范围是否相称"
            },
            {
              "key": "D",
              "text": "办公设备所有权与提高效率的目的，可以支持企业持续记录设备上的全部活动"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "企业监控员工应制定合理监控制度、事先告知员工，并明确监控行为的适当界限。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s040",
          "section": "课程作业",
          "number": 40,
          "type": "single",
          "stem": "法律与道德在调节机制上的主要区别是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "法律依靠社会舆论，道德依靠正式制度"
            },
            {
              "key": "B",
              "text": "法律依靠个人自律，道德依靠行政处罚"
            },
            {
              "key": "C",
              "text": "法律以国家强制力为保障，道德主要依靠社会评价和内心信念"
            },
            {
              "key": "D",
              "text": "法律主要约束行为动机，道德主要约束外在行为"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "法律以国家强制力为保障，道德主要依靠社会评价和内心信念来调节。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s041",
          "section": "课程作业",
          "number": 41,
          "type": "single",
          "stem": "某企业准备推出智能健康设备。产品有较大的市场需求，但测试中发现，它可能给部分使用者带来难以察觉的安全风险。根据企业科技伦理的要求，最恰当的做法是：（ ）",
          "options": [
            {
              "key": "A",
              "text": "限量上市并在说明书中提示风险，根据使用反馈再决定是否整改"
            },
            {
              "key": "B",
              "text": "将风险告知使用者并取得同意后上市，由使用者自行承担相应风险"
            },
            {
              "key": "C",
              "text": "通过法定检测标准并完成合规认证后即可推广，额外风险评估属于企业自愿行为"
            },
            {
              "key": "D",
              "text": "评估并控制潜在风险，确认风险得到有效控制后再决定是否推广"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "企业科技伦理要求评估并控制潜在风险，确认风险得到有效控制后再决定是否推广。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s042",
          "section": "课程作业",
          "number": 42,
          "type": "single",
          "stem": "企业经营方案在经济上合理、技术上可行且符合法律规定，但可能损害利益相关者的正当权益。对此，正确的判断是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "法律合规已经建立了正当性推定，除非法律明确禁止，否则无需另行否定方案"
            },
            {
              "key": "B",
              "text": "仍需进行伦理评价，并将其纳入决策可行性分析"
            },
            {
              "key": "C",
              "text": "伦理评价属于方案实施后的责任审查，不宜进入前期可行性判断"
            },
            {
              "key": "D",
              "text": "利益相关者损害若能够通过事后补偿量化，就不影响方案的事前可行性"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "经济合理、技术可行、合法并不等于符合伦理，仍需进行伦理评价并将其纳入决策可行性分析。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s043",
          "section": "课程作业",
          "number": 43,
          "type": "single",
          "stem": "某企业今年利润增加，但一线员工收入没有变化，承担额外工作风险的外包人员也未获得相应保障。下列哪项分析最切合公正论的关注点?（ ）",
          "options": [
            {
              "key": "A",
              "text": "企业利润增长是否已转化为股东回报和长期投资"
            },
            {
              "key": "B",
              "text": "收益与风险在不同群体之间是否得到合理分配"
            },
            {
              "key": "C",
              "text": "全体员工平均收入与行业平均水平相比是否具有竞争力"
            },
            {
              "key": "D",
              "text": "外包人员的风险责任是否已在劳务合同中约定清楚"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "公正论关注收益与风险在不同群体之间是否得到合理分配。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s044",
          "section": "课程作业",
          "number": 44,
          "type": "single",
          "stem": "关于伦理与道德的规范性和描述性区分，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "伦理关注行为应当如何，道德关注人们实际接受的行为标准"
            },
            {
              "key": "B",
              "text": "伦理主要描述特定群体实际遵循的规范，道德主要论证普遍有效的行为原则"
            },
            {
              "key": "C",
              "text": "伦理主要评价制度安排，道德主要评价行为动机，二者不存在规范性上的交叉"
            },
            {
              "key": "D",
              "text": "伦理与道德都属于描述性概念，区别只在于前者适用于组织、后者适用于个人"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "伦理主要关注行为应当如何，具有规范性；道德可描述人们实际接受的行为标准。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s045",
          "section": "课程作业",
          "number": 45,
          "type": "single",
          "stem": "关于企业清洁生产与末端污染治理的关系，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "清洁生产强调从源头和生产全过程减少污染物产生"
            },
            {
              "key": "B",
              "text": "只要末端治理达到相同排放效果，其环境责任表现与全过程清洁生产相同"
            },
            {
              "key": "C",
              "text": "清洁生产主要关注资源投入效率，污染预防属于环境管理体系的另一环节"
            },
            {
              "key": "D",
              "text": "清洁生产是采用先进末端设备提高污染物去除率，以降低最终排放浓度"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "清洁生产强调从源头和生产全过程减少污染物产生，而不是只依靠末端治理。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s046",
          "section": "课程作业",
          "number": 46,
          "type": "single",
          "stem": "某企业比较两项经营方案。方案甲预计让部分人获得较大收益，但也会使不少人承担损失。方案乙让更多人受益，但每位受益者获得的收益较小。按照功利主义，企业应重点比较什么?（ ）",
          "options": [
            {
              "key": "A",
              "text": "两个方案对所有受影响者带来的收益与损失的总体结果"
            },
            {
              "key": "B",
              "text": "哪个方案能让受益者获得的单项收益更大"
            },
            {
              "key": "C",
              "text": "哪个方案使承担损失的人数最少"
            },
            {
              "key": "D",
              "text": "哪个方案对处境最不利的群体更有利"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "功利主义要求比较方案对所有受影响者带来的收益与损失的总体结果，追求最大净效用。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s047",
          "section": "课程作业",
          "number": 47,
          "type": "single",
          "stem": "企业公民概念有助于突出什么?",
          "options": [
            {
              "key": "A",
              "text": "企业取得法人资格后，可比照自然人主张完整的社会成员权利"
            },
            {
              "key": "B",
              "text": "企业在公共治理能力不足时，可以依据资源优势替代政府履行公共职能"
            },
            {
              "key": "C",
              "text": "企业作为社会成员的责任主要表现为自愿捐赠和社区公益投入"
            },
            {
              "key": "D",
              "text": "企业作为社会成员的权利和责任"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "企业公民概念突出企业作为社会成员所享有的权利和承担的责任。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s048",
          "section": "课程作业",
          "number": 48,
          "type": "single",
          "stem": "超市对新品牌收取高额上架费，却给予知名品牌优惠。这主要涉及哪项伦理问题?（ ）",
          "options": [
            {
              "key": "A",
              "text": "促销手段对消费者的诱导性问题"
            },
            {
              "key": "B",
              "text": "零售商向不同消费者收取差别价格的问题"
            },
            {
              "key": "C",
              "text": "分销渠道的公平性问题"
            },
            {
              "key": "D",
              "text": "产品包装与标识的真实性问题"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "超市对新品牌收取高额上架费却给知名品牌优惠，主要涉及分销渠道的公平性问题。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s049",
          "section": "课程作业",
          "number": 49,
          "type": "single",
          "stem": "某企业将原先由招聘人员逐份审查的简历，改为由模型批量筛选。后来发现模型反复排除某类具有相关工作能力的申请人。企业首先应检查什么?（ ）",
          "options": [
            {
              "key": "A",
              "text": "模型的整体准确率是否高于企业此前的人工筛选水平"
            },
            {
              "key": "B",
              "text": "模型筛选结果与人工筛选结果在录用率上的差异是否在企业可接受范围内"
            },
            {
              "key": "C",
              "text": "训练数据和筛选规则是否使该群体受到不合理的不利影响"
            },
            {
              "key": "D",
              "text": "申请人是否曾对模型筛选结果提出过正式申诉"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "模型反复排除某类有能力的申请人，首先应检查训练数据和筛选规则是否对该群体造成不合理的不利影响。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s050",
          "section": "课程作业",
          "number": 50,
          "type": "single",
          "stem": "讨论企业道德责任时，怎样看待组织与成员的关系?",
          "options": [
            {
              "key": "A",
              "text": "组织责任是主要责任，个人仅在具有明确主观故意时承担补充责任"
            },
            {
              "key": "B",
              "text": "个人实施具体行为，因此追究相关个人后通常不再评价组织制度"
            },
            {
              "key": "C",
              "text": "承认企业责任，同时不能忽略相关个人责任"
            },
            {
              "key": "D",
              "text": "组织文化对行为具有共同影响，因而所有成员应按相同比例分担责任"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "讨论企业道德责任时，既要承认组织责任，也不能忽略相关成员的个人责任。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s051",
          "section": "课程作业",
          "number": 51,
          "type": "single",
          "stem": "识别供应商、社区与消费者的合理诉求，主要回答哪个问题?",
          "options": [
            {
              "key": "A",
              "text": "负责什么"
            },
            {
              "key": "B",
              "text": "对谁负责"
            },
            {
              "key": "C",
              "text": "谁负责"
            },
            {
              "key": "D",
              "text": "负责到什么程度"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "识别供应商、社区与消费者的合理诉求，主要回答“对谁负责”的问题。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s052",
          "section": "课程作业",
          "number": 52,
          "type": "single",
          "stem": "企业大量捐款却销售不安全产品，恰当的评价是什么?",
          "options": [
            {
              "key": "A",
              "text": "企业捐赠的社会效益大于产品安全风险时，整体上仍然符合伦理要求"
            },
            {
              "key": "B",
              "text": "只要捐赠来源于合法利润，慈善行为就能够抵消产品安全方面的声誉损失"
            },
            {
              "key": "C",
              "text": "慈善责任位于责任金字塔顶层，履行后企业的其他责任可相应减轻"
            },
            {
              "key": "D",
              "text": "慈善行为不能抵消产品安全方面的责任"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "慈善行为不能抵消产品安全等基本责任方面的缺失。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s053",
          "section": "课程作业",
          "number": 53,
          "type": "single",
          "stem": "环境的代际公平性要求当代人在考虑自己需求和消费的同时，也要（ ）",
          "options": [
            {
              "key": "A",
              "text": "主要保留不可再生资源，把可再生资源的分配留给当代市场决定"
            },
            {
              "key": "B",
              "text": "对未来各代人的需求和消费负起历史的责任"
            },
            {
              "key": "C",
              "text": "在技术进步能够替代稀缺资源的前提下，优先提高当代人的总体福利"
            },
            {
              "key": "D",
              "text": "确保当代不同地区人均资源消费相同，再讨论未来世代的资源机会"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "环境代际公平要求当代人在满足自身需求和消费的同时，对未来各代人的需求和消费负起历史责任。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s054",
          "section": "课程作业",
          "number": 54,
          "type": "single",
          "stem": "某企业在制定经营目标时提出：“追求盈利的同时，也应公平对待员工和供应商，并考虑决策的长期影响。”这句话主要体现了企业责任治理的哪个环节?（ ）",
          "options": [
            {
              "key": "A",
              "text": "责任制度落实"
            },
            {
              "key": "B",
              "text": "责任信息披露"
            },
            {
              "key": "C",
              "text": "伦理理念确立"
            },
            {
              "key": "D",
              "text": "责任目标设定"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "在经营目标中提出公平对待员工和供应商并考虑长期影响，体现企业责任治理中的伦理理念确立。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s055",
          "section": "课程作业",
          "number": 55,
          "type": "single",
          "stem": "某公司与供应商签约前，向对方完整说明质量标准、交付期限和付款方式，双方就价格进行协商后自愿签约。该做法主要体现了：（ ）",
          "options": [
            {
              "key": "A",
              "text": "采购方明确质量标准并获得供应商同意，体现了采购方对交易程序的单方控制"
            },
            {
              "key": "B",
              "text": "交易建立在较充分的信息、自愿协商和公平协商的基础上"
            },
            {
              "key": "C",
              "text": "双方经过议价并自愿签约，说明交易收益和风险在双方之间实现了等量分配"
            },
            {
              "key": "D",
              "text": "合同条款已经完整披露，因此签约后双方之间的信息不对称已被消除"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "交易双方充分了解质量、交付和付款信息，并在自愿协商基础上签约，体现了信息较充分、自愿和公平的交易基础。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s056",
          "section": "课程作业",
          "number": 56,
          "type": "single",
          "stem": "一份市场调研报告只呈现有利结果，隐瞒大量负面评价。这主要违背了哪项伦理要求?（ ）",
          "options": [
            {
              "key": "A",
              "text": "保护调查对象的匿名性"
            },
            {
              "key": "B",
              "text": "公平对待竞争者"
            },
            {
              "key": "C",
              "text": "客观、完整地报告结果"
            },
            {
              "key": "D",
              "text": "尊重调查对象的时间"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "市场调研报告只呈现有利结果、隐瞒负面评价，主要违背客观、完整地报告结果的伦理要求。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s057",
          "section": "课程作业",
          "number": 57,
          "type": "single",
          "stem": "企业以合法为由拒绝讨论明显伤害利益相关者的做法，主要缺陷是什么?",
          "options": [
            {
              "key": "A",
              "text": "把利益相关者受到的损害主要视为声誉风险，而不是经营风险"
            },
            {
              "key": "B",
              "text": "没有区分强制性责任与自愿性责任在履行方式上的差异"
            },
            {
              "key": "C",
              "text": "把法律底线当作责任判断的全部标准"
            },
            {
              "key": "D",
              "text": "在评价经济效率之前先审查法律合规性，颠倒了决策顺序"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "以合法为由拒绝讨论对利益相关者的明显伤害，主要缺陷是把法律底线当作责任判断的全部标准。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s058",
          "section": "课程作业",
          "number": 58,
          "type": "single",
          "stem": "银行审查一家企业的长期贷款申请时，关注其能源结构和未来节能改造计划。这样做的主要原因是：（ ）",
          "options": [
            {
              "key": "A",
              "text": "银行关注能源信息主要是判断企业是否满足绿色贷款的名称和披露条件"
            },
            {
              "key": "B",
              "text": "环境因素可能影响未来成本、经营稳定性和偿债能力"
            },
            {
              "key": "C",
              "text": "节能改造形成绿色资产后，可以替代对现金流和历史还款记录的审查"
            },
            {
              "key": "D",
              "text": "能源结构主要反映管理层的环境价值观，与信贷风险之间没有直接联系"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "银行关注企业能源结构和节能计划，因为环境因素可能影响未来成本、经营稳定性和偿债能力。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s059",
          "section": "课程作业",
          "number": 59,
          "type": "single",
          "stem": "员工辩称只是执行上级命令，因此无需负责，主要使用什么推脱方式?",
          "options": [
            {
              "key": "A",
              "text": "责任扩散"
            },
            {
              "key": "B",
              "text": "归咎受害者"
            },
            {
              "key": "C",
              "text": "责任转移"
            },
            {
              "key": "D",
              "text": "有利比较"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "以“只是执行上级命令”为自己开脱，属于责任转移。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s060",
          "section": "课程作业",
          "number": 60,
          "type": "single",
          "stem": "员工认为应维护规则和秩序，因而遵守制度，最接近哪个层次?",
          "options": [
            {
              "key": "A",
              "text": "习俗层次"
            },
            {
              "key": "B",
              "text": "前习俗层次"
            },
            {
              "key": "C",
              "text": "后习俗层次"
            },
            {
              "key": "D",
              "text": "寻求奖赏阶段"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "员工因维护规则和秩序而遵守制度，主要处于习俗层次。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s061",
          "section": "课程作业",
          "number": 61,
          "type": "single",
          "stem": "一家购物平台发现，现有设置虽符合法律要求，但消费者可能在不知情的情况下，将个人购物记录展示给其他用户。平台主动修改默认设置，加强隐私保护。该行为最直接体现哪类责任?（ ）",
          "options": [
            {
              "key": "A",
              "text": "慈善责任"
            },
            {
              "key": "B",
              "text": "经济责任"
            },
            {
              "key": "C",
              "text": "伦理责任"
            },
            {
              "key": "D",
              "text": "法律责任"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "平台在符合法律要求之外主动修改默认设置、加强隐私保护，最直接体现伦理责任。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s062",
          "section": "课程作业",
          "number": 62,
          "type": "single",
          "stem": "弗里曼对利益相关者的界定是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "任何能够影响组织目标实现或被组织目标实现所影响的个人或群体"
            },
            {
              "key": "B",
              "text": "受到组织活动影响、但不具备影响组织决策能力的个人或群体"
            },
            {
              "key": "C",
              "text": "与企业存在合同关系并能够提出可执行请求权的个人或群体"
            },
            {
              "key": "D",
              "text": "能够影响组织目标实现、但不一定受到组织活动影响的个人或群体"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "弗里曼将利益相关者界定为任何能够影响组织目标实现或被组织目标实现所影响的个人或群体。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s063",
          "section": "课程作业",
          "number": 63,
          "type": "single",
          "stem": "1962年肯尼迪总统提出的消费者四项权利是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "安全权、了解权（知情权）、选择权、意见受尊重权"
            },
            {
              "key": "B",
              "text": "安全权、索赔权、教育权、健康环境权"
            },
            {
              "key": "C",
              "text": "安全权、知情权、公平交易权、自主选择权"
            },
            {
              "key": "D",
              "text": "安全权、知情权、选择权、求偿权"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "1962 年肯尼迪提出的消费者四项权利是安全权、了解权（知情权）、选择权和意见受尊重权。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s064",
          "section": "课程作业",
          "number": 64,
          "type": "single",
          "stem": "经理依据普遍原则反思现行规则是否损害基本权利，最接近哪个层次?",
          "options": [
            {
              "key": "A",
              "text": "单纯逃避处罚阶段"
            },
            {
              "key": "B",
              "text": "前习俗层次"
            },
            {
              "key": "C",
              "text": "单纯寻求认同阶段"
            },
            {
              "key": "D",
              "text": "后习俗层次"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "依据普遍原则反思现行规则是否损害基本权利，接近后习俗层次。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s065",
          "section": "课程作业",
          "number": 65,
          "type": "single",
          "stem": "某企业在制定员工福利政策时，不仅考虑企业成本，还综合评估员工、消费者及其他受影响群体的利益与损失，并选择总体净效用最大的方案。这种判断主要体现了（ ）。",
          "options": [
            {
              "key": "A",
              "text": "康德义务论"
            },
            {
              "key": "B",
              "text": "美德论"
            },
            {
              "key": "C",
              "text": "伦理利己主义"
            },
            {
              "key": "D",
              "text": "功利主义"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "综合评估受影响各方的利益与损失并选择总体净效用最大的方案，体现功利主义。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s066",
          "section": "课程作业",
          "number": 66,
          "type": "single",
          "stem": "某平台推出免费服务，改善了多数用户的体验。为优化服务，平台在未告知用户的情况下，将少数用户可识别身份的购物记录提供给合作方。按照权利伦理，下列评价最恰当的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "应主要依据获得便利的用户人数评价这一做法"
            },
            {
              "key": "B",
              "text": "应主要依据合作方的数据保护能力评价这一做法"
            },
            {
              "key": "C",
              "text": "应主要依据该做法是否违反了平台与合作方之间的合同约定"
            },
            {
              "key": "D",
              "text": "应审视平台是否尊重了相关用户对个人信息的权利"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "权利伦理要求审视平台是否尊重了相关用户对个人信息的权利，而非只看多数人受益或合同约定。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s067",
          "section": "课程作业",
          "number": 67,
          "type": "single",
          "stem": "伦理与道德作为规范，若要区分，伦理是指（ ）",
          "options": [
            {
              "key": "A",
              "text": "个人依据内心信念形成并自觉遵守的行为准则"
            },
            {
              "key": "B",
              "text": "给定条件下所有理性人都会同意的行为标准"
            },
            {
              "key": "C",
              "text": "一个社会或群体实际倡导的行为标准"
            },
            {
              "key": "D",
              "text": "组织通过正式制度明文规定并强制执行的行为准则"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "伦理可指给定条件下所有理性人都会同意的行为标准。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s068",
          "section": "课程作业",
          "number": 68,
          "type": "single",
          "stem": "商家以“同行普遍采用这种促销方式”为理由证明自身行为的正当性，其主要错误在于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "忽视了行业惯例对经营行为的影响"
            },
            {
              "key": "B",
              "text": "过度强调了消费者的个人偏好"
            },
            {
              "key": "C",
              "text": "将描述性事实直接作为规范性结论的依据"
            },
            {
              "key": "D",
              "text": "混淆了企业的经济利益与经营效率"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "以“同行普遍这样做”证明行为正当，错误在于将描述性事实直接当作规范性结论的依据。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s069",
          "section": "课程作业",
          "number": 69,
          "type": "single",
          "stem": "多人共同参与后，每人都认为责任不在自己，属于什么?",
          "options": [
            {
              "key": "A",
              "text": "责任扩散"
            },
            {
              "key": "B",
              "text": "后果弱化"
            },
            {
              "key": "C",
              "text": "责任归因"
            },
            {
              "key": "D",
              "text": "责任转移"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "多人共同参与后每个人都认为责任不在自己，属于责任扩散。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s070",
          "section": "课程作业",
          "number": 70,
          "type": "single",
          "stem": "从企业伦理的角度来看，下列关于高管薪酬设计的做法，不合理的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "通过长期激励机制兼顾企业的短期利益和长期利益"
            },
            {
              "key": "B",
              "text": "由具有独立性的薪酬委员会制定薪酬标准"
            },
            {
              "key": "C",
              "text": "将高管薪酬与其对公司业绩的实际贡献相联系"
            },
            {
              "key": "D",
              "text": "主要依据人才市场同类岗位的价格水平确定薪酬，内部收入差距不作为设计的约束条件"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "高管薪酬设计只依据市场水平、不把内部收入差距作为约束条件，是不合理的做法。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s071",
          "section": "课程作业",
          "number": 71,
          "type": "single",
          "stem": "埃尔金顿提出的“三重底线”所包含的三个维度是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "环境、社会、治理"
            },
            {
              "key": "B",
              "text": "经济、社会、文化"
            },
            {
              "key": "C",
              "text": "经济、环境、治理"
            },
            {
              "key": "D",
              "text": "经济、环境、社会"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "埃尔金顿提出的“三重底线”包括经济、环境和社会三个维度。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s072",
          "section": "课程作业",
          "number": 72,
          "type": "single",
          "stem": "公司面对复杂伦理争议，首先应避免什么?",
          "options": [
            {
              "key": "A",
              "text": "说明伦理判断的理由"
            },
            {
              "key": "B",
              "text": "识别受到影响的利益相关者"
            },
            {
              "key": "C",
              "text": "提出多个可行方案"
            },
            {
              "key": "D",
              "text": "未核实事实就直接作道德定性"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "面对复杂伦理争议，首先应核实事实，避免未核实事实就作道德定性。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s073",
          "section": "课程作业",
          "number": 73,
          "type": "single",
          "stem": "关于“伦理”与“道德”的区分，下列表述正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "伦理关注行为原则，道德关注实际行为，但二者都只具有规范性而不具有描述性"
            },
            {
              "key": "B",
              "text": "伦理主要指组织和社会的外在规范，道德主要指个人的内在品质，二者范围互不重叠"
            },
            {
              "key": "C",
              "text": "伦理用于评价正式制度，道德用于评价社会习俗，因此同一行为不能同时接受两种评价"
            },
            {
              "key": "D",
              "text": "伦理主要指处理人际关系的规范，道德既可指处理人际关系的规范，也可指人的品质"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "伦理主要指处理人际关系的规范，道德既可指处理人际关系的规范，也可指人的品质。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s074",
          "section": "课程作业",
          "number": 74,
          "type": "single",
          "stem": "波特提出的“创造共享价值”（CSV）理念，其核心是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "将社会责任项目与主营业务分开运作，以避免影响经营绩效"
            },
            {
              "key": "B",
              "text": "企业应在利润之外另行安排预算开展慈善捐赠"
            },
            {
              "key": "C",
              "text": "通过降低成本和提高利润间接提升社会福利，无需主动介入社会问题"
            },
            {
              "key": "D",
              "text": "把社会问题的解决嵌入企业战略与价值链，使社会价值与经济价值同时创造"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "创造共享价值强调把社会问题的解决嵌入企业战略与价值链，使社会价值与经济价值同时创造。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s075",
          "section": "课程作业",
          "number": 75,
          "type": "single",
          "stem": "企业提供有需求的产品并维持经营，在卡罗框架中主要体现什么?",
          "options": [
            {
              "key": "A",
              "text": "法律责任"
            },
            {
              "key": "B",
              "text": "慈善责任"
            },
            {
              "key": "C",
              "text": "伦理责任"
            },
            {
              "key": "D",
              "text": "经济责任"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "企业提供有需求的产品并维持经营，主要体现卡罗尔框架中的经济责任。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s076",
          "section": "课程作业",
          "number": 76,
          "type": "single",
          "stem": "下列哪项最符合对企业社会责任的定义?（ ）",
          "options": [
            {
              "key": "A",
              "text": "企业在依法经营的基础上，对产品安全和环境保护承担责任并及时披露相关信息"
            },
            {
              "key": "B",
              "text": "企业在追求利润的同时，通过创造就业、开展公益活动回馈社会，并接受舆论监督"
            },
            {
              "key": "C",
              "text": "企业追求经济利益和自身发展，同时遵守法律法规，主动承担对社会、环境及利益相关者的责任"
            },
            {
              "key": "D",
              "text": "企业追求经济利益，同时依法纳税并回报投资人"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "企业社会责任是指企业在追求经济利益和自身发展的同时遵守法律法规，主动承担对社会、环境及利益相关者的责任。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s077",
          "section": "课程作业",
          "number": 77,
          "type": "single",
          "stem": "某企业调整生产岗位，部分员工需要学习新的操作技能。下列哪项做法最符合企业对员工的责任?（ ）",
          "options": [
            {
              "key": "A",
              "text": "在保障作业安全的同时，为受岗位调整影响的员工提供培训机会"
            },
            {
              "key": "B",
              "text": "向员工提供自愿参加的业余培训，由员工承担费用并自行判断岗位风险"
            },
            {
              "key": "C",
              "text": "为所有转岗员工提供统一操作手册，以形式一致代替针对性的能力评估"
            },
            {
              "key": "D",
              "text": "优先培训原有绩效较高的员工，以培训回报率作为机会分配的主要标准"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "企业调整岗位时应保障作业安全，并为受影响的员工提供培训机会。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s078",
          "section": "课程作业",
          "number": 78,
          "type": "single",
          "stem": "关于同工同酬原则，下列理解正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "承担相同岗位职责的员工应获得相同固定工资，奖金可完全由用工形式决定"
            },
            {
              "key": "B",
              "text": "岗位名称和工作年限相同的员工应获得相同报酬，不再区分绩效差异"
            },
            {
              "key": "C",
              "text": "完成相同工作数量的员工应获得相同报酬，工作质量差异通过培训解决"
            },
            {
              "key": "D",
              "text": "在相同劳动条件下，劳动数量、质量及业绩相同的员工应获得同等劳动报酬"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "同工同酬要求在相同劳动条件下，劳动数量、质量及业绩相同的员工获得同等劳动报酬。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s079",
          "section": "课程作业",
          "number": 79,
          "type": "single",
          "stem": "企业隐瞒上升的供应链排放，却宣传产品“全面低碳”。这属于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "利用信息遗漏进行漂绿"
            },
            {
              "key": "B",
              "text": "创造共享价值"
            },
            {
              "key": "C",
              "text": "明确环境责任边界"
            },
            {
              "key": "D",
              "text": "正常的选择性披露"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "隐瞒上升的供应链排放却宣传“全面低碳”，属于利用信息遗漏进行漂绿。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s080",
          "section": "课程作业",
          "number": 80,
          "type": "single",
          "stem": "在大股东与小股东的利益冲突中，小股东“搭便车”现象指的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "小股东在不满意经营表现时出售股份，以退出替代内部治理"
            },
            {
              "key": "B",
              "text": "小股东通过一致行动集中表决权，以增强对管理层的控制"
            },
            {
              "key": "C",
              "text": "小股东依赖大股东监督经营者而自己不愿承担监督成本，导致监督不足"
            },
            {
              "key": "D",
              "text": "小股东要求获得与大股东相同的信息，但不参与具体经营决策"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "小股东“搭便车”是指其依赖大股东监督经营者而自己不愿承担监督成本，导致监督不足。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s081",
          "section": "课程作业",
          "number": 81,
          "type": "single",
          "stem": "某企业制定绩效考核制度时，允许员工了解评价标准、提出异议，并通过明确的申诉程序要求复核。这些措施主要体现了（ ）。",
          "options": [
            {
              "key": "A",
              "text": "分配公正"
            },
            {
              "key": "B",
              "text": "补偿公正"
            },
            {
              "key": "C",
              "text": "惩罚公正"
            },
            {
              "key": "D",
              "text": "程序公正"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "允许员工了解评价标准、提出异议并通过申诉程序复核，主要体现程序公正。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s082",
          "section": "课程作业",
          "number": 82,
          "type": "single",
          "stem": "绿色购物理念可概括为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "节约为本，压缩消费；避免盲从，理性消费；保护环境，绿色消费"
            },
            {
              "key": "B",
              "text": "量入为出，适度消费；避免盲从，理性消费；保护环境，绿色消费"
            },
            {
              "key": "C",
              "text": "量入为出，适度消费；追求性价比，价格消费；保护环境，绿色消费"
            },
            {
              "key": "D",
              "text": "量入为出，适度消费；避免盲从，理性消费；追求品质，品牌消费"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "绿色购物理念可概括为量入为出、适度消费，避免盲从、理性消费，保护环境、绿色消费。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s083",
          "section": "课程作业",
          "number": 83,
          "type": "single",
          "stem": "下列属于三级价格歧视的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "按照成本加成确定统一价格"
            },
            {
              "key": "B",
              "text": "把市场划分为不同子市场，对同一种商品在不同人群按不同价格销售"
            },
            {
              "key": "C",
              "text": "对每一个消费者都单独确定价格"
            },
            {
              "key": "D",
              "text": "根据消费者购买数量确定价格"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "把市场划分为不同子市场，并对同一种商品在不同人群按不同价格销售，属于三级价格歧视。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s084",
          "section": "课程作业",
          "number": 84,
          "type": "single",
          "stem": "高管奖励只与本季度利润挂钩，最值得警惕什么?",
          "options": [
            {
              "key": "A",
              "text": "奖金依赖当期利润会提高高管对风险的敏感度，从而促使其采取更审慎的决策"
            },
            {
              "key": "B",
              "text": "激励短期行为并忽略长期风险"
            },
            {
              "key": "C",
              "text": "季度利润与股东回报直接相关，因此该安排能够同时兼顾员工和其他利益相关者"
            },
            {
              "key": "D",
              "text": "单一利润指标能够强化结果问责，从而减少管理层操纵信息的空间"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "高管奖励只与本季度利润挂钩，容易激励短期行为并忽略长期风险。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s085",
          "section": "课程作业",
          "number": 85,
          "type": "single",
          "stem": "经理以当地一直如此为由接受强迫劳动，主要犯了什么错误?",
          "options": [
            {
              "key": "A",
              "text": "忽视了跨国公司母国伦理标准应当优先适用的要求"
            },
            {
              "key": "B",
              "text": "过度强调普遍权利原则，忽视了东道国的文化差异"
            },
            {
              "key": "C",
              "text": "混淆了法律合规与道德正当，把东道国法律许可当作充分理由"
            },
            {
              "key": "D",
              "text": "把地方惯例当作充分的伦理正当理由"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "以“当地一直如此”接受强迫劳动，错误在于把地方惯例当作充分的伦理正当理由。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s086",
          "section": "课程作业",
          "number": 86,
          "type": "single",
          "stem": "竞争企业约定统一价格、减少价格竞争，属于什么?",
          "options": [
            {
              "key": "A",
              "text": "价格领导制下跟随者的自发跟价"
            },
            {
              "key": "B",
              "text": "串谋定价"
            },
            {
              "key": "C",
              "text": "正常的产品差异化"
            },
            {
              "key": "D",
              "text": "独立成本定价"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "竞争企业约定统一价格、减少价格竞争，属于串谋定价。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s087",
          "section": "课程作业",
          "number": 87,
          "type": "single",
          "stem": "多家企业价格相近，是否足以认定串谋?",
          "options": [
            {
              "key": "A",
              "text": "价格稳定并持续高于平均成本，足以说明企业之间存在默契协调"
            },
            {
              "key": "B",
              "text": "价格长期相近且企业存在沟通机会，即可形成串谋的事实推定"
            },
            {
              "key": "C",
              "text": "不足，还需分析协调行为及相关证据"
            },
            {
              "key": "D",
              "text": "只有发现书面定价协议才能认定串谋，口头或默示协调不属于串谋"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "仅凭价格相近不足以认定串谋，还需要分析企业之间的协调行为及相关证据。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s088",
          "section": "课程作业",
          "number": 88,
          "type": "single",
          "stem": "人类面临的重大环境问题包括大气污染、温室效应与臭氧层破坏、酸雨、水体污染、海洋污染以及（ ）等。",
          "options": [
            {
              "key": "A",
              "text": "生物多样性下降、能源价格波动、产业结构失衡与地区差距"
            },
            {
              "key": "B",
              "text": "噪声污染、光污染、食品安全风险与收入差距"
            },
            {
              "key": "C",
              "text": "土地荒漠化、森林锐减、固体废弃物污染与人口老龄化"
            },
            {
              "key": "D",
              "text": "生物多样性下降、资源短缺、环境承载压力大"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "人类面临的重大环境问题包括生物多样性下降、资源短缺和环境承载压力大等。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s089",
          "section": "课程作业",
          "number": 89,
          "type": "single",
          "stem": "企业把污染工序转给外部供应商，就声称与己无关，问题在哪里?",
          "options": [
            {
              "key": "A",
              "text": "采购企业只需披露供应链污染信息，具体预防和治理属于供应商内部管理"
            },
            {
              "key": "B",
              "text": "供应商具有独立法人地位，原则上切断了采购企业与污染结果之间的责任联系"
            },
            {
              "key": "C",
              "text": "忽视了经营链条中的环境影响和责任联系"
            },
            {
              "key": "D",
              "text": "外包合同将生产控制权转移给供应商，因此相应伦理责任也随经营权一并转移"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "把污染工序转给供应商就声称与己无关，忽视了经营链条中的环境影响和责任联系。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s090",
          "section": "课程作业",
          "number": 90,
          "type": "single",
          "stem": "伦理相对主义的主要局限是什么?",
          "options": [
            {
              "key": "A",
              "text": "容易降低跨国企业内部标准的一致性，从而增加合规管理成本"
            },
            {
              "key": "B",
              "text": "容易把当地群体的接受视为行为正当性的充分条件"
            },
            {
              "key": "C",
              "text": "容易以当地惯例为由放弃对严重伤害的批判"
            },
            {
              "key": "D",
              "text": "容易以普遍原则为由忽视地方文化对伦理判断的合理影响"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "伦理相对主义容易以当地惯例为由放弃对严重伤害的批判。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s091",
          "section": "课程作业",
          "number": 91,
          "type": "single",
          "stem": "跨国公司在国际经营时面临的典型伦理问题包括（ ）",
          "options": [
            {
              "key": "A",
              "text": "有害产业转移、品牌控制、组织构架、领导风格"
            },
            {
              "key": "B",
              "text": "转移价格、有害产业转移、员工培训、股东分红"
            },
            {
              "key": "C",
              "text": "市场歧视、产品质量、技术创新、品牌控制"
            },
            {
              "key": "D",
              "text": "市场歧视、转移价格、有害产业转移、品牌控制"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "跨国公司国际经营中的典型伦理问题包括市场歧视、转移价格、有害产业转移和品牌控制。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s092",
          "section": "课程作业",
          "number": 92,
          "type": "single",
          "stem": "商家长期低于成本销售，迫使竞争者退出后再提价。这最可能属于哪种定价行为?（ ）",
          "options": [
            {
              "key": "A",
              "text": "歧视性定价"
            },
            {
              "key": "B",
              "text": "串谋定价"
            },
            {
              "key": "C",
              "text": "掠夺性定价"
            },
            {
              "key": "D",
              "text": "促销性低价"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "长期低于成本销售以迫使竞争者退出后再提价，最可能属于掠夺性定价。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s093",
          "section": "课程作业",
          "number": 93,
          "type": "single",
          "stem": "罗尔斯正义论中的“差别原则”主张（ ）。",
          "options": [
            {
              "key": "A",
              "text": "只要不平等能够提高社会总体福利，就符合正义要求"
            },
            {
              "key": "B",
              "text": "不平等只有在最有利于处境最差者时才是正义的"
            },
            {
              "key": "C",
              "text": "收入和财富应按照市场贡献分配，国家不应关注最不利者的处境"
            },
            {
              "key": "D",
              "text": "只要职位向所有人形式开放，收入差异的结果就不需要进一步评价"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "罗尔斯差别原则主张不平等只有在最有利于处境最差者时才是正义的。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s094",
          "section": "课程作业",
          "number": 94,
          "type": "single",
          "stem": "ESG概念最早由下列哪一主体在2004年的报告中正式提出（ ）。",
          "options": [
            {
              "key": "A",
              "text": "世界银行集团发布的《环境与社会框架》"
            },
            {
              "key": "B",
              "text": "全球报告倡议组织（GRI）发布的《可持续发展报告指南》"
            },
            {
              "key": "C",
              "text": "联合国责任投资原则组织（UN PRI）发布的《责任投资原则》"
            },
            {
              "key": "D",
              "text": "联合国全球契约发布的《Who Cares Wins》报告"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "ESG 概念最早由联合国全球契约在 2004 年发布的《Who Cares Wins》报告中正式提出。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s095",
          "section": "课程作业",
          "number": 95,
          "type": "single",
          "stem": "某企业收到消费者反馈，发现一批产品在正常使用时可能出现故障。企业主动通知购买者并提供检测服务。这主要体现了：（ ）",
          "options": [
            {
              "key": "A",
              "text": "供应链管理中的供应商责任"
            },
            {
              "key": "B",
              "text": "社区关系与公共参与"
            },
            {
              "key": "C",
              "text": "消费者权益与产品责任"
            },
            {
              "key": "D",
              "text": "员工健康与安全保障"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "企业主动通知购买者并提供检测服务，主要体现消费者权益与产品责任。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s096",
          "section": "课程作业",
          "number": 96,
          "type": "single",
          "stem": "把弗里德曼的观点理解成只要赚钱就可以，主要遗漏了什么?",
          "options": [
            {
              "key": "A",
              "text": "应当优先实现社会目标，利润只是实现这些目标的手段"
            },
            {
              "key": "B",
              "text": "必须以利益相关者的整体利益而不是所有者利益作为经营目标"
            },
            {
              "key": "C",
              "text": "遵守法律与基本伦理规则的约束"
            },
            {
              "key": "D",
              "text": "必须把部分利润用于公益捐赠，以证明其承担了社会责任"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "把弗里德曼观点理解为“只要赚钱就可以”，主要遗漏了遵守法律与基本伦理规则的约束。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s097",
          "section": "课程作业",
          "number": 97,
          "type": "single",
          "stem": "某企业宣称将大幅减少污染，却没有明确负责部门，也未定期核查相关数据。下列哪项措施最有助于落实这一承诺?（ ）",
          "options": [
            {
              "key": "A",
              "text": "聘请第三方在年末核验排放结果，以外部鉴证替代内部责任分工"
            },
            {
              "key": "B",
              "text": "在年度报告中设置量化减排目标，由披露压力推动各部门自行落实"
            },
            {
              "key": "C",
              "text": "将减排任务交由环保部门负责，但不把执行结果纳入管理层定期审议"
            },
            {
              "key": "D",
              "text": "明确责任人，建立数据核查和向管理层报告的流程"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "落实减排承诺需要明确责任人，建立数据核查和向管理层报告的流程。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s098",
          "section": "课程作业",
          "number": 98,
          "type": "single",
          "stem": "会计师事务所的责任是提供独立的第三方审计，虽然其雇主是被审计单位，但主要责任是为（ ）服务。",
          "options": [
            {
              "key": "A",
              "text": "制定审计规则并对会计师事务所实施监管的政府部门"
            },
            {
              "key": "B",
              "text": "支付审计费用并直接使用审计报告的被审计单位管理层"
            },
            {
              "key": "C",
              "text": "第三方和公众利益"
            },
            {
              "key": "D",
              "text": "承担资本风险并通过股东会聘任审计机构的现有股东"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "注册会计师审计虽然由被审计单位支付费用，但主要责任是为第三方和公众利益服务。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s099",
          "section": "课程作业",
          "number": 99,
          "type": "single",
          "stem": "在卡罗尔的企业社会责任金字塔模型中，位于最顶层的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "经济责任"
            },
            {
              "key": "B",
              "text": "伦理责任"
            },
            {
              "key": "C",
              "text": "慈善责任"
            },
            {
              "key": "D",
              "text": "法律责任"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "卡罗尔企业社会责任金字塔模型的最顶层是慈善责任。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s100",
          "section": "课程作业",
          "number": 100,
          "type": "single",
          "stem": "销售人员明知隐瞒产品缺陷能够提高业绩，却仍然坚持如实告知消费者，这主要体现了（ ）。",
          "options": [
            {
              "key": "A",
              "text": "道德情感"
            },
            {
              "key": "B",
              "text": "道德评价"
            },
            {
              "key": "C",
              "text": "道德意志"
            },
            {
              "key": "D",
              "text": "道德认识"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "明知隐瞒产品缺陷能提高业绩却仍坚持如实告知，主要体现道德意志。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s101",
          "section": "课程作业",
          "number": 101,
          "type": "single",
          "stem": "员工不收回扣只是因为害怕处罚，最接近哪个道德发展层次?",
          "options": [
            {
              "key": "A",
              "text": "习俗层次"
            },
            {
              "key": "B",
              "text": "后习俗层次"
            },
            {
              "key": "C",
              "text": "普遍伦理原则阶段"
            },
            {
              "key": "D",
              "text": "前习俗层次"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "员工不收回扣只是因为害怕处罚，最接近前习俗层次。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s102",
          "section": "课程作业",
          "number": 102,
          "type": "single",
          "stem": "员工发现产品检测数据疑似造假，但证据不完整。负责任的举报方式是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "立即公开全部内部资料"
            },
            {
              "key": "B",
              "text": "未经正式确认前始终保持沉默"
            },
            {
              "key": "C",
              "text": "先核实并内部举报，必要时向有权机构披露"
            },
            {
              "key": "D",
              "text": "匿名发布未经核实的全部线索"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "发现产品检测数据疑似造假但证据不完整，应先核实并内部举报，必要时向有权机构披露。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s103",
          "section": "课程作业",
          "number": 103,
          "type": "single",
          "stem": "企业科技伦理的实质与目标是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "在不违反法律的前提下，使技术创新带来的经济收益最大化"
            },
            {
              "key": "B",
              "text": "在尊重科技自主发展规律的前提下，减少外部伦理审查对研发的干预"
            },
            {
              "key": "C",
              "text": "使科技进步与发展服务于全人类，不危害人类自身"
            },
            {
              "key": "D",
              "text": "使科技创新成果优先服务于企业自身的竞争优势和股东利益"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "企业科技伦理的实质与目标是使科技进步与发展服务于全人类，不危害人类自身。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s104",
          "section": "课程作业",
          "number": 104,
          "type": "single",
          "stem": "广告中的产品性能数据真实，却隐瞒了影响实际使用效果的关键测试条件。这属于哪类广告?（ ）",
          "options": [
            {
              "key": "A",
              "text": "半真实广告"
            },
            {
              "key": "B",
              "text": "欺骗性广告"
            },
            {
              "key": "C",
              "text": "不真实广告"
            },
            {
              "key": "D",
              "text": "吹捧性广告"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "广告中性能数据真实却隐瞒影响使用效果的关键测试条件，属于半真实广告。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s105",
          "section": "课程作业",
          "number": 105,
          "type": "single",
          "stem": "弗里德曼认为企业应当对（ ）负责。",
          "options": [
            {
              "key": "A",
              "text": "股东、员工以及其他承担企业经营风险的内部利益相关者"
            },
            {
              "key": "B",
              "text": "股东"
            },
            {
              "key": "C",
              "text": "所有受到企业活动影响的利益相关者，并在其间保持同等平衡"
            },
            {
              "key": "D",
              "text": "股东和债权人，因为二者都向企业提供了资本"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "弗里德曼认为企业应当对股东负责。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s106",
          "section": "课程作业",
          "number": 106,
          "type": "single",
          "stem": "与古典企业相比，最能体现公司制度特征的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "公司必须通过公开发行股票融资"
            },
            {
              "key": "B",
              "text": "公司股东承担有限责任"
            },
            {
              "key": "C",
              "text": "公司由职业经理人负责日常经营"
            },
            {
              "key": "D",
              "text": "公司的规模通常大于古典企业"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "与古典企业相比，公司制度的重要特征之一是股东承担有限责任。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s107",
          "section": "课程作业",
          "number": 107,
          "type": "single",
          "stem": "ESG投资中的“负面筛选”策略，其典型做法是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "以股东身份积极参与公司治理，推动企业改善ESG表现"
            },
            {
              "key": "B",
              "text": "选择同行业内ESG表现最好的公司进行投资"
            },
            {
              "key": "C",
              "text": "将烟草、赌博、争议性武器等ESG表现较差的公司或行业排除在投资组合之外"
            },
            {
              "key": "D",
              "text": "把ESG因素与财务因素全面整合进投资决策"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "负面筛选策略将烟草、赌博、争议性武器等 ESG 表现较差的公司或行业排除在投资组合之外。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s108",
          "section": "课程作业",
          "number": 108,
          "type": "single",
          "stem": "关于企业利益相关者的识别，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "只有与企业存在直接经济往来的人才属于利益相关者"
            },
            {
              "key": "B",
              "text": "利益相关者必须具备影响企业决策的能力"
            },
            {
              "key": "C",
              "text": "利益相关者必须同时具有利益、权利和所有权"
            },
            {
              "key": "D",
              "text": "能够影响企业活动或受到企业活动影响的个人、群体和组织均可纳入识别范围"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "利益相关者的识别范围包括能够影响企业活动或受到企业活动影响的个人、群体和组织。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s109",
          "section": "课程作业",
          "number": 109,
          "type": "single",
          "stem": "保护生物多样性为何不能只看某一种有经济价值的生物?",
          "options": [
            {
              "key": "A",
              "text": "优先保护对生产和食物供给贡献最大的关键物种，即可维持生态系统稳定"
            },
            {
              "key": "B",
              "text": "市场价格能够综合反映物种稀缺性，可作为生态价值的主要替代指标"
            },
            {
              "key": "C",
              "text": "生态系统依赖多种生物及其相互关系"
            },
            {
              "key": "D",
              "text": "对高经济价值物种实施迁地保护，可以替代对其原有生态关系的保护"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "生态系统依赖多种生物及其相互关系，因此保护生物多样性不能只看某一种有经济价值的生物。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s110",
          "section": "课程作业",
          "number": 110,
          "type": "single",
          "stem": "企业能够成为道德行为主体的重要依据是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业取得独立法人资格后，其法律责任可以直接转化为完整的道德主体资格"
            },
            {
              "key": "B",
              "text": "企业能够通过组织目标、制度和决策机制形成整体行为"
            },
            {
              "key": "C",
              "text": "企业决策由多名成员共同作出，因此相关个人责任可由组织责任统一吸收"
            },
            {
              "key": "D",
              "text": "企业成员形成共同价值判断，表明企业具备与自然人相同的道德心理结构"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "企业能够通过组织目标、制度和决策机制形成整体行为，这是其成为道德行为主体的重要依据。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s111",
          "section": "课程作业",
          "number": 111,
          "type": "single",
          "stem": "某企业发布声明，承诺减少污染并保护消费者。投资者进一步要求企业披露排放数据、产品投诉处理情况和内部监督机制。投资者的要求主要体现：（ ）",
          "options": [
            {
              "key": "A",
              "text": "以披露信息的数量评价企业责任水平，披露越充分意味着责任表现越好"
            },
            {
              "key": "B",
              "text": "用可核查的信息评价责任管理与风险"
            },
            {
              "key": "C",
              "text": "用环境与投诉指标评价企业声誉，而不涉及经营稳定性和治理有效性"
            },
            {
              "key": "D",
              "text": "通过公开数据把环境与消费者责任转移给投资者和社区进行监督"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "投资者要求披露排放数据、投诉处理情况和内部监督机制，主要体现用可核查的信息评价企业责任管理与风险。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s112",
          "section": "课程作业",
          "number": 112,
          "type": "single",
          "stem": "根据卡罗尔的企业社会责任理论，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业履行法律责任后，其余社会责任均属于可以自主选择的慈善责任。"
            },
            {
              "key": "B",
              "text": "经济责任属于企业经营目标，不属于社会责任的组成部分。"
            },
            {
              "key": "C",
              "text": "企业社会责任包括经济、法律、道德和慈善四个维度，不同责任之间可能存在交叉。"
            },
            {
              "key": "D",
              "text": "企业只有依次完成经济责任、法律责任和道德责任后，才能开始履行慈善责任。"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "卡罗尔理论认为企业社会责任包括经济、法律、道德和慈善四个维度，不同责任之间可能存在交叉。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s113",
          "section": "课程作业",
          "number": 113,
          "type": "single",
          "stem": "《黑神话：悟空》研发中采用液体冷却技术使能源消耗降低约30%，从ESG角度看，这主要体现（ ）。",
          "options": [
            {
              "key": "A",
              "text": "社会（S）维度"
            },
            {
              "key": "B",
              "text": "环境（"
            },
            {
              "key": "C",
              "text": "与社会（S）同等直接，无法区分主要维度"
            },
            {
              "key": "D",
              "text": "环境（E）维度"
            },
            {
              "key": "E",
              "text": "治理（G）维度"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "采用液体冷却技术使能源消耗降低，主要体现环境（E）维度。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s114",
          "section": "课程作业",
          "number": 114,
          "type": "single",
          "stem": "信息茧房在个体层面带来的伦理风险，主要表现为（ ）。",
          "options": [
            {
              "key": "A",
              "text": "隐私权让渡、平等性丧失与自主性让渡"
            },
            {
              "key": "B",
              "text": "群体极化与社会粘性降低"
            },
            {
              "key": "C",
              "text": "就业机会减少与贫富差距扩大"
            },
            {
              "key": "D",
              "text": "平台垄断、价格歧视与信息不对称"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "信息茧房在个体层面主要表现为隐私权让渡、平等性丧失与自主性让渡。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s115",
          "section": "课程作业",
          "number": 115,
          "type": "single",
          "stem": "关于企业道德与员工个人道德的关系，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业形成稳定的道德管理制度后，员工责任主要转化为遵守组织程序的责任"
            },
            {
              "key": "B",
              "text": "企业道德既包含员工的道德品质，也包含企业整体的道德文化"
            },
            {
              "key": "C",
              "text": "企业道德主要取决于多数员工的个人品德，制度和文化只发挥辅助作用"
            },
            {
              "key": "D",
              "text": "只要关键决策者具有良好品德，企业制度中的伦理缺陷通常不会影响整体表现"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "企业道德既包含员工的道德品质，也包含企业整体的道德文化。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s116",
          "section": "课程作业",
          "number": 116,
          "type": "single",
          "stem": "伦理相关行为是指受一定意识支配且涉及有害或有利于他人或社会的行为，它具有（ ）",
          "options": [
            {
              "key": "A",
              "text": "法律意义"
            },
            {
              "key": "B",
              "text": "经济意义"
            },
            {
              "key": "C",
              "text": "道德意义"
            },
            {
              "key": "D",
              "text": "社会意义"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "伦理相关行为是受一定意识支配且涉及他人或社会利害的行为，具有道德意义。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s117",
          "section": "课程作业",
          "number": 117,
          "type": "single",
          "stem": "企业节约资源的责任与哪种认识相一致?",
          "options": [
            {
              "key": "A",
              "text": "资源开发受稀缺性和生态条件约束"
            },
            {
              "key": "B",
              "text": "资源节约主要适用于不可再生资源，可再生资源只需控制开采总量"
            },
            {
              "key": "C",
              "text": "技术替代会逐步消除资源稀缺，因此企业责任应重点放在研发而非当期节约"
            },
            {
              "key": "D",
              "text": "市场价格能够充分反映资源稀缺程度，企业按价格购买即可完成节约责任"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "企业节约资源的责任与资源开发受稀缺性和生态条件约束的认识相一致。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s118",
          "section": "课程作业",
          "number": 118,
          "type": "single",
          "stem": "功利主义是结果论的代表性理论，它主张判断行为道德与否应依据（ ）",
          "options": [
            {
              "key": "A",
              "text": "行为的动机是否善良"
            },
            {
              "key": "B",
              "text": "行为是否使行为者自身的长远利益最大化"
            },
            {
              "key": "C",
              "text": "行为是否出自品德高尚者的稳定性格"
            },
            {
              "key": "D",
              "text": "行为所产生的总效用"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "功利主义是结果论的代表，主张依据行为所产生的总效用判断行为是否道德。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s119",
          "section": "课程作业",
          "number": 119,
          "type": "single",
          "stem": "企业道德文化是企业管理者和员工有关道德的（ ），这些观念被实践证明是正确恰当的，也因此被传授给新成员。",
          "options": [
            {
              "key": "A",
              "text": "多数员工个人道德态度的简单汇总及其平均水平"
            },
            {
              "key": "B",
              "text": "由高层管理者形成并通过命令传递的个人价值判断"
            },
            {
              "key": "C",
              "text": "写入伦理守则、奖惩制度和合规程序的正式规范体系"
            },
            {
              "key": "D",
              "text": "共享观念"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "企业道德文化是管理者和员工有关道德的共享观念，并被传授给新成员。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s120",
          "section": "课程作业",
          "number": 120,
          "type": "single",
          "stem": "员工在严重胁迫下参与错误行为，应如何分析其责任?",
          "options": [
            {
              "key": "A",
              "text": "只要行为与损害存在因果联系，就应认定行为者承担完整责任"
            },
            {
              "key": "B",
              "text": "胁迫只有在威胁本身违法时才会降低责任，否则不影响自由选择程度"
            },
            {
              "key": "C",
              "text": "考虑胁迫和自由程度，不机械认定完全免责或同责"
            },
            {
              "key": "D",
              "text": "上级命令消除了员工的独立意图，因此员工只承担因果责任而不承担道德责任"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "员工在严重胁迫下参与错误行为，应考虑胁迫程度和自由选择程度，不能机械认定完全免责或同责。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s121",
          "section": "课程作业",
          "number": 121,
          "type": "single",
          "stem": "某企业在招聘危险岗位员工时，已经告知相关工作风险，并承诺支付较高的岗位津贴。关于该企业的工作安全责任，下列说法正确的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业提供保险和个人防护用品后，可以将安全培训交由员工自主完成"
            },
            {
              "key": "B",
              "text": "企业仍应提供必要的安全保障、开展安全培训并进行监督检查"
            },
            {
              "key": "C",
              "text": "员工在充分知情并获得风险津贴后，剩余职业风险可以主要由员工承担"
            },
            {
              "key": "D",
              "text": "企业达到法定安全标准即可推定责任已经履行，额外保障属于福利安排"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "即使已告知风险并支付岗位津贴，企业仍应提供必要的安全保障、开展安全培训并进行监督检查。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s122",
          "section": "课程作业",
          "number": 122,
          "type": "single",
          "stem": "权利论分析与单纯计算总体收益相比，特别强调什么?",
          "options": [
            {
              "key": "A",
              "text": "决策是否能使受影响者的总体效用最大化"
            },
            {
              "key": "B",
              "text": "决策程序是否经过充分协商并获得多数当事人同意"
            },
            {
              "key": "C",
              "text": "个人受到尊重和保护的道德权利"
            },
            {
              "key": "D",
              "text": "决策者是否基于职责履行了对企业所有者的忠实义务"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "权利论分析与单纯计算总体收益相比，特别强调个人受到尊重和保护的道德权利。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s123",
          "section": "课程作业",
          "number": 123,
          "type": "single",
          "stem": "评标委员的近亲属在投标企业任职。即使其自认客观，也应（ ）。",
          "options": [
            {
              "key": "A",
              "text": "评标结束后再说明关系"
            },
            {
              "key": "B",
              "text": "出现实际偏袒后再回避"
            },
            {
              "key": "C",
              "text": "主动披露关系并按规定回避"
            },
            {
              "key": "D",
              "text": "未收取利益即可继续评标"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "评标委员的近亲属在投标企业任职时，应主动披露关系并按规定回避。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s124",
          "section": "课程作业",
          "number": 124,
          "type": "single",
          "stem": "跨国公司对东道国的责任不只是不造成伤害，还包括什么?",
          "options": [
            {
              "key": "A",
              "text": "在经营所在地区承担公共服务职能，以企业资源替代当地公共机构"
            },
            {
              "key": "B",
              "text": "优先向东道国转移先进技术，即使当地需求与承接能力尚不明确"
            },
            {
              "key": "C",
              "text": "带来利益并为当地发展作出贡献"
            },
            {
              "key": "D",
              "text": "遵守东道国法律并避免直接损害，即可完成跨国经营的基本责任"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "跨国公司对东道国的责任不只是不造成伤害，还包括带来利益并为当地发展作出贡献。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s125",
          "section": "课程作业",
          "number": 125,
          "type": "single",
          "stem": "某企业计划利用用户数据改进服务，预计能让多数用户受益。管理层评估这一计划时，哪项问题最符合权利伦理的思路?（ ）",
          "options": [
            {
              "key": "A",
              "text": "数据使用是否尊重每位用户的隐私与自主选择?"
            },
            {
              "key": "B",
              "text": "新服务能否使用户总体满意度提高?"
            },
            {
              "key": "C",
              "text": "多数用户受益的程度是否超过少数用户可能承受的隐私风险?"
            },
            {
              "key": "D",
              "text": "数据使用方案是否已经过法务部门审核并取得合规意见?"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "权利伦理的思路关注数据使用是否尊重每位用户的隐私与自主选择。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s126",
          "section": "课程作业",
          "number": 126,
          "type": "single",
          "stem": "契约论认为企业对消费者责任的主要基础是什么?",
          "options": [
            {
              "key": "A",
              "text": "企业在行业中的规模排名和市场地位"
            },
            {
              "key": "B",
              "text": "双方形成的契约关系"
            },
            {
              "key": "C",
              "text": "社会公众对企业的普遍道德期待"
            },
            {
              "key": "D",
              "text": "消费者与企业之间的信息和能力差距"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "契约论认为企业对消费者责任的主要基础是双方形成的契约关系。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s127",
          "section": "课程作业",
          "number": 127,
          "type": "single",
          "stem": "知道某方案不道德却仍执行，说明什么?",
          "options": [
            {
              "key": "A",
              "text": "只要组织制定了伦理守则，员工的行为就会与其道德判断保持一致"
            },
            {
              "key": "B",
              "text": "道德判断能力一旦形成，就会稳定地转化为一致的道德行为"
            },
            {
              "key": "C",
              "text": "道德判断不必然转化为道德行为"
            },
            {
              "key": "D",
              "text": "企业缺乏明确的伦理规范，因此员工无法形成道德判断"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "知道某方案不道德却仍执行，说明道德判断不必然转化为道德行为。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s128",
          "section": "课程作业",
          "number": 128,
          "type": "single",
          "stem": "某企业为提高销售业绩，要求员工向消费者隐瞒产品的重要限制条件。即使这一做法短期内能够增加企业收入，按照康德义务论，最直接的伦理问题在于（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业未能实现所有利益相关者的总效用最大化"
            },
            {
              "key": "B",
              "text": "将消费者仅仅作为实现销售目标的工具，未充分尊重其作为目的的地位"
            },
            {
              "key": "C",
              "text": "企业缺乏对员工个人处境的特殊关怀"
            },
            {
              "key": "D",
              "text": "企业没有按照员工贡献合理分配销售奖金"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "按康德义务论，要求员工隐瞒重要限制条件，是把消费者仅仅作为实现销售目标的工具，未尊重其作为目的的地位。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s129",
          "section": "课程作业",
          "number": 129,
          "type": "single",
          "stem": "某食品企业发现一批已售产品可能存在安全隐患。下列哪项最直接体现企业对消费者的责任?（ ）",
          "options": [
            {
              "key": "A",
              "text": "在后续产品中增加质量抽检，并向消费者提供延长保修期作为补偿"
            },
            {
              "key": "B",
              "text": "停止销售涉事批次，及时通知消费者，并对已售产品按规定采取处理和召回措施"
            },
            {
              "key": "C",
              "text": "暂停涉事批次的继续销售，并通过经销商渠道优先处理库存产品"
            },
            {
              "key": "D",
              "text": "立即启动内部原因调查，待确认缺陷成因后再决定是否通知消费者"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "发现已售产品可能存在安全隐患，最直接体现消费者责任的做法是停止销售涉事批次、及时通知消费者，并按规定处理和召回。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s130",
          "section": "课程作业",
          "number": 130,
          "type": "single",
          "stem": "某大型采购商将产品安全列为供应商的采购条件。一家制造企业改进质量控制与检测流程，确认产品达到采购商要求后，获得了新的采购合同。企业的责任表现主要通过什么方式影响营业收入?（ ）",
          "options": [
            {
              "key": "A",
              "text": "满足客户采购标准，获得订单"
            },
            {
              "key": "B",
              "text": "通过提升公益形象增加品牌好感度，从而带动消费者购买"
            },
            {
              "key": "C",
              "text": "通过规避法律处罚减少经营支出，间接增加当期收益"
            },
            {
              "key": "D",
              "text": "通过减少检测环节缩短交付周期，提高库存周转率"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "企业改进质量控制与检测流程以满足采购商的产品安全采购条件，从而获得新订单，主要通过满足客户采购标准影响营业收入。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s131",
          "section": "课程作业",
          "number": 131,
          "type": "single",
          "stem": "产品经过合理检测，仍因无法预见的缺陷造成消费者损失。根据社会成本论，生产者应当如何承担责任?（ ）",
          "options": [
            {
              "key": "A",
              "text": "承担产品缺陷造成的损害成本"
            },
            {
              "key": "B",
              "text": "将不可预见风险交由保险或公共救济承担，生产者只承担预防费用"
            },
            {
              "key": "C",
              "text": "按照生产者与消费者的信息能力分担损失，由消费者承担不可预见部分"
            },
            {
              "key": "D",
              "text": "仅对合理检测能够发现的风险负责，无法预见的缺陷不进入责任范围"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "根据社会成本论，产品经合理检测仍因不可预见缺陷造成消费者损失时，生产者应承担该缺陷造成的损害成本。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s132",
          "section": "课程作业",
          "number": 132,
          "type": "single",
          "stem": "下列属于“系统伦理问题”的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "某销售人员在具体交易中的道德选择"
            },
            {
              "key": "B",
              "text": "某部门内部同事之间的利益冲突"
            },
            {
              "key": "C",
              "text": "某企业内部的绩效考核政策是否合理"
            },
            {
              "key": "D",
              "text": "企业运行过程中关乎社会、政治、法律、经济、资源与环境的问题"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "系统伦理问题是指企业运行过程中关乎社会、政治、法律、经济、资源与环境的问题。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s133",
          "section": "课程作业",
          "number": 133,
          "type": "single",
          "stem": "可持续消费中的“适度消费原则”是指（ ）。",
          "options": [
            {
              "key": "A",
              "text": "维持既有消费总量，但把普通产品全部替换为带有绿色标识的产品"
            },
            {
              "key": "B",
              "text": "以符合可持续发展速度消耗产品和资源，反对过度消费和过分节约"
            },
            {
              "key": "C",
              "text": "将资源消费尽量推迟到未来，以减轻当代人的环境责任"
            },
            {
              "key": "D",
              "text": "把消费压缩到维持基本生存的最低程度，以减少任何新增资源使用"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "适度消费原则指以符合可持续发展速度消耗产品和资源，反对过度消费和过分节约。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s134",
          "section": "课程作业",
          "number": 134,
          "type": "single",
          "stem": "某企业生产活动带来较高利润，但部分环境损害由周边居民和社会承担，且这些损害没有充分反映在产品价格中。这一现象最直接体现了市场调节的哪种局限（ ）。",
          "options": [
            {
              "key": "A",
              "text": "企业拥有市场势力并提高产品价格，使消费者剩余转化为企业利润"
            },
            {
              "key": "B",
              "text": "信息不对称使居民无法准确识别污染程度，因而导致企业产品价格偏离均衡价格"
            },
            {
              "key": "C",
              "text": "外部效果使企业私人成本与社会成本产生差异。"
            },
            {
              "key": "D",
              "text": "环境资源具有公共品属性，使居民倾向于搭便车并减少对企业污染治理的监督"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "外部效果使企业私人成本与社会成本产生差异，部分环境损害由周边居民和社会承担，体现市场调节的局限。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s135",
          "section": "课程作业",
          "number": 135,
          "type": "single",
          "stem": "某互联网平台向用户提供个性化服务，但要求用户必须同意收集与服务无直接关系的个人信息，否则无法使用基本功能。从权利论角度看，最需要关注的是（ ）。",
          "options": [
            {
              "key": "A",
              "text": "用户的自主选择及相关道德权利是否得到尊重"
            },
            {
              "key": "B",
              "text": "平台收集的数据能否增加广告收入"
            },
            {
              "key": "C",
              "text": "平台是否向所有用户采用相同的收费标准"
            },
            {
              "key": "D",
              "text": "数据收集是否有利于提高平台竞争力"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "强制用户同意收集无关个人信息，权利论视角最关注用户的自主选择及相关道德权利是否得到尊重。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s136",
          "section": "课程作业",
          "number": 136,
          "type": "single",
          "stem": "某企业为社区居民制定支持计划。哪种工作方式最符合关怀伦理?（ ）",
          "options": [
            {
              "key": "A",
              "text": "按照人数平均配置支持资源，以形式平等避免对特殊需要作差异化回应"
            },
            {
              "key": "B",
              "text": "先与受影响居民交流，了解其需要，再设计并调整支持措施"
            },
            {
              "key": "C",
              "text": "企业完成方案后征求居民代表意见，再对不影响核心目标的细节进行调整"
            },
            {
              "key": "D",
              "text": "先使用标准化需求量表确定服务项目，以不同社区之间的可比性替代直接访谈"
            }
          ],
          "answer": [
            "B"
          ],
          "explanation": "关怀伦理强调先与受影响居民交流、了解其需要，再设计并调整支持措施。故选 B。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s137",
          "section": "课程作业",
          "number": 137,
          "type": "single",
          "stem": "根据弗里德曼的观点，企业社会责任的核心是什么?（ ）",
          "options": [
            {
              "key": "A",
              "text": "在遵守法律的前提下追求利润，并把解决社会问题作为一项独立的经营目标"
            },
            {
              "key": "B",
              "text": "兼顾各利益相关者的诉求，把利润控制在各方都能接受的水平"
            },
            {
              "key": "C",
              "text": "在追求利润之外，由管理者依据自身道德判断决定公益投入的规模"
            },
            {
              "key": "D",
              "text": "在遵守法律和基本规则的前提下增加利润"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "弗里德曼认为企业社会责任的核心是在遵守法律和基本规则的前提下增加利润。故选 D。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s138",
          "section": "课程作业",
          "number": 138,
          "type": "single",
          "stem": "从产品伦理与可持续发展的角度看，下列哪种包装方案最合理?（ ）",
          "options": [
            {
              "key": "A",
              "text": "保留多层保护结构，但将外层材料全部替换为可降解材料"
            },
            {
              "key": "B",
              "text": "尽量减少包装材料，即使产品在运输中的破损概率有所提高"
            },
            {
              "key": "C",
              "text": "兼顾安全、减量与可回收性"
            },
            {
              "key": "D",
              "text": "优先采用可回收材料，即使因此增加包装重量和运输能耗"
            }
          ],
          "answer": [
            "C"
          ],
          "explanation": "从产品伦理与可持续发展角度看，包装方案应兼顾安全、减量与可回收性。故选 C。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s139",
          "section": "课程作业",
          "number": 139,
          "type": "single",
          "stem": "一家电器企业发现某批尚未出厂的产品在抽检中出现过热现象，原因仍在排查。为履行产品安全责任，企业应如何处理?（ ）",
          "options": [
            {
              "key": "A",
              "text": "隔离该批产品、暂停出厂，查明原因并确认符合安全要求后再出厂"
            },
            {
              "key": "B",
              "text": "限量出厂并在产品说明中提示过热风险，同时向经销商提供应急处理方案"
            },
            {
              "key": "C",
              "text": "优先改进下一批产品，对当前批次加强售后跟踪"
            },
            {
              "key": "D",
              "text": "将问题批次降级为折扣产品，向经销商说明情况后限期销售"
            }
          ],
          "answer": [
            "A"
          ],
          "explanation": "发现尚未出厂的产品抽检过热且原因不明，应隔离该批产品、暂停出厂，查明原因并确认符合安全要求后再出厂。故选 A。",
          "explanationAdjusted": false
        },
        {
          "id": "sustainability-s140",
          "section": "课程作业",
          "number": 140,
          "type": "single",
          "stem": "某部门负责人发现，一名员工因家庭突发困难需要临时调整工作安排。负责人在考虑给予特殊照顾的同时，也关注其他员工可能增加的工作负担。这一情境最能体现（ ）。",
          "options": [
            {
              "key": "A",
              "text": "交易公正与补偿公正之间的冲突"
            },
            {
              "key": "B",
              "text": "功利主义与伦理利己主义之间的区别"
            },
            {
              "key": "C",
              "text": "美德论与结果论之间的区别"
            },
            {
              "key": "D",
              "text": "关怀伦理与公正要求之间可能存在的冲突"
            }
          ],
          "answer": [
            "D"
          ],
          "explanation": "对特殊困难员工给予照顾与对其他员工公平负担的考虑，体现关怀伦理与公正要求之间可能存在的冲突。故选 D。",
          "explanationAdjusted": false
        }
      ]
    },
    "subjective": null,
    "unitLabel": "套作业",
    "unitCount": 1
  }
];
