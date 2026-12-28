/*
 * 随堂测题库数据 —— 由 tools/extract_questions.py 自动生成，请勿手动编辑。
 * 来源：随堂测题目与答案汇总.docx
 * 重新生成：python -I -X utf8 tools/extract_questions.py
 */
window.QUIZ_META = {
  "title": "随堂测题目与答案汇总",
  "subtitle": "第二讲 — 第九讲 · 学习通测试卷",
  "intro": "共 8 讲 + 1 套测试卷 · 78 题　｜　每题下方附参考答案；解析均取自原答案文档或页面",
  "sourceFile": "随堂测题目与答案汇总.docx",
  "total": 78,
  "typeOrder": [
    "single",
    "multiple",
    "judge"
  ],
  "typeLabels": {
    "single": "单选题",
    "multiple": "多选题",
    "judge": "判断题"
  },
  "typeCounts": {
    "single": 65,
    "multiple": 10,
    "judge": 3
  },
  "sections": [
    {
      "name": "第二讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "第三讲随堂测",
      "count": 3,
      "typeCounts": {
        "judge": 3
      }
    },
    {
      "name": "第四讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "第五讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "第六讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "第七讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "第八讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "第九讲随堂测",
      "count": 5,
      "typeCounts": {
        "single": 5
      }
    },
    {
      "name": "学习通测试卷",
      "count": 40,
      "typeCounts": {
        "single": 30,
        "multiple": 10
      }
    }
  ]
};

