/* Complete Course Slides, Exam Files, Assignments & Printable HardCopy Manifest */
const STUDY_RESOURCES = [
  {
    "cat": "考场打印参考手册",
    "title": "【单张桌角速查】考场题干 → 库与函数 终极决策树（1 张双面 A4 黑白版 · 2 页）",
    "desc": "遍历全部 37 道官方练习与 Q1–Q4 汇总：一眼分清 np.where(3参/1参) vs np.select vs .map vs 布尔筛选 vs if/elif，及读文件/统计/画图/OOP 全决策树",
    "file": "IS5312_00_Decision_Tree_CheatSheet_BW.pdf",
    "href": "resources/hardcopy/IS5312_00_Decision_Tree_CheatSheet_BW.pdf",
    "ext": "PDF",
    "size": "432.5 KB",
    "hot": true
  },
  {
    "cat": "考场打印参考手册",
    "title": "【推荐下单】全套黑白合订版 PDF（第一册+第二册 · 共 82 页 / 41 张双面 A4）",
    "desc": "单文件直接发打印店：含 32 页核心手册（原版 Q1–Q4 + Q1/Q2 深度剖析 + 推导式与二维嵌套专题 + 6 个数据文件原貌）+ 50 页 W6–W12 完整直白概念讲解、详注样例与官方全部 37 题",
    "file": "IS5312_ALL_IN_ONE_Print_Order_82p_BW.pdf",
    "href": "resources/hardcopy/IS5312_ALL_IN_ONE_Print_Order_82p_BW.pdf",
    "ext": "PDF",
    "size": "3.37 MB",
    "hot": true
  },
  {
    "cat": "考场打印参考手册",
    "title": "第一册：IS5312 期末机考开卷核心手册（黑白激光原貌剖析版 · 32 页 / 16 张双面 A4）",
    "desc": "100% 保留官方 Q1–Q4 原版代码并加逐行详注，新增 Q1/Q2 超细场景剖析、列表推导式与二维行列嵌套专题、个人易错 10 条与 6 个数据文件原貌",
    "file": "IS5312_01_Core_Exam_Manual_BW.pdf",
    "href": "resources/hardcopy/IS5312_01_Core_Exam_Manual_BW.pdf",
    "ext": "PDF",
    "size": "2.10 MB",
    "hot": true
  },
  {
    "cat": "考场打印参考手册",
    "title": "第二册：W6–W12 完整直白概念讲解 + 详注样例 + 官方 37 题全集（黑白版 · 50 页 / 25 张双面 A4）",
    "desc": "第 1 页总目录精准标出 51 项页码；Part A 含 W6–W12 全部 14 节直白概念讲解与详注代码，Part B 含官方全部 37 题原貌（按考场优先级编排）",
    "file": "IS5312_02_Examples_And_37_Exercises_BW.pdf",
    "href": "resources/hardcopy/IS5312_02_Examples_And_37_Exercises_BW.pdf",
    "ext": "PDF",
    "size": "1.40 MB",
    "hot": true
  },
  {
    "cat": "考场打印参考手册",
    "title": "IS5312 期末机考开卷参考手册（彩色 A4 旧版 · 24 页）",
    "desc": "旧版彩色对照留档；考场打印请优先使用上方最新 28 页 / 76 页黑白详注版",
    "file": "IS5312_Final_Exam_EasyRead_A4.pdf",
    "href": "resources/hardcopy/IS5312_Final_Exam_EasyRead_A4.pdf",
    "ext": "PDF",
    "size": "1.44 MB",
    "hot": false
  },
  {
    "cat": "期末样题与官方说明",
    "title": "官方期末样题原卷 PDF（Q1–Q4）",
    "desc": "老师发布的 2026 期末机考样题原文件",
    "file": "IS5312_Final_Lab_Test_Sample_Questions.pdf",
    "href": "resources/exam/IS5312_Final_Lab_Test_Sample_Questions.pdf",
    "ext": "PDF",
    "size": "135.1 KB",
    "hot": true
  },
  {
    "cat": "期末样题与官方说明",
    "title": "官方期末样题完整答案 Notebook (.ipynb)",
    "desc": "含 Q1–Q4 全部逐问官方参考代码",
    "file": "Solution_to_the_sample_questions.ipynb",
    "href": "resources/exam/Solution_to_the_sample_questions.ipynb",
    "ext": "IPYNB",
    "size": "60.3 KB",
    "hot": true
  },
  {
    "cat": "期末样题与官方说明",
    "title": "2026 期末机考官方须知 (.docx)",
    "desc": "时间、教室、U 盘要求、Jupyter 规范与导出命名规则",
    "file": "IS5312_Final_Test_Instructions_2026.docx",
    "href": "resources/exam/IS5312_Final_Test_Instructions_2026.docx",
    "ext": "DOCX",
    "size": "180.7 KB",
    "hot": true
  },
  {
    "cat": "期末样题与官方说明",
    "title": "样题 Q3 配套数据：CityAQIData.txt",
    "desc": "城市 12 个月 AQI 数据文件",
    "file": "CityAQIData.txt",
    "href": "resources/exam/CityAQIData.txt",
    "ext": "TXT",
    "size": "0.2 KB",
    "hot": false
  },
  {
    "cat": "期末样题与官方说明",
    "title": "样题 Q4 配套数据：Pokenom.csv",
    "desc": "宝可梦训练师数据集",
    "file": "Pokenom.csv",
    "href": "resources/exam/Pokenom.csv",
    "ext": "CSV",
    "size": "19.6 KB",
    "hot": false
  },
  {
    "cat": "期末样题与官方说明",
    "title": "官方 37 道课后综合练习原版 (.ipynb)",
    "desc": "全套 Ex 1–Ex 37 题目与参考代码",
    "file": "IS5312_Some_Exercises.ipynb",
    "href": "resources/exam/IS5312_Some_Exercises.ipynb",
    "ext": "IPYNB",
    "size": "192.2 KB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 01 课件：Python 入门与基础运算",
    "desc": "原版课程 PPT（IS5312 week 1.pptx）",
    "file": "IS5312_Week_01.pptx",
    "href": "resources/slides/IS5312_Week_01.pptx",
    "ext": "PPTX",
    "size": "4.28 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 02 课件：字符串、列表与元组",
    "desc": "原版课程 PPT（IS5312 week 2.pptx）",
    "file": "IS5312_Week_02.pptx",
    "href": "resources/slides/IS5312_Week_02.pptx",
    "ext": "PPTX",
    "size": "16.96 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 03 课件：关系逻辑运算与条件分支",
    "desc": "原版课程 PPT（IS5312 week 3.pptx）",
    "file": "IS5312_Week_03.pptx",
    "href": "resources/slides/IS5312_Week_03.pptx",
    "ext": "PPTX",
    "size": "1.98 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 04 课件：for 循环与文件读写",
    "desc": "原版课程 PPT（IS5312 week 4.pptx）",
    "file": "IS5312_Week_04.pptx",
    "href": "resources/slides/IS5312_Week_04.pptx",
    "ext": "PPTX",
    "size": "1.19 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 05 课件：函数、集合与字典",
    "desc": "原版课程 PPT（IS5312 week 5.pptx）",
    "file": "IS5312_Week_05.pptx",
    "href": "resources/slides/IS5312_Week_05.pptx",
    "ext": "PPTX",
    "size": "2.37 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 06 课件：Lambda、递归与推导式",
    "desc": "原版课程 PPT（IS5312 week 6.pptx）",
    "file": "IS5312_Week_06.pptx",
    "href": "resources/slides/IS5312_Week_06.pptx",
    "ext": "PPTX",
    "size": "1.08 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 07 课件：高阶函数 map / filter / zip / 排序",
    "desc": "原版课程 PPT（IS5312 week 7.pptx）",
    "file": "IS5312_Week_07.pptx",
    "href": "resources/slides/IS5312_Week_07.pptx",
    "ext": "PPTX",
    "size": "1.04 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 08 课件：面向对象编程 OOP（样题占比 22%）",
    "desc": "原版课程 PPT（IS5312_week8.pptx）",
    "file": "IS5312_Week_08.pptx",
    "href": "resources/slides/IS5312_Week_08.pptx",
    "ext": "PPTX",
    "size": "1.18 MB",
    "hot": true
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 09 课件：NumPy 矩阵计算（样题占比 38%）",
    "desc": "原版课程 PPT（IS5312 week 9.pptx）",
    "file": "IS5312_Week_09.pptx",
    "href": "resources/slides/IS5312_Week_09.pptx",
    "ext": "PPTX",
    "size": "4.16 MB",
    "hot": true
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 10 课件：Pandas 数据分析（样题占比 40%）",
    "desc": "原版课程 PPT（IS5312 week 10.pptx）",
    "file": "IS5312_Week_10.pptx",
    "href": "resources/slides/IS5312_Week_10.pptx",
    "ext": "PPTX",
    "size": "4.90 MB",
    "hot": true
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 11 课件：Matplotlib 数据可视化",
    "desc": "原版课程 PPT（IS5312 week 11.pptx）",
    "file": "IS5312_Week_11.pptx",
    "href": "resources/slides/IS5312_Week_11.pptx",
    "ext": "PPTX",
    "size": "3.28 MB",
    "hot": true
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 12 课件：scikit-learn 机器学习入门",
    "desc": "原版课程 PPT（IS5312 Week 12.pptx）",
    "file": "IS5312_Week_12.pptx",
    "href": "resources/slides/IS5312_Week_12.pptx",
    "ext": "PPTX",
    "size": "3.34 MB",
    "hot": false
  },
  {
    "cat": "全学期 PPT 课件（Weeks 1–13）",
    "title": "Week 13 课件：全学期总结与期末复习",
    "desc": "原版课程 PPT（IS5312 week 13_Le.pptx）",
    "file": "IS5312_Week_13.pptx",
    "href": "resources/slides/IS5312_Week_13.pptx",
    "ext": "PPTX",
    "size": "278.4 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 02 作业讲评 PPT",
    "desc": "老师课堂作业常见错误总结",
    "file": "Week_02_Assignment_Feedback.pptx",
    "href": "resources/assignments/Week_02_Assignment_Feedback.pptx",
    "ext": "PPTX",
    "size": "781.5 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 04 作业讲评 PPT",
    "desc": "老师课堂作业常见错误总结",
    "file": "Week_04_Assignment_Feedback.pptx",
    "href": "resources/assignments/Week_04_Assignment_Feedback.pptx",
    "ext": "PPTX",
    "size": "828.3 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 05 作业讲评 PPT",
    "desc": "老师课堂作业常见错误总结",
    "file": "Week_05_Assignment_Feedback.pptx",
    "href": "resources/assignments/Week_05_Assignment_Feedback.pptx",
    "ext": "PPTX",
    "size": "732.9 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 03 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_03_Assignment_Solution.html",
    "href": "resources/assignments/Week_03_Assignment_Solution.html",
    "ext": "HTML",
    "size": "275.2 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 06 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_06_Assignment_Solution.html",
    "href": "resources/assignments/Week_06_Assignment_Solution.html",
    "ext": "HTML",
    "size": "571.5 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 07 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_07_Assignment_Solution.html",
    "href": "resources/assignments/Week_07_Assignment_Solution.html",
    "ext": "HTML",
    "size": "268.0 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 08 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_08_Assignment_Solution.html",
    "href": "resources/assignments/Week_08_Assignment_Solution.html",
    "ext": "HTML",
    "size": "276.6 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 09 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_09_Assignment_Solution.html",
    "href": "resources/assignments/Week_09_Assignment_Solution.html",
    "ext": "HTML",
    "size": "573.4 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 10 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_10_Assignment_Solution.html",
    "href": "resources/assignments/Week_10_Assignment_Solution.html",
    "ext": "HTML",
    "size": "572.2 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 11 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_11_Assignment_Solution.html",
    "href": "resources/assignments/Week_11_Assignment_Solution.html",
    "ext": "HTML",
    "size": "282.2 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Week 12 作业官方解答 (.html)",
    "desc": "浏览器直接打开查看代码与输出",
    "file": "Week_12_Assignment_Solution.html",
    "href": "resources/assignments/Week_12_Assignment_Solution.html",
    "ext": "HTML",
    "size": "278.6 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Mini-Project 任务说明 (.docx)",
    "desc": "AirlineSatisfaction 综合项目要求",
    "file": "IS5312_Mini_Project_Instructions.docx",
    "href": "resources/assignments/IS5312_Mini_Project_Instructions.docx",
    "ext": "DOCX",
    "size": "58.2 KB",
    "hot": false
  },
  {
    "cat": "每周作业、讲评与 Mini-Project",
    "title": "Mini-Project 官方参考解 (.ipynb)",
    "desc": "完整 Pandas + 可视化综合案例",
    "file": "Mini_Project_Sample_Solution.ipynb",
    "href": "resources/assignments/Mini_Project_Sample_Solution.ipynb",
    "ext": "IPYNB",
    "size": "559.3 KB",
    "hot": false
  }
];
