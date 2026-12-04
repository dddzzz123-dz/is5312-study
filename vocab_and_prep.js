/* =====================================================================
   IS5312 High-Frequency Vocabulary (No "陷阱必背") & Exam Prep Data
   ===================================================================== */

const VOCAB_CARDS = [
  { cat: "题干高频动词", en: "rounded to 2 decimal places", zh: "保留 2 位小数输出", code: 'f"{val:.2f}"' },
  { cat: "题干高频动词", en: "1-based index", zh: "从 1 开始编号（Python 索引 + 1）", code: "idx + 1" },
  { cat: "题干高频动词", en: "include all ties", zh: "包含所有并列最大/最小值", code: "np.where(x == x.max())[0]" },
  { cat: "题干高频动词", en: "ascending / descending", zh: "升序（小→大）/ 降序（大→小）", code: "sort_values(ascending=False)" },

  { cat: "基础语法词", en: "floor division / remainder", zh: "整除取商 // 与 取余数 %", code: "10 // 3 == 3, 10 % 3 == 1" },
  { cat: "基础语法词", en: "slicing & reverse", zh: "左闭右开切片与步长反转", code: "s[1:4]  /  s[::-1]" },
  { cat: "基础语法词", en: "strip / split / join", zh: "去首尾空格换行 / 拆分 / 拼接", code: 'line.strip().split(",")' },
  { cat: "基础语法词", en: "in-place sort vs sorted", zh: "原地排序返回 None vs 返回新列表", code: "lst.sort()  /  sorted(lst)" },

  { cat: "函数与容器", en: "return a tuple", zh: "函数用逗号一次返回多个值", code: "return is_ready, avg_score" },
  { cat: "函数与容器", en: "dictionary frequency count", zh: "字典安全计数（不报 KeyError）", code: "d[w] = d.get(w, 0) + 1" },
  { cat: "函数与容器", en: "list / dict comprehension", zh: "列表推导式与字典推导式", code: "[x*2 for x in nums if x > 0]" },
  { cat: "函数与容器", en: "map / filter / zip", zh: "逐项映射 / 条件过滤 / 双列表配对", code: "dict(zip(keys, vals))" },

  { cat: "OOP 术语", en: "constructor (__init__)", zh: "构造函数：创建对象时初始化属性", code: "def __init__(self, ...):" },
  { cat: "OOP 术语", en: "string representation", zh: "打印对象的字符串外观（必用 return）", code: 'def __str__(self): return f"..."' },
  { cat: "OOP 术语", en: "inherit / override / super()", zh: "继承父类、重写方法并调用父类实现", code: "class Bus(Vehicle): super().fare()" },
  { cat: "OOP 术语", en: "isinstance / issubclass", zh: "判断对象所属类 / 类继承关系", code: "isinstance(b, Vehicle)" },

  { cat: "NumPy 术语", en: "axis=0 vs axis=1", zh: "沿列聚合（每列）vs 沿行聚合（每行）", code: "A.mean(axis=0) / A.mean(axis=1)" },
  { cat: "NumPy 术语", en: "broadcasting / np.where", zh: "数组广播与条件二选一替换", code: "np.where(A >= col_means, 100, 0)" },
  { cat: "NumPy 术语", en: "most frequently occurring", zh: "出现次数最多的值（含并列众数）", code: "vals, cnts = np.unique(a, return_counts=True)" },
  { cat: "NumPy 术语", en: "reshape / transpose (.T)", zh: "重塑矩阵行列维度与转置", code: "A.reshape(3, 4)  /  A.T" },

  { cat: "Pandas & 画图", en: "loc vs iloc", zh: "按标签选（含右界）vs 按位置选（不含右界）", code: "df.loc[0:2]  /  df.iloc[0:2]" },
  { cat: "Pandas & 画图", en: "replace missing / drop duplicates", zh: "填补缺失值 NaN / 删除重复行", code: 'df[c].fillna("Inactive") / df.drop_duplicates()' },
  { cat: "Pandas & 画图", en: "groupby aggregation", zh: "按类别分组求均值/总和/计数", code: 'df.groupby("Region")["Coins"].mean()' },
  { cat: "Pandas & 画图", en: "pie chart autopct", zh: "饼图显示 1 位小数百分比（双 %%）", code: "plt.pie(v, labels=..., autopct='%.1f%%')" }
];

const EXAM_CHECKLIST = [
  { id: "ck1", text: "12月4日 09:00 上 Canvas 查考场教室与座位（LI-G600 / 3610 / 4208 / 4307 / 4400 / 4412）" },
  { id: "ck2", text: "携带 CityU 实体学生证 + 纸质开卷资料（不限页数，严禁电子设备）+ 薄外套 + 黑/蓝签字笔 + 水" },
  { id: "ck3", text: "确认已提前提交 ≥10GB U 盘（考试现场领取使用）" },
  { id: "ck4", text: "19:00–19:20 进场启动 Anaconda → 只开 Jupyter Notebook → 跑 import numpy, pandas, matplotlib 确认环境正常" },
  { id: "ck5", text: "写代码全程使用英文输入法，避免中文全角逗号、括号、冒号导致 SyntaxError" },
  { id: "ck6", text: "21:20 停笔改名：YourNameStudentIDFinal（严禁空格！）→ 点 Kernel → Restart & Run All 确认 0 报错" },
  { id: "ck7", text: "File → Download as → HTML，把 .html 和 .ipynb 复制到 U 盘根目录，双击 U 盘里的 HTML 检查所有代码与图表" },
  { id: "ck8", text: "确认文件已拷进 U 盘再关机离场；12月8日 13:00–18:00 至 LI-6372 领回 U 盘" }
];