window.QUIZ_QUESTIONS = [
  {
    "id": "q01",
    "section": "第二讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "缺失值填充",
    "stem": "某电商平台“用户年收入”字段缺失15%，数据呈明显右偏分布（少数高收入用户拉高均值）。以下哪种填充方法最合适？",
    "options": [
      {
        "key": "A",
        "text": "均值填充"
      },
      {
        "key": "B",
        "text": "中位数填充"
      },
      {
        "key": "C",
        "text": "众数填充"
      },
      {
        "key": "D",
        "text": "删除缺失行"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "右偏分布中均值被高收入用户拉高，中位数更能代表典型水平。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q02",
    "section": "第二讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "3σ原则应用",
    "stem": "关于3σ原则，以下说法正确的是？",
    "options": [
      {
        "key": "A",
        "text": "适用于任何分布的数据"
      },
      {
        "key": "B",
        "text": "约95%数据落在μ±3σ范围内"
      },
      {
        "key": "C",
        "text": "仅适用于近似正态分布的数据"
      },
      {
        "key": "D",
        "text": "3σ原则比箱线图法更适合偏态数据"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "3σ原则基于正态分布假设，约99.7%数据落在μ±3σ内，偏态数据应用箱线图法。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q03",
    "section": "第二讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "箱线图法IQR",
    "stem": "某数据集Q1=20，Q3=60。根据箱线图法（1.5×IQR），以下哪个值应判定为异常值？",
    "options": [
      {
        "key": "A",
        "text": "25"
      },
      {
        "key": "B",
        "text": "50"
      },
      {
        "key": "C",
        "text": "100"
      },
      {
        "key": "D",
        "text": "130"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "IQR=60-20=40，上界=Q3+1.5×IQR=60+60=120，130>120为异常值。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q04",
    "section": "第二讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "标准化 vs 归一化",
    "stem": "以下哪种情况优先使用Z-Score标准化而非Min-Max归一化？",
    "options": [
      {
        "key": "A",
        "text": "图像处理，像素值需固定在[0,1]"
      },
      {
        "key": "B",
        "text": "数据存在异常值且近似正态分布"
      },
      {
        "key": "C",
        "text": "K-Means聚类且无异常值"
      },
      {
        "key": "D",
        "text": "神经网络输入层需要固定范围"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "有异常值时归一化会把正常数据压缩到接近0，标准化受异常值影响相对较小。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q05",
    "section": "第二讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "异常值处理策略",
    "stem": "在电商用户数据中发现一个用户年消费额为1000万元，经核实为真实VIP大客户。以下哪种处理方式最合理？",
    "options": [
      {
        "key": "A",
        "text": "直接删除该记录"
      },
      {
        "key": "B",
        "text": "用均值替换该值"
      },
      {
        "key": "C",
        "text": "保留该记录并单独分析"
      },
      {
        "key": "D",
        "text": "用盖帽法替换为上界值"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "真实的极端值（如VIP大客户）可能是有价值的发现，不应删除或修正，应保留并进行单独分析。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q06",
    "section": "第三讲随堂测",
    "number": 1,
    "type": "judge",
    "topic": "",
    "stem": "PCA降维后，新特征是原始特征的线性组合吗？",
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
    "explanation": "主成分是原始特征的加权组合，是通过正交变换生成的新特征，而非简单删除原有特征，因此保留了原有数据的线性关系。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q07",
    "section": "第三讲随堂测",
    "number": 2,
    "type": "judge",
    "topic": "",
    "stem": "特征维度越高，数据越密集，模型效果越好？",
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
    "explanation": "维度越高，样本在空间中分布越稀疏，易引发“维度灾难”，导致计算成本激增，且模型易过拟合，泛化能力大幅下降。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q08",
    "section": "第三讲随堂测",
    "number": 3,
    "type": "judge",
    "topic": "",
    "stem": "应用PCA进行分析前，必须先对数据做标准化？",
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
    "explanation": "PCA是基于方差最大化的算法。若特征量纲差异大，方差大的特征会主导结果。标准化能消除量纲影响，确保各特征权重均衡。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q09",
    "section": "第四讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "下列哪项不属于特征选择三大类方法？",
    "options": [
      {
        "key": "A",
        "text": "过滤法"
      },
      {
        "key": "B",
        "text": "包裹法"
      },
      {
        "key": "C",
        "text": "嵌入法"
      },
      {
        "key": "D",
        "text": "投影法"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "投影法属于降维范畴",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q10",
    "section": "第四讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "卡方检验(Chi-squared)适用于哪种数据？",
    "options": [
      {
        "key": "A",
        "text": "数值+数值"
      },
      {
        "key": "B",
        "text": "分类+分类"
      },
      {
        "key": "C",
        "text": "数值+分类"
      },
      {
        "key": "D",
        "text": "任意"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "检验分类型特征与标签的相关性",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q11",
    "section": "第四讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "L1正则化(Lasso)实现特征选择的原理？",
    "options": [
      {
        "key": "A",
        "text": "删低方差"
      },
      {
        "key": "B",
        "text": "压缩权重至0"
      },
      {
        "key": "C",
        "text": "特征重组"
      },
      {
        "key": "D",
        "text": "算相关系数"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "产生稀疏解，实现特征自动筛选",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q12",
    "section": "第四讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "关于过滤法(Filter)的描述，错误的是？",
    "options": [
      {
        "key": "A",
        "text": "计算速度快且不依赖模型"
      },
      {
        "key": "B",
        "text": "适合做快速初筛"
      },
      {
        "key": "C",
        "text": "能有效考虑特征间的组合效应"
      },
      {
        "key": "D",
        "text": "计算复杂度低"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "过滤法独立评估特征，不考虑特征间交互",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q13",
    "section": "第四讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "随机森林的 feature_importances_ 属于哪类方法？",
    "options": [
      {
        "key": "A",
        "text": "过滤法"
      },
      {
        "key": "B",
        "text": "包裹法"
      },
      {
        "key": "C",
        "text": "嵌入法"
      },
      {
        "key": "D",
        "text": "降维法"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "嵌入法，特征选择与模型训练融为一体",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q14",
    "section": "第五讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "决策树中的“信息增益”主要用来做什么？",
    "options": [
      {
        "key": "A",
        "text": "决定叶子节点的颜色"
      },
      {
        "key": "B",
        "text": "选择最优分裂特征"
      },
      {
        "key": "C",
        "text": "计算预测准确率"
      },
      {
        "key": "D",
        "text": "给数据降维"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q15",
    "section": "第五讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "关于决策树过拟合，下列说法正确的是？",
    "options": [
      {
        "key": "A",
        "text": "树越浅越容易过拟合"
      },
      {
        "key": "B",
        "text": "训练准确率很高而测试准确率明显下降是过拟合"
      },
      {
        "key": "C",
        "text": "过拟合时泛化更好"
      },
      {
        "key": "D",
        "text": "加深树必然提升测试准确率"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q16",
    "section": "第五讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "决策树的“叶子节点”对应什么？",
    "options": [
      {
        "key": "A",
        "text": "第一个判断问题"
      },
      {
        "key": "B",
        "text": "一条判断分支"
      },
      {
        "key": "C",
        "text": "最终的预测结果"
      },
      {
        "key": "D",
        "text": "一个输入特征"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q17",
    "section": "第五讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "在客户流失预测案例中，最重要的流失预测因子是？",
    "options": [
      {
        "key": "A",
        "text": "月消费金额"
      },
      {
        "key": "B",
        "text": "在网月数"
      },
      {
        "key": "C",
        "text": "客服呼叫次数"
      },
      {
        "key": "D",
        "text": "合同类型"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q18",
    "section": "第五讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "下列哪项是决策树相比许多模型的突出优点？",
    "options": [
      {
        "key": "A",
        "text": "永远不会过拟合"
      },
      {
        "key": "B",
        "text": "可解释性强、判断规则直观可读"
      },
      {
        "key": "C",
        "text": "必须先标准化数据"
      },
      {
        "key": "D",
        "text": "预测精度必然最高"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q19",
    "section": "第六讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "KNN中K值过小（如K=1）容易导致什么问题",
    "options": [
      {
        "key": "A",
        "text": "欠拟合"
      },
      {
        "key": "B",
        "text": "过拟合"
      },
      {
        "key": "C",
        "text": "训练慢"
      },
      {
        "key": "D",
        "text": "无法分类"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "K值过小会让模型对噪声极度敏感，导致决策边界过于复杂，引发过拟合。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q20",
    "section": "第六讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "使用KNN前对特征进行标准化的核心目的？",
    "options": [
      {
        "key": "A",
        "text": "降维"
      },
      {
        "key": "B",
        "text": "统一尺度"
      },
      {
        "key": "C",
        "text": "加速训练"
      },
      {
        "key": "D",
        "text": "去除异常值"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "消除量纲差异，确保每个特征在距离计算中权重公平，避免大数特征主导。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q21",
    "section": "第六讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "曼哈顿距离的数学表达式对应下列哪一项？",
    "options": [
      {
        "key": "A",
        "text": "欧式根号"
      },
      {
        "key": "B",
        "text": "坐标差绝对值之和"
      },
      {
        "key": "C",
        "text": "切比雪夫距离"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "即L1距离，公式为各维度坐标差的绝对值相加，适用于网格路径计算。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q22",
    "section": "第六讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "KNN算法在机器学习分类中属于哪种范式？",
    "options": [
      {
        "key": "A",
        "text": "急切学习"
      },
      {
        "key": "B",
        "text": "懒惰学习"
      },
      {
        "key": "C",
        "text": "强化学习"
      },
      {
        "key": "D",
        "text": "无监督学习"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "属于“懒惰学习”，训练时不建模，预测时才计算。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q23",
    "section": "第六讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "下列哪种算法通常不需要进行特征缩放处理？",
    "options": [
      {
        "key": "A",
        "text": "KNN"
      },
      {
        "key": "B",
        "text": "SVM"
      },
      {
        "key": "C",
        "text": "K-Means"
      },
      {
        "key": "D",
        "text": "决策树"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "决策树基于特征阈值进行分裂，不涉及距离计算，因此不受量纲影响。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q24",
    "section": "第七讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "SVM 要最大化的“间隔”是指？",
    "options": [
      {
        "key": "A",
        "text": "两类样本数量差"
      },
      {
        "key": "B",
        "text": "分界线到最近样本的距离之和"
      },
      {
        "key": "C",
        "text": "特征个数"
      },
      {
        "key": "D",
        "text": "训练时间"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q25",
    "section": "第七讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "关于“支持向量”，正确的是？",
    "options": [
      {
        "key": "A",
        "text": "离分界线最远的点"
      },
      {
        "key": "B",
        "text": "删掉也不影响模型"
      },
      {
        "key": "C",
        "text": "落在间隔边界上、决定分界线的少数点"
      },
      {
        "key": "D",
        "text": "越多越好"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q26",
    "section": "第七讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "软间隔中把 C 设得很大，通常会？",
    "options": [
      {
        "key": "A",
        "text": "间隔更宽、易欠拟合"
      },
      {
        "key": "B",
        "text": "惩罚重、间隔窄、易过拟合"
      },
      {
        "key": "C",
        "text": "与结果无关"
      },
      {
        "key": "D",
        "text": "自动升维"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q27",
    "section": "第七讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "核技巧（Kernel Trick）的作用是？",
    "options": [
      {
        "key": "A",
        "text": "删除噪声"
      },
      {
        "key": "B",
        "text": "在高维空间计算以处理线性不可分"
      },
      {
        "key": "C",
        "text": "减少特征数"
      },
      {
        "key": "D",
        "text": "加速画图"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q28",
    "section": "第七讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "上万维特征的文本分类，优先尝试？",
    "options": [
      {
        "key": "A",
        "text": "线性核 SVM"
      },
      {
        "key": "B",
        "text": "必须用 RBF"
      },
      {
        "key": "C",
        "text": "单层决策树桩"
      },
      {
        "key": "D",
        "text": "不需要模型"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q29",
    "section": "第八讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "贝叶斯定理中，P(A) 被称为？",
    "options": [
      {
        "key": "A",
        "text": "后验概率"
      },
      {
        "key": "B",
        "text": "先验概率"
      },
      {
        "key": "C",
        "text": "似然"
      },
      {
        "key": "D",
        "text": "证据概率"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "先验是看到证据之前的初始判断，是推理起点",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q30",
    "section": "第八讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "朴素贝叶斯的“朴素”是指？",
    "options": [
      {
        "key": "A",
        "text": "算法很简单"
      },
      {
        "key": "B",
        "text": "特征条件独立"
      },
      {
        "key": "C",
        "text": "只能二分类"
      },
      {
        "key": "D",
        "text": "无需训练"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "假设各特征在给定类别下相互独立，联合概率可连乘",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q31",
    "section": "第八讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "用朴素贝叶斯做垃圾邮件过滤，主要依赖？",
    "options": [
      {
        "key": "A",
        "text": "词频均匀"
      },
      {
        "key": "B",
        "text": "特征条件独立"
      },
      {
        "key": "C",
        "text": "邮件等长"
      },
      {
        "key": "D",
        "text": "词序决定结果"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "把每个词的条件概率相乘，比较两类后验谁更大",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q32",
    "section": "第八讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "拉普拉斯平滑（α=1）主要解决什么？",
    "options": [
      {
        "key": "A",
        "text": "模型过拟合"
      },
      {
        "key": "B",
        "text": "概率为 0"
      },
      {
        "key": "C",
        "text": "数据不平衡"
      },
      {
        "key": "D",
        "text": "维度灾难"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "未出现过的词不再记 0，避免一次连乘让整体概率归零",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q33",
    "section": "第八讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "检测呈阳性，为何真患病概率依然很低？",
    "options": [
      {
        "key": "A",
        "text": "设备不准"
      },
      {
        "key": "B",
        "text": "假阳性多于真阳性"
      },
      {
        "key": "C",
        "text": "样本太小"
      },
      {
        "key": "D",
        "text": "算错了"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "（本节易错点）基础发病率低、健康人多，假阳性绝对数更大",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q34",
    "section": "第九讲随堂测",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "集成学习“集体智慧”成立的关键前提是？",
    "options": [
      {
        "key": "A",
        "text": "模型越多越好"
      },
      {
        "key": "B",
        "text": "各模型要有差异"
      },
      {
        "key": "C",
        "text": "必须同一算法"
      },
      {
        "key": "D",
        "text": "模型越复杂越好"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "若所有模型错得一样，投票无法纠错，多样性是前提",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q35",
    "section": "第九讲随堂测",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "Bagging（如随机森林）主要降低什么？",
    "options": [
      {
        "key": "A",
        "text": "偏差"
      },
      {
        "key": "B",
        "text": "方差"
      },
      {
        "key": "C",
        "text": "计算量"
      },
      {
        "key": "D",
        "text": "特征数量"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "并行训练再平均/投票，主要降方差、抑制过拟合",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q36",
    "section": "第九讲随堂测",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "随机森林的两个“随机”是指？",
    "options": [
      {
        "key": "A",
        "text": "随机权重/学习率"
      },
      {
        "key": "B",
        "text": "样本随机+特征随机"
      },
      {
        "key": "C",
        "text": "随机删标签"
      },
      {
        "key": "D",
        "text": "随机选 K 值"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "Bootstrap 有放回抽样 + 每次分裂特征子空间随机",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q37",
    "section": "第九讲随堂测",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "关于 Boosting（如 GBDT），正确的是？",
    "options": [
      {
        "key": "A",
        "text": "各树并行独立"
      },
      {
        "key": "B",
        "text": "串行训练、后树纠正前树残差"
      },
      {
        "key": "C",
        "text": "只能分类"
      },
      {
        "key": "D",
        "text": "不用标签"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "（易混点）串行拟合残差逐步纠错，主要降偏差",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q38",
    "section": "第九讲随堂测",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "GBDT+LR 做广告 CTR 时，GBDT 的作用是？",
    "options": [
      {
        "key": "A",
        "text": "直接输出概率"
      },
      {
        "key": "B",
        "text": "自动特征组合、叶子编码喂给 LR"
      },
      {
        "key": "C",
        "text": "加速 LR"
      },
      {
        "key": "D",
        "text": "删除特征"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "GBDT 发现交叉特征生成 0/1 编码，LR 负责快速打分",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q39",
    "section": "学习通测试卷",
    "number": 1,
    "type": "single",
    "topic": "",
    "stem": "基于用户的协同过滤（UserCF）的核心假设与操作是？",
    "options": [
      {
        "key": "A",
        "text": "用户有相同偏好时在其他方面也有相同偏好，且偏好不会发生太大变化；确定目标用户的最近邻集合，把邻居喜欢而目标用户未见过的物品推荐给他"
      },
      {
        "key": "B",
        "text": "只根据用户年龄性别做规则推荐"
      },
      {
        "key": "C",
        "text": "物品内容相似则应该互相推荐"
      },
      {
        "key": "D",
        "text": "新用户优先推荐最流行的物品"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "UserCF 假设：用户有相同偏好时在其他方面也有相同偏好，且偏好不会发生太大变化。核心：确定目标用户的 K 个最相似用户（最近邻），将邻居喜欢而目标用户未见过的物品推荐给他，对未知物品评分取 Top N。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q40",
    "section": "学习通测试卷",
    "number": 2,
    "type": "single",
    "topic": "",
    "stem": "用“用户对电影的评分向量”衡量用户兴趣相似度，更关心方向是否一致而非数值大小。最合适的相似系数是？其取值范围是？",
    "options": [
      {
        "key": "A",
        "text": "兰氏距离；[0, 1]"
      },
      {
        "key": "B",
        "text": "欧氏距离；(0, ∞)"
      },
      {
        "key": "C",
        "text": "余弦相似度；[−1, 1]，重方向轻数值，对绝对数值不敏感"
      },
      {
        "key": "D",
        "text": "切比雪夫距离；[0, 2]"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "余弦相似度 S = (x_iᵀx_j)/(‖x_i‖·‖x_j‖)，取值 [−1,1]，重方向轻数值，适合不需体现数值大小的场景（如用户兴趣相似度）。如需消除数值不敏感问题，可用修正余弦相似度或皮尔逊相关系数。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q41",
    "section": "学习通测试卷",
    "number": 3,
    "type": "single",
    "topic": "",
    "stem": "数据降维（数据维度归约）的定义是？",
    "options": [
      {
        "key": "A",
        "text": "只保留类别标签列"
      },
      {
        "key": "B",
        "text": "删除全部数值较小的样本"
      },
      {
        "key": "C",
        "text": "把数据全部归一化到 [0,1]"
      },
      {
        "key": "D",
        "text": "将高维空间的数据样本映射到低维空间以简化数据，同时保证信息完整性"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "数据降维将高维空间的数据样本映射到低维空间以简化数据，同时保证信息完整性。经典方法：PCA、SVD、MDS、Isomap、LLE。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q42",
    "section": "学习通测试卷",
    "number": 4,
    "type": "single",
    "topic": "",
    "stem": "在 n 维特征空间中，曼哈顿距离（L1 距离）的表达式是？",
    "options": [
      {
        "key": "A",
        "text": "坐标差绝对值的最大值"
      },
      {
        "key": "B",
        "text": "坐标差乘积的开方"
      },
      {
        "key": "C",
        "text": "坐标差平方和的开方"
      },
      {
        "key": "D",
        "text": "坐标差绝对值之和"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "曼哈顿距离 L1 = Σ|x_i^(l) − x_j^(l)|，即各维坐标差绝对值之和，对应 L_p 距离 p = 1 的情形。A 是切比雪夫距离（p = ∞），C 是欧氏距离（p = 2）。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q43",
    "section": "学习通测试卷",
    "number": 5,
    "type": "single",
    "topic": "",
    "stem": "某图像识别任务有 1000 维特征，为使样本点在特征空间中保持足够密度，所需样本量随维度增长呈现什么规律？",
    "options": [
      {
        "key": "A",
        "text": "多项式增长"
      },
      {
        "key": "B",
        "text": "与维度无关，只与总量有关"
      },
      {
        "key": "C",
        "text": "指数级增长"
      },
      {
        "key": "D",
        "text": "线性增长"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "维度诅咒（Curse of Dimensionality）指所需样本数量随维度增长呈指数级增长，且维数过高还会导致机器学习过拟合。这正是需要进行数据降维和特征选择的根本动机。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q44",
    "section": "学习通测试卷",
    "number": 6,
    "type": "single",
    "topic": "",
    "stem": "Bagging 的自助采样（Bootstrap）：对有 m 个样本的训练集有放回地独立抽 m 次。每个采样集中约有多少比例的初始样本未被抽中？这部分样本可用于？",
    "options": [
      {
        "key": "A",
        "text": "约 63.2% 未抽中；直接丢弃"
      },
      {
        "key": "B",
        "text": "全部抽中；无剩余"
      },
      {
        "key": "C",
        "text": "约 50% 未抽中；用于测试"
      },
      {
        "key": "D",
        "text": "约 36.8% 未抽中；其余样本可作验证（包外估计）用途"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "由 lim(1−1/m)^m = 1/e ≈ 36.8%，每个自助采样集中约 36.8% 的初始样本未被抽中。Bootstrap 由 Breiman 1996 年提出，是 Bagging 的基础。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q45",
    "section": "学习通测试卷",
    "number": 7,
    "type": "single",
    "topic": "",
    "stem": "某数据集各特征间存在较强相关性且量纲不一。为同时解决尺度不一致与特征相关性问题，应采用？其特例是？",
    "options": [
      {
        "key": "A",
        "text": "余弦相似度；皮尔逊相关系数"
      },
      {
        "key": "B",
        "text": "兰氏距离；切比雪夫距离"
      },
      {
        "key": "C",
        "text": "马氏距离（Mahalanobis）；协方差矩阵为单位矩阵时退化为欧氏距离，故又称广义欧氏距离"
      },
      {
        "key": "D",
        "text": "欧氏距离；曼哈顿距离"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "马氏距离 d = √((Xi−Xj)^T Σ⁻¹ (Xi−Xj))：考虑特征间相关性、解决尺度不一致；Σ⁻¹ 为协方差矩阵（未知时用样本协方差估计），协方差矩阵为单位阵时退化为欧氏距离。A、B 均未考虑特征间的相关性，只有马氏距离通过协方差矩阵 Σ 处理特征相关性。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q46",
    "section": "学习通测试卷",
    "number": 8,
    "type": "single",
    "topic": "",
    "stem": "相异度通常用距离度量评估。下列哪项不是距离的四个条件之一？",
    "options": [
      {
        "key": "A",
        "text": "可加性：d_ij = d_ik + d_kj"
      },
      {
        "key": "B",
        "text": "同一性：d_ij = 0 当且仅当 i = j"
      },
      {
        "key": "C",
        "text": "对称性：d_ij = d_ji"
      },
      {
        "key": "D",
        "text": "非负性：d_ij ≥ 0"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "距离的四个条件是非负性、同一性、对称性、直递性（三角不等式 d_ij ≤ d_ik + d_kj）。A 的等式形式 d_ij = d_ik + d_kj 不是距离公理，只是三角不等式取等号的特例。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q47",
    "section": "学习通测试卷",
    "number": 9,
    "type": "single",
    "topic": "",
    "stem": "特征选择产生过程中的启发式方法的特点是？",
    "options": [
      {
        "key": "A",
        "text": "模拟生物进化过程"
      },
      {
        "key": "B",
        "text": "能保证全局最优解"
      },
      {
        "key": "C",
        "text": "计算复杂度低、简单快速，得次优解，应用广泛（如决策树、Relief 法）"
      },
      {
        "key": "D",
        "text": "只能处理两个特征"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "启发式方法计算复杂度低、简单快速，得到次优解，应用广泛（如决策树、Relief 法）。A 描述的是智能优化方法（遗传、蚁群等），B 是穷举法的性质，D 为错误干扰项。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q48",
    "section": "学习通测试卷",
    "number": 10,
    "type": "single",
    "topic": "",
    "stem": "支持向量机（SVM）的提出者与理论基础分别是？",
    "options": [
      {
        "key": "A",
        "text": "Cover 和 Hart，1967 年；概率论"
      },
      {
        "key": "B",
        "text": "Breiman，2001 年；集成学习理论"
      },
      {
        "key": "C",
        "text": "Quinlan，1993 年；信息论"
      },
      {
        "key": "D",
        "text": "Vapnik 等人，1992 年；统计学习理论"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "SVM 基于统计学习理论（SLT），1992 年由 Vapnik 等人提出，可用于分类与回归，在小样本、非线性、高维模式分类问题中有独特优势。A 对应 KNN（Cover 和 Hart，1967），B 对应随机森林（Breiman），C 对应 C4.5（Quinlan）。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q49",
    "section": "学习通测试卷",
    "number": 11,
    "type": "single",
    "topic": "",
    "stem": "Apriori 算法的主要不足是？对应的改进思路不包括？",
    "options": [
      {
        "key": "A",
        "text": "只能处理连续属性；改进是先离散化"
      },
      {
        "key": "B",
        "text": "产生大量候选项集、需反复扫描数据库，大数据量时性能差；改进含哈希表加速、采样、数据划分、循环中标记删除不满足条件的记录"
      },
      {
        "key": "C",
        "text": "支持度计数太慢；改进是取消支持度阈值"
      },
      {
        "key": "D",
        "text": "无法发现任何频繁项集；改进是换用聚类算法"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "Apriori 两大不足：①产生候选项集多（未先排除无关项）；②候选生成与支持度计数需反复扫描数据库。改进：压缩数据表、哈希表加速计数、采样技术、数据划分技术（分区挖掘局部频繁项集再合并验证）。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q50",
    "section": "学习通测试卷",
    "number": 12,
    "type": "single",
    "topic": "",
    "stem": "某企业数据中既有数据库二维表，又有网页、视频、音频和 E-mail。数据类型如此繁杂，体现大数据的哪一特征？",
    "options": [
      {
        "key": "A",
        "text": "多样性"
      },
      {
        "key": "B",
        "text": "高速性"
      },
      {
        "key": "C",
        "text": "价值性"
      },
      {
        "key": "D",
        "text": "规模性"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "类型繁杂、结构化与半结构化/非结构化数据并存体现多样性。规模性指体量，高速性指变化与处理速度，价值性指价值密度。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q51",
    "section": "学习通测试卷",
    "number": 13,
    "type": "single",
    "topic": "",
    "stem": "在 SVM 回归中，哪些样本是支持向量？",
    "options": [
      {
        "key": "A",
        "text": "α_i + α_i′ = 0 的样本"
      },
      {
        "key": "B",
        "text": "α_i − α_i′ ≠ 0 的样本"
      },
      {
        "key": "C",
        "text": "落在 ε 管道内的所有样本"
      },
      {
        "key": "D",
        "text": "所有训练样本"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "回归 SVM 最优解 w = Σ(α_i − α_i′)φ(x_i)，α_i − α_i′ ≠ 0 的样本出现在展开式中，即支持向量。回归 SVM 同样可用三种核函数实现。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q52",
    "section": "学习通测试卷",
    "number": 14,
    "type": "single",
    "topic": "",
    "stem": "属性 A 把数据集 D 划分为两个子集，已知划分前 Ent(D) = 0.971，划分后的条件熵 Ent(D|A) = 0.551，则 Gain(A) =？该值说明什么？",
    "options": [
      {
        "key": "A",
        "text": "1.522；A 没有分类能力"
      },
      {
        "key": "B",
        "text": "0.971；A 是最好的划分属性"
      },
      {
        "key": "C",
        "text": "0.551；A 的固有值"
      },
      {
        "key": "D",
        "text": "0.420；得知 A 后类别不确定性减少 0.420"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "Gain(A) = Ent(D) − Ent(D|A) = 0.971 − 0.551 = 0.420。信息增益即划分前后正确预测所需信息量之差，信息增益越大，特征的分类能力越强。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q53",
    "section": "学习通测试卷",
    "number": 15,
    "type": "single",
    "topic": "",
    "stem": "某信贷数据集原有 300 个特征，通过特征选择保留 40 个最有效的特征子集用于建模。特征选择的正确定义是？",
    "options": [
      {
        "key": "A",
        "text": "将所有特征的取值压缩到 [0,1] 区间的过程"
      },
      {
        "key": "B",
        "text": "用新特征替换原有全部特征的过程"
      },
      {
        "key": "C",
        "text": "从已有 M 个特征中选择 N 个（N ≤ M）最有效特征、使系统特定指标最优并降低数据集维度的过程"
      },
      {
        "key": "D",
        "text": "删除所有与目标无关的样本行的过程"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "特征选择（又称特征子集选择 FSS 或属性选择）是从已有特征中遴选“好的”特征、剔除“不好的”特征。A 描述的是归一化（压缩到 [0,1]），B 描述的是特征变换/构造，D 是样本筛选而非特征筛选。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q54",
    "section": "学习通测试卷",
    "number": 16,
    "type": "single",
    "topic": "",
    "stem": "由频繁项集生成关联规则的方法是？输出强规则的条件是？",
    "options": [
      {
        "key": "A",
        "text": "只输出最大频繁项集自身作为规则"
      },
      {
        "key": "B",
        "text": "只要支持度达标就直接输出全部排列"
      },
      {
        "key": "C",
        "text": "随机选择子集输出"
      },
      {
        "key": "D",
        "text": "对每个频繁项集 l 的每个非空子集 s，若 confidence(s⇒(l−s)) ≥ 最小置信度阈值，则输出规则"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "规则生成：对频繁项集 l 的每个非空子集 s，计算置信度 confidence(s⇒(l−s))，不小于最小置信度阈值即输出强规则 s⇒(l−s)。先验性质保证只需基于频繁项集生成规则。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q55",
    "section": "学习通测试卷",
    "number": 17,
    "type": "single",
    "topic": "",
    "stem": "某生产线传感器因周期性电磁干扰产生偏离正常范围的读数，这种由系统性因素导致的异常值应当？",
    "options": [
      {
        "key": "A",
        "text": "视为噪声用回归方法消除"
      },
      {
        "key": "B",
        "text": "作为随机误差直接删除"
      },
      {
        "key": "C",
        "text": "识别出来并重点研究"
      },
      {
        "key": "D",
        "text": "用箱内平均值平滑掉"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "系统性因素（周期性干扰、零点漂移、主观偏见等）导致的异常值应识别出来重点研究；随机因素导致的才应忽略或删除。A、B、D 是对噪声的处理方式，会掩盖系统性问题。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q56",
    "section": "学习通测试卷",
    "number": 18,
    "type": "single",
    "topic": "",
    "stem": "某零售商在每笔交易完成后，由应用程序把数据从交易系统复制到数据集市供分析使用，可同步或异步完成。这属于？",
    "options": [
      {
        "key": "A",
        "text": "数据传播"
      },
      {
        "key": "B",
        "text": "数据联邦"
      },
      {
        "key": "C",
        "text": "数据整合"
      },
      {
        "key": "D",
        "text": "数据归约"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "数据传播（Data Propagation）是用应用程序把数据从一个位置复制到另一个位置，事件驱动，传输到数据集市。C 建中心化数据库，B 建虚拟数据库，D 是缩减数据规模，均不符。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q57",
    "section": "学习通测试卷",
    "number": 19,
    "type": "single",
    "topic": "",
    "stem": "下列哪项不是随机森林的优点？",
    "options": [
      {
        "key": "A",
        "text": "样本随机之上加入属性随机，进一步增加树的独立性和多样性，效果优于 Bagging"
      },
      {
        "key": "B",
        "text": "可筛除过于强势的属性，降低树间相关性，减小泛化误差"
      },
      {
        "key": "C",
        "text": "每次只需从 k（通常 k < d）个属性中选最优分裂，训练速度比 Bagging 更快"
      },
      {
        "key": "D",
        "text": "必须精细调节大量超参数，极易过拟合"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "随机森林优点：属性随机降低树间相关性、减小泛化误差；每次只从 k 个属性选分裂、训练更快；实现简单、参数少、不易过拟合，是应用极广的集成方法。D 恰好相反。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q58",
    "section": "学习通测试卷",
    "number": 20,
    "type": "single",
    "topic": "",
    "stem": "推荐系统的工作机制是？",
    "options": [
      {
        "key": "A",
        "text": "随机向所有用户推送相同的热门内容"
      },
      {
        "key": "B",
        "text": "利用用户的行为信息挖掘个性化需求，通过用户兴趣模型主动向用户提供满足其需求的信息，帮助用户发现感兴趣但难以自己发现的物品"
      },
      {
        "key": "C",
        "text": "只根据物品本身的 popularity 排序"
      },
      {
        "key": "D",
        "text": "让用户手工逐个浏览全部物品"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "推荐系统利用用户的行为信息挖掘个性化需求，通过用户兴趣模型主动提供满足需求的信息，帮助用户发现感兴趣但难以自己发现的物品。其目标是缓解信息过载带来的选择困难。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q59",
    "section": "学习通测试卷",
    "number": 21,
    "type": "single",
    "topic": "",
    "stem": "下列核函数中，可映射到无穷维特征空间的是？",
    "options": [
      {
        "key": "A",
        "text": "S 形核 K(x_i, x_j) = tanh(β₀ x_i·x_j + β₁)"
      },
      {
        "key": "B",
        "text": "高斯核（径向基 RBF）K(x_i, x_j) = exp(−‖x_i − x_j‖²/(2σ²))"
      },
      {
        "key": "C",
        "text": "h 次多项式核 K(x_i, x_j) = (x_i·x_j + 1)^h"
      },
      {
        "key": "D",
        "text": "线性核 K(x_i, x_j) = x_i·x_j"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "三种常用核函数：h 次多项式核、高斯核（RBF，可映射到无穷维）、S 形核。线性核不在教材列举的三种常用核函数之列，更谈不上无穷维。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q60",
    "section": "学习通测试卷",
    "number": 22,
    "type": "single",
    "topic": "",
    "stem": "下列哪个不是教材列举的经典数据降维方法？",
    "options": [
      {
        "key": "A",
        "text": "主成分分析（PCA）"
      },
      {
        "key": "B",
        "text": "K-Means 聚类"
      },
      {
        "key": "C",
        "text": "奇异值分解（SVD）"
      },
      {
        "key": "D",
        "text": "多维缩放（MDS）"
      }
    ],
    "answer": [
      "B"
    ],
    "explanation": "经典降维方法为 PCA、SVD、MDS、Isomap、LLE 五种。K-Means 是聚类算法，不是降维方法（虽然聚类可作数量归约的一种手段，但不属于降维方法列表）。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q61",
    "section": "学习通测试卷",
    "number": 23,
    "type": "single",
    "topic": "",
    "stem": "下列哪项属于 KNN 的优点？",
    "options": [
      {
        "key": "A",
        "text": "有显式学习过程，可解释性强"
      },
      {
        "key": "B",
        "text": "样本量大、维数高时计算效率高"
      },
      {
        "key": "C",
        "text": "样本不均衡时对稀有类别预测准确率高"
      },
      {
        "key": "D",
        "text": "简单有效，无须参数估计，无须训练，适合多分类"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "KNN 优点：简单有效、无须参数估计、无须训练、对异常值和噪声有较高容忍度、适合类域交叉重叠样本集、适用于多分类。A、B、C 恰好是其缺点（无显式学习、高维大样本计算复杂、不均衡时稀有类准确率低）。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q62",
    "section": "学习通测试卷",
    "number": 24,
    "type": "single",
    "topic": "",
    "stem": "关于 CART 算法，下列说法错误的是？",
    "options": [
      {
        "key": "A",
        "text": "同一特征在一条路径上最多只能使用一次"
      },
      {
        "key": "B",
        "text": "构造二叉树，每个内部结点只有两个分支"
      },
      {
        "key": "C",
        "text": "分类问题以基尼系数最小为准则"
      },
      {
        "key": "D",
        "text": "回归问题叶结点标签取该结点所有样本标签值的均值"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "CART 是二叉树，分类用基尼系数、回归用平方误差（均方误差）最小准则，回归叶结点取样本均值。A 是 ID3/C4.5 的特征使用限制；CART 中同一特征可多次使用（对应不同划分）。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q63",
    "section": "学习通测试卷",
    "number": 25,
    "type": "single",
    "topic": "",
    "stem": "局部线性嵌入（LLE）的基本假设是？",
    "options": [
      {
        "key": "A",
        "text": "每个样本点的坐标可由其 p 个近邻样本线性表示，且降维后该关系保持不变"
      },
      {
        "key": "B",
        "text": "数据在全局上必须是严格线性的"
      },
      {
        "key": "C",
        "text": "样本之间的距离必须保持不变"
      },
      {
        "key": "D",
        "text": "所有样本点必须等距分布"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "LLE 的基本假设：每个样本点的坐标可由其 p 个近邻样本线性表示（x_i ≈ Σ w_ij x_j，且 Σw_ij = 1），且降维后该线性关系保持不变。这是 LLE 保持邻域线性重构关系的出发点。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q64",
    "section": "学习通测试卷",
    "number": 26,
    "type": "single",
    "topic": "",
    "stem": "基于评分搜索的贝叶斯网络结构学习，其本质是？",
    "options": [
      {
        "key": "A",
        "text": "最优化问题：把所有可能结构作定义域，用评分函数寻找最优结构"
      },
      {
        "key": "B",
        "text": "回归问题：拟合连续数值"
      },
      {
        "key": "C",
        "text": "聚类问题：把属性聚成若干簇"
      },
      {
        "key": "D",
        "text": "排序问题：按属性名排序"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "评分搜索的本质是最优化问题：以所有可能网络结构为定义域、用评分函数 s(B|A) = f(θ)·|B| − ln L(B|A) 衡量并寻找最优结构。遍历所有结构是 NP 难问题，常用贪心算法或限定结构等近似方法。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q65",
    "section": "学习通测试卷",
    "number": 27,
    "type": "single",
    "topic": "",
    "stem": "贝叶斯网络 B = ⟨G, Θ⟩ 的两个组成部分是？",
    "options": [
      {
        "key": "A",
        "text": "距离矩阵和特征向量"
      },
      {
        "key": "B",
        "text": "决策树和剪枝参数"
      },
      {
        "key": "C",
        "text": "有向无环图 G（结点表示属性、有向边表示依赖关系）和条件概率表 Θ"
      },
      {
        "key": "D",
        "text": "邻接矩阵和权重向量"
      }
    ],
    "answer": [
      "C"
    ],
    "explanation": "贝叶斯网络由有向无环图 G 和条件概率表 Θ 组成，是图论与概率论的结合：结点表示属性，有向边表示因果/依赖关系，条件概率表描述依赖程度。结构假设：给定父结点集 ψ_i 时，每个属性与其非后代属性独立。",
    "explanationAdjusted": false,
    "stemAdjusted": true
  },
  {
    "id": "q66",
    "section": "学习通测试卷",
    "number": 28,
    "type": "single",
    "topic": "",
    "stem": "对数线性回归的主要用途是？",
    "options": [
      {
        "key": "A",
        "text": "图像特征提取"
      },
      {
        "key": "B",
        "text": "拟合连续数值的回归曲线"
      },
      {
        "key": "C",
        "text": "聚类中心初始化"
      },
      {
        "key": "D",
        "text": "推断离散属性关系，用于分类概率推断"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "对数线性回归推断离散属性关系，用于分类概率推断，系数用极大似然估计，模型形式为 Pr(Y=1|X) = exp(β₀+β₁X₁+…)/(1+exp(β₀+β₁X₁+…))。B 是普通线性回归的用途。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q67",
    "section": "学习通测试卷",
    "number": 29,
    "type": "single",
    "topic": "",
    "stem": "基于物品的协同过滤（ItemCF）的核心思想是？",
    "options": [
      {
        "key": "A",
        "text": "确定物品的最近邻集合：用户对未评分物品与已评分物品的相似度加权已评分物品的评分，得到预测评分，Top N 推荐"
      },
      {
        "key": "B",
        "text": "物品内容越相似越推荐"
      },
      {
        "key": "C",
        "text": "用随机森林给物品分类"
      },
      {
        "key": "D",
        "text": "找到与目标用户最相似的 K 个用户"
      }
    ],
    "answer": [
      "A"
    ],
    "explanation": "ItemCF 核心：确定物品的最近邻集合；物品相似度由用户行为记录计算（共同评分的用户对 i、j 评分相近则相似度高），不用物品内容属性；以相似度为权重加权已评分物品的评分得到预测评分，Top N 推荐。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q68",
    "section": "学习通测试卷",
    "number": 30,
    "type": "single",
    "topic": "",
    "stem": "某训练集 1000 条样本中，类 c₁ 有 300 条，则先验概率 P(Y=c₁) 的估计为？离散属性的类条件概率如何估计？",
    "options": [
      {
        "key": "A",
        "text": "0.3；用信息增益"
      },
      {
        "key": "B",
        "text": "0.7；用正态概率密度"
      },
      {
        "key": "C",
        "text": "0.5；用互信息"
      },
      {
        "key": "D",
        "text": "0.3；用频率（类中该属性值的样本数/该类样本数）"
      }
    ],
    "answer": [
      "D"
    ],
    "explanation": "先验概率 P(Y=c_j) = 类样本数/总样本数 = 300/1000 = 0.3。离散属性条件概率用频率估计：P(X_i=x_i|Y=c_j) = |A_{c_j,x_i}| / |A_{c_j}|；连续属性假定正态分布，用概率密度。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q69",
    "section": "学习通测试卷",
    "number": 1,
    "type": "multiple",
    "topic": "",
    "stem": "关于 DBSCAN 的密度定义，说法正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "密度相连是对称关系"
      },
      {
        "key": "B",
        "text": "核心对象：|N_ε(x_j)| ≥ MinPts"
      },
      {
        "key": "C",
        "text": "密度可达是密度直达的传递闭包"
      },
      {
        "key": "D",
        "text": "ε-邻域 N_ε(x_j) 是以 x_j 为圆心、ε 为半径内的对象集合"
      },
      {
        "key": "E",
        "text": "密度可达是对称关系"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "ε-邻域、核心对象、密度可达（传递闭包、非对称）、密度相连（对称）的定义均正确。E 错误，密度可达非对称——仅核心对象间相互可达。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q70",
    "section": "学习通测试卷",
    "number": 2,
    "type": "multiple",
    "topic": "",
    "stem": "关于噪声及其处理，下列说法正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "噪声由测量或记载误差（硬件故障、编程错误等）导致"
      },
      {
        "key": "B",
        "text": "分箱法是处理噪声的方法之一"
      },
      {
        "key": "C",
        "text": "噪声与异常值是同义词，处理方法完全相同"
      },
      {
        "key": "D",
        "text": "人工检查也是噪声处理方法之一"
      },
      {
        "key": "E",
        "text": "回归方法可通过拟合函数平滑数据以处理噪声"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E"
    ],
    "explanation": "噪声是测量或记载误差导致的干扰数据，处理方法包括人工检查、回归方法、分箱法。C 错误：异常值（离群点）是与众不同的点，噪声是误差干扰，两者概念不同、处理方法也不同。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q71",
    "section": "学习通测试卷",
    "number": 3,
    "type": "multiple",
    "topic": "",
    "stem": "关于预剪枝与后剪枝，说法正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "后剪枝先构建完整树再修剪"
      },
      {
        "key": "B",
        "text": "预剪枝在生成过程中及早停止分裂"
      },
      {
        "key": "C",
        "text": "后剪枝 REP 是最复杂、永不过度修剪的方法"
      },
      {
        "key": "D",
        "text": "后剪枝常用 REP：用独立验证集评估，仅当剪枝后性能不下降才删除子树"
      },
      {
        "key": "E",
        "text": "预剪枝的难点是精确估计停止时机，可能造成欠拟合"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E"
    ],
    "explanation": "A、B、D、E 均为教材对两种剪枝方式及 REP 方法的准确描述。C 错误：REP 是最简单的后剪枝方法，但可能偏向过度修剪。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q72",
    "section": "学习通测试卷",
    "number": 4,
    "type": "multiple",
    "topic": "",
    "stem": "关于 K 值选择的影响，说法正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "K 值越小，分类边界越平滑"
      },
      {
        "key": "B",
        "text": "实际应用中 K 一般取不超过 20 的整数"
      },
      {
        "key": "C",
        "text": "K 值较小：仅使用邻近样本预测，对噪声点敏感，易过拟合"
      },
      {
        "key": "D",
        "text": "K 值较大：较远样本也被考虑，易误分类，造成欠拟合"
      },
      {
        "key": "E",
        "text": "K 值常根据经验或用交叉验证选取"
      }
    ],
    "answer": [
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "K 小则模型复杂、对噪声敏感（过拟合），分类边界不规则而非平滑；K 大则欠拟合。实践中 K 多不超过 20，靠经验或交叉验证选取。A 错误，边界平滑程度随 K 增大而提高。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q73",
    "section": "学习通测试卷",
    "number": 5,
    "type": "multiple",
    "topic": "",
    "stem": "关于 Boosting（AdaBoost/GBDT）、Bagging、随机森林的对比，说法正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "Boosting 为贯序集成（强依赖），Bagging 与随机森林为并行集成"
      },
      {
        "key": "B",
        "text": "随机森林的泛化性能通常优于 Bagging，效果更稳定"
      },
      {
        "key": "C",
        "text": "Boosting 主要减小偏差，Bagging/随机森林主要减小方差"
      },
      {
        "key": "D",
        "text": "Boosting 加权结合（α_t），Bagging/随机森林投票或平均"
      },
      {
        "key": "E",
        "text": "三者的训练效率排序：Boosting 并行最快"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "对比表要点：集成方式、主要作用、结合方式、泛化性能均正确。E 错误，Boosting 串行较慢，随机森林可并行且通常最快。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q74",
    "section": "学习通测试卷",
    "number": 6,
    "type": "multiple",
    "topic": "",
    "stem": "FP-growth 的算法步骤包括哪些？（多选）",
    "options": [
      {
        "key": "A",
        "text": "建立频繁项头表：扫描数据库统计支持度计数，删除低于阈值项，L1 按计数降序排列"
      },
      {
        "key": "B",
        "text": "每轮都要重新扫描数据库统计候选项集支持度"
      },
      {
        "key": "C",
        "text": "从频繁项头表底部向上，对每项构造条件模式基、构建条件 FP-tree 递归挖掘"
      },
      {
        "key": "D",
        "text": "再扫描数据库，删除非频繁项，事务内项按支持度降序排列"
      },
      {
        "key": "E",
        "text": "构建 FP-tree：以 NULL 为根逐条插入排序后的事务，公共前缀祖先计数加 1"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "FP-growth 仅扫描两次数据库（建头表一次、排序筛选一次），之后全部在树上递归挖掘，故 B 错误——“反复扫描统计候选支持度”恰是 Apriori 的做法。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q75",
    "section": "学习通测试卷",
    "number": 7,
    "type": "multiple",
    "topic": "",
    "stem": "关于极大似然估计（MLE）估计类条件概率参数，说法正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "似然函数 L(θ) = ∏ P(x|θ)，取对数后连乘变连加"
      },
      {
        "key": "B",
        "text": "假定 P(x|c_j) 服从某种分布形式"
      },
      {
        "key": "C",
        "text": "MLE 只能用于贝叶斯网络，不能用于朴素贝叶斯"
      },
      {
        "key": "D",
        "text": "估计结果 θ̂ = arg max ln L(θ)"
      },
      {
        "key": "E",
        "text": "对 ln L 求导并令其为 0 解得参数估计"
      }
    ],
    "answer": [
      "A",
      "B",
      "D",
      "E"
    ],
    "explanation": "MLE 四步：假定分布形式 → 构造似然（连乘）→ 取对数（连加）→ 求导为零解参数。朴素贝叶斯与贝叶斯网络的参数估计都可基于 MLE（结构已知时，最小化评分等价于参数的极大似然估计，用“计数”实现）。C 错误。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q76",
    "section": "学习通测试卷",
    "number": 8,
    "type": "multiple",
    "topic": "",
    "stem": "协同过滤推荐面临的问题包括哪些？（多选）",
    "options": [
      {
        "key": "A",
        "text": "用户-物品评分矩阵稀疏，少数错误偏好影响大"
      },
      {
        "key": "B",
        "text": "对新物品、新用户存在冷启动问题"
      },
      {
        "key": "C",
        "text": "对特殊品味用户推荐不佳"
      },
      {
        "key": "D",
        "text": "偏好模型难随新行为更新"
      },
      {
        "key": "E",
        "text": "依赖历史偏好数据的数量与准确性"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "explanation": "协同过滤五大问题均出自教材：冷启动、数据依赖、更新滞后、稀疏性与噪声敏感、特殊品味用户效果差。这也是混合推荐诞生的现实动机。",
    "explanationAdjusted": false,
    "stemAdjusted": false
  },
  {
    "id": "q77",
    "section": "学习通测试卷",
    "number": 9,
    "type": "multiple",
    "topic": "",
    "stem": "根据不同条件选择降维方法，匹配正确的有？（多选）",
    "options": [
      {
        "key": "A",
        "text": "只有距离矩阵可选 MDS"
      },
      {
        "key": "B",
        "text": "任何场景都必须用 LLE"
      },
      {
        "key": "C",
        "text": "线性结构、追求快速可视化可选 PCA"
      },
      {
        "key": "D",
        "text": "数据分布在低维流形上可选 Isomap 或 LLE"
      },
      {
        "key": "E",
        "text": "压缩存储任意矩阵并去噪可用 SVD 截断"
      }
    ],
    "answer": [
      "A",
      "C",
      "D",
      "E"
    ],
    "explanation": "按输入数据类型与结构选方法：距离矩阵→MDS，任意矩阵压缩→SVD，流形数据→Isomap/LLE，线性可视化→PCA。B 错误，方法选择应因地制宜，简单线性方法常常足够。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  },
  {
    "id": "q78",
    "section": "学习通测试卷",
    "number": 10,
    "type": "multiple",
    "topic": "",
    "stem": "特征选择的评价函数按与学习器的关系分为哪三类？（多选）",
    "options": [
      {
        "key": "A",
        "text": "包裹式（Wrappers）"
      },
      {
        "key": "B",
        "text": "抽样式（Samplers）"
      },
      {
        "key": "C",
        "text": "嵌入式（Embedded）"
      },
      {
        "key": "D",
        "text": "集成式（Ensemblers）"
      },
      {
        "key": "E",
        "text": "过滤式（Filters）"
      }
    ],
    "answer": [
      "A",
      "C",
      "E"
    ],
    "explanation": "评价函数三类：过滤式（不训练模型，直接计算子集度量，含距离、信息、依赖性、一致性四类度量）、包裹式（用学习器计分）、嵌入式（与学习器训练融为一体，兼具包裹式精度与过滤式效率）。B、D 为干扰项。",
    "explanationAdjusted": true,
    "stemAdjusted": false
  }
];
