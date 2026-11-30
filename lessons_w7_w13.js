/* =====================================================================
   IS5312 Systematic Curriculum Part 2 — Weeks 7 to 13
   Covers: Higher-Order Functions, OOP, NumPy, Pandas, Matplotlib, sklearn, Final Q1–Q4
   ===================================================================== */

const WEEKS_PART2 = [
  {
    id: "w7",
    num: "07",
    title: "Week 7 · 高阶函数与自定义排序",
    lessons: [
      {
        id: "w7-1",
        title: "map / filter / zip / reduce",
        concept: [
          { h: "四大高阶函数速查", p: "map(fn, seq) 对每个元素做变换；filter(fn, seq) 只保留返回 True 的元素；zip(a, b) 把两个列表像拉链一样一一配对；functools.reduce(fn, seq) 累积合并成一个值。" },
          { h: "Python 3 必注意", p: "map / filter / zip 返回的是迭代器，必须套一层 list(...) 或 dict(zip(k, v)) 才能看到全部内容！" }
        ],
        syntax: 'list(map(lambda x: x * 2, [1, 2, 3]))         # [2, 4, 6]\nlist(filter(lambda x: x % 2 == 0, [1,2,3,4])) # [2, 4]\ndict(zip(["a", "b"], [10, 20]))               # {"a": 10, "b": 20}',
        example: 'from functools import reduce\nnums = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda x: x * 2, nums))\nevens = list(filter(lambda x: x % 2 == 0, nums))\nprod = reduce(lambda a, b: a * b, nums)\nprint("map:", doubled, "| filter:", evens, "| reduce乘积:", prod)\nkeys, vals = [1, 3, 5], [11, 22, 33]\nprint("zip转字典:", dict(zip(keys, vals)))',
        walkthrough: [
          { line: 'list(map(lambda x: x * 2, nums))', note: "每个元素乘 2，再转 list 显示。" },
          { line: 'list(filter(lambda x: x % 2 == 0, nums))', note: "只留下偶数 [2, 4]。" },
          { line: 'dict(zip(keys, vals))', note: "Exercise 23 经典写法：把两个等长列表配对成字典。" }
        ],
        practice: {
          prompt: "给定 l1 = [11, 22, 33] 和 l2 = [1, 3, 5]，用 zip() 创建字典 mapped，以 l2 为键、l1 为值；再用 filter() + lambda 从 l1 中筛出大于 15 的数存入 big。",
          starter: 'l1 = [11, 22, 33]\nl2 = [1, 3, 5]\n# TODO: 用 zip 创建 mapped，用 filter 创建列表 big\nmapped = \nbig = \nprint(mapped, big)\n',
          solution: 'l1 = [11, 22, 33]\nl2 = [1, 3, 5]\nmapped = dict(zip(l2, l1))\nbig = list(filter(lambda x: x > 15, l1))\nprint(mapped, big)',
          testCode: 'assert _ns.get("mapped") == {1: 11, 3: 22, 5: 33}, f"mapped 错误: {_ns.get(\'mapped\')}"\nassert _ns.get("big") == [22, 33], f"big 错误: {_ns.get(\'big\')}"'
        }
      },
      {
        id: "w7-2",
        title: "sorted(key=lambda) 自定义排序",
        concept: [
          { h: "按任意字段排序", p: "当列表里装的是元组或字典时，用 sorted(data, key=lambda x: 排序依据, reverse=True) 指定按哪一项排。" },
          { h: "字典按值排名前 N", p: "先用 d.items() 拿到 (key, value) 元组列表，再按 x[1]（value）降序排序！" }
        ],
        syntax: 'students = [("Amy", 82), ("Bob", 95), ("Cat", 78)]\nsorted(students, key=lambda x: x[1], reverse=True)',
        example: 'scores = {"Amy": 82, "Bob": 95, "Cat": 78, "Dan": 91}\nranked = sorted(scores.items(), key=lambda kv: kv[1], reverse=True)\nfor name, sc in ranked:\n    print(f"{name}: {sc}")',
        walkthrough: [
          { line: 'scores.items()', note: "得到 [(\"Amy\", 82), (\"Bob\", 95), ...]。" },
          { line: 'key=lambda kv: kv[1]', note: "按元组的第 2 项（分数）排序；reverse=True 从高到低。" }
        ],
        practice: {
          prompt: "给定 products = [(\"A\", 29.9), (\"B\", 14.5), (\"C\", 45.0)]，用 sorted() 按价格从低到高排序存入 cheap_first，按价格从高到低存入 exp_first。",
          starter: 'products = [("A", 29.9), ("B", 14.5), ("C", 45.0)]\n# TODO: 用 sorted + key=lambda 排序\ncheap_first = \nexp_first = \nprint(cheap_first)\n',
          solution: 'products = [("A", 29.9), ("B", 14.5), ("C", 45.0)]\ncheap_first = sorted(products, key=lambda x: x[1])\nexp_first = sorted(products, key=lambda x: x[1], reverse=True)\nprint(cheap_first)',
          testCode: 'assert _ns.get("cheap_first") == [("B", 14.5), ("A", 29.9), ("C", 45.0)]\nassert _ns.get("exp_first") == [("C", 45.0), ("A", 29.9), ("B", 14.5)]'
        }
      }
    ]
  },

  {
    id: "w8",
    num: "08",
    title: "Week 8 · 面向对象 OOP（必考 22%）",
    lessons: [
      {
        id: "w8-1",
        title: "类 class、__init__、self 与 __str__",
        concept: [
          { h: "类与对象的核心概念", p: "class 是模板，每次调用 类名(...) 就会创建一个具体对象（实例）。self 代表当前对象本身。" },
          { h: "__init__ 与实例属性", p: "双下划线 init 双下划线会在创建对象时自动执行，用来初始化 self.属性名 = 参数。如果类要存列表，就在 __init__ 里写 self.items = []。" },
          { h: "__str__ 必须 return 字符串", p: "当你 print(obj) 时会自动调用 __str__(self)。里面必须用 return f\"...\" 返回字符串，绝对不能写 print()，否则报 TypeError！" }
        ],
        syntax: 'class EditorReview:\n    def __init__(self, name, score, comment):\n        self.name = name\n        self.score = score\n        self.comment = comment\n    def __str__(self):\n        return f"{self.name}: {self.score} - {self.comment}"',
        example: 'class EditorReview:\n    def __init__(self, editor_name, score, comment):\n        self.editor_name = editor_name\n        self.score = score\n        self.comment = comment\n\n    def __str__(self):\n        return f"{self.editor_name}: {self.score} - {self.comment}"\n\nr = EditorReview("Editor1", 5, "Clear and accurate")\nprint(r)',
        walkthrough: [
          { line: 'def __init__(self, editor_name, ...):', note: "所有类方法的第一个参数都必须写 self，调用时不用传 self。" },
          { line: 'return f"{self.editor_name}: ..."', note: "print(r) 会自动调用 __str__ 并打印它 return 的文字。" }
        ],
        practice: {
          prompt: "编写类 Rectangle，__init__(self, width, height) 保存宽高，定义 area(self) 返回面积，定义 __str__(self) 返回 \"Rect(宽x高)\"（例如 Rect(4x5)）。",
          starter: 'class Rectangle:\n    def __init__(self, width, height):\n        # TODO\n        pass\n    def area(self):\n        # TODO\n        pass\n    def __str__(self):\n        # TODO: 返回 f"Rect({self.width}x{self.height})"\n        pass\n\nr = Rectangle(4, 5)\nprint(r, "面积:", r.area())\n',
          solution: 'class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\n    def __str__(self):\n        return f"Rect({self.width}x{self.height})"\n\nr = Rectangle(4, 5)\nprint(r, "面积:", r.area())',
          testCode: 'R = _ns.get("Rectangle")\nassert R is not None\nt = R(3, 7)\nassert t.area() == 21, f"area() 应返回 21，实际 {t.area()}"\nassert str(t) == "Rect(3x7)", f"__str__() 应返回 \'Rect(3x7)\'，实际 {str(t)!r}"'
        }
      },
      {
        id: "w8-2",
        title: "类变量、对象列表与双类协作",
        concept: [
          { h: "类变量 vs 实例变量", p: "写在 class 内、方法外的变量是类变量（所有对象共享同一份）；写在 self.xxx 上的是实例变量（每个对象独有）。" },
          { h: "对象列表与双类协作（期末 Q1 核心）", p: "一个类的属性列表（如 self.reviews = []）可以存放另一个类的对象，通过循环遍历 r.score 求平均分或评估结果。" }
        ],
        syntax: 'class Article:\n    def __init__(self, title):\n        self.title = title\n        self.reviews = []          # 存放 Review 对象\n    def add_review(self, rev):\n        self.reviews.append(rev)',
        example: 'class Review:\n    def __init__(self, score):\n        self.score = score\n\nclass Article:\n    publisher = "CityU Daily"   # 类变量\n    def __init__(self, title):\n        self.title = title\n        self.reviews = []\n    def add_review(self, rev):\n        self.reviews.append(rev)\n    def avg_score(self):\n        return sum(r.score for r in self.reviews) / len(self.reviews)\n\na = Article("AI News")\na.add_review(Review(5))\na.add_review(Review(4))\nprint(Article.publisher, "|", a.title, "| 均分:", a.avg_score())',
        walkthrough: [
          { line: 'publisher = "CityU Daily"', note: "类变量，直接挂在 Article 类上共享。" },
          { line: 'sum(r.score for r in self.reviews)', note: "遍历列表里的每个 Review 对象取出 .score 属性求和。" }
        ],
        practice: {
          prompt: "补全 Classroom 类：__init__ 初始化 self.scores = []；add(self, s) 追加分数；passed_count(self) 返回 >= 60 的人数。",
          starter: 'class Classroom:\n    def __init__(self):\n        self.scores = []\n    def add(self, s):\n        # TODO\n        pass\n    def passed_count(self):\n        # TODO: 返回 self.scores 中 >= 60 的数量\n        pass\n\nc = Classroom()\nfor x in [45, 78, 92, 58, 60]:\n    c.add(x)\nprint("及格人数:", c.passed_count())\n',
          solution: 'class Classroom:\n    def __init__(self):\n        self.scores = []\n    def add(self, s):\n        self.scores.append(s)\n    def passed_count(self):\n        return sum(1 for x in self.scores if x >= 60)\n\nc = Classroom()\nfor x in [45, 78, 92, 58, 60]:\n    c.add(x)\nprint("及格人数:", c.passed_count())',
          testCode: 'C = _ns.get("Classroom")\nobj = C()\nfor x in [59, 60, 88, 30, 100]: obj.add(x)\nassert obj.passed_count() == 3, f"应返回 3，实际 {obj.passed_count()}"'
        }
      },
      {
        id: "w8-3",
        title: "继承、重写 super() 与 isinstance",
        concept: [
          { h: "继承语法", p: "class Bus(Vehicle): 表示 Bus 继承 Vehicle，自动拥有父类的全部属性和方法。" },
          { h: "super() 调用父类", p: "子类重写 __init__ 或业务方法时，用 super().__init__(...) 复用父类初始化，用 super().fare() 拿到父类原结果再加工（千万不要写 self.fare() 导致死循环！）。" },
          { h: "类型关系判断", p: "isinstance(b, Vehicle) 和 issubclass(Bus, Vehicle) 都返回 True。" }
        ],
        syntax: 'class Bus(Vehicle):\n    def fare(self):\n        return super().fare() * 1.10',
        example: 'class Vehicle:\n    def __init__(self, name, capacity):\n        self.name = name\n        self.capacity = capacity\n    def fare(self):\n        return self.capacity * 100\n\nclass Bus(Vehicle):\n    def fare(self):\n        return super().fare() * 1.10\n\nb = Bus("School Bus", 50)\nprint("Bus票价:", b.fare())\nprint("isinstance:", isinstance(b, Vehicle), "| issubclass:", issubclass(Bus, Vehicle))',
        walkthrough: [
          { line: 'class Bus(Vehicle):', note: "Exercise 25 原题：Bus 继承 Vehicle。" },
          { line: 'super().fare() * 1.10', note: "先调父类算出 5000，再加收 10% 维护费得 5500.0。" }
        ],
        practice: {
          prompt: "给定父类 Person(name)，编写子类 Employee(Person)，在 __init__(self, name, salary) 里用 super().__init__(name) 保存姓名并保存 self.salary，再写 annual_salary(self) 返回 salary * 12。",
          starter: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Employee(Person):\n    def __init__(self, name, salary):\n        # TODO: 用 super() 初始化 name，并保存 self.salary\n        pass\n    def annual_salary(self):\n        # TODO\n        pass\n\ne = Employee("Ada", 30000)\nprint(e.name, e.annual_salary())\n',
          solution: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Employee(Person):\n    def __init__(self, name, salary):\n        super().__init__(name)\n        self.salary = salary\n    def annual_salary(self):\n        return self.salary * 12\n\ne = Employee("Ada", 30000)\nprint(e.name, e.annual_salary())',
          testCode: 'P, E = _ns.get("Person"), _ns.get("Employee")\nassert issubclass(E, P), "Employee 必须继承 Person"\nemp = E("Bob", 25000)\nassert emp.name == "Bob" and emp.annual_salary() == 300000'
        }
      }
    ]
  },

  {
    id: "w9",
    num: "09",
    title: "Week 9 · NumPy 矩阵分析（必考 38%）",
    lessons: [
      {
        id: "w9-1",
        title: "数组创建、shape、reshape 与 2D 切片",
        concept: [
          { h: "常用创建函数", p: "np.array(...)、np.zeros((行,列))、np.ones((行,列))、np.arange(起,止,步)、np.random.randint(低, 高+1, size=(行,列))。" },
          { h: "形状与转置", p: "A.shape 看 (行数, 列数)；A.ndim 看维度；A.reshape(r, c) 变形状；A.T 行列转置；A[::-1] 反转。" },
          { h: "二维切片 A[行, 列]", p: "逗号前挑行、逗号后挑列！例如 A[1:, 0] 跳过第 0 行拿第 0 列；A[:, :6] 拿所有行的前 6 列。" }
        ],
        syntax: 'A = np.arange(1, 13).reshape(3, 4)\nA.shape    # (3, 4)\nA[:, :2]   # 所有行的前 2 列\nA.T        # 转置成 (4, 3)',
        example: 'import numpy as np\nA = np.arange(1, 13).reshape(3, 4)\nprint("原矩阵 A (3x4):\\n", A)\nprint("前两列 A[:, :2]:\\n", A[:, :2])\nprint("转置后形状:", A.T.shape)',
        walkthrough: [
          { line: 'np.arange(1, 13).reshape(3, 4)', note: "生成 1~12 共 12 个数并排成 3 行 4 列。" },
          { line: 'A[:, :2]', note: "冒号表示全选行，:2 表示索引 0 和 1 两列。" }
        ],
        practice: {
          prompt: "用 NumPy 创建 1~12 的 3 行 4 列矩阵 A，提取它的最后两列存入 right_half（形状应为 (3, 2)），并求转置矩阵存入 AT。",
          starter: 'import numpy as np\nA = np.arange(1, 13).reshape(3, 4)\n# TODO: 提取最后两列存入 right_half，转置存入 AT\nright_half = \nAT = \nprint(right_half)\n',
          solution: 'import numpy as np\nA = np.arange(1, 13).reshape(3, 4)\nright_half = A[:, 2:]\nAT = A.T\nprint(right_half)',
          testCode: 'import numpy as np\nassert _ns["right_half"].shape == (3, 2) and int(_ns["right_half"][0, 0]) == 3\nassert _ns["AT"].shape == (4, 3)'
        }
      },
      {
        id: "w9-2",
        title: "axis=0 vs axis=1、布尔筛选与 np.where",
        demo: "axis",
        concept: [
          { h: "axis=0 与 axis=1 方向区分", p: "axis=0 沿纵轴按列汇总（计算每一列的统计量）；axis=1 沿横轴按行汇总（计算每一行的统计量）。" },
          { h: "多条件筛选必用 & | ()", p: "NumPy 数组条件严禁写 and / or，必须写成 (A > 2) & (A < 5)（每个条件用圆括号包起来）。" },
          { h: "np.where 广播二选一（期末 Q2 核心）", p: "np.where(条件, 满足变成啥, 不满足变成啥)，例如 np.where(A >= col_means, 100, 0) 自动按列广播！" }
        ],
        syntax: 'col_means = A.mean(axis=0)             # 每列均值\nrow_means = A.mean(axis=1)             # 每行均值\nB = np.where(A >= col_means, 100, 0)   # 广播替换',
        example: 'import numpy as np\nA = np.array([[4, 3, 5, 2], [3, 4, 3, 2], [5, 4, 4, 5]])\ncol_m = A.mean(axis=0)\nB = np.where(A >= col_m, 100, 0)\nprint("每列均值:", np.round(col_m, 2))\nprint("广播替换 100/0:\\n", B)',
        walkthrough: [
          { line: 'A.mean(axis=0)', note: "3 行压成 1 行，算出 4 列各自的均值。" },
          { line: 'np.where(A >= col_m, 100, 0)', note: "每个元素跟所在列均值比较，≥均值变 100，否则变 0。" }
        ],
        practice: {
          prompt: "给定矩阵 A = np.array([[1, 6, 3], [4, 2, 9]])，计算每列平均值存入 col_means，再用 np.where 把 A 中所有奇数替换为 -1、偶数保持原值存入 clean（Exercise 29 核心）。",
          starter: 'import numpy as np\nA = np.array([[1, 6, 3], [4, 2, 9]])\n# TODO: 计算 col_means 与 clean\ncol_means = \nclean = \nprint(col_means)\nprint(clean)\n',
          solution: 'import numpy as np\nA = np.array([[1, 6, 3], [4, 2, 9]])\ncol_means = A.mean(axis=0)\nclean = np.where(A % 2 == 1, -1, A)\nprint(col_means)\nprint(clean)',
          testCode: 'import numpy as np\nassert np.allclose(_ns["col_means"], [2.5, 4.0, 6.0])\nassert np.array_equal(_ns["clean"], np.array([[-1, 6, -1], [4, 2, -1]]))'
        }
      },
      {
        id: "w9-3",
        title: "并列最值、众数 np.unique 与 genfromtxt",
        concept: [
          { h: "找全所有并列最值（include all ties）", p: "np.argmax 只返回第 1 个！找全部并列最大值的索引必须写：np.where(x == x.max())[0]（打印 1-based 编号再 +1）。" },
          { h: "找众数（出现次数最多，含并列）", p: "vals, cnts = np.unique(arr, return_counts=True)，然后取 vals[cnts == cnts.max()] 即可一次拿全并列众数！" },
          { h: "读混合文字+数字文件（期末 Q3 核心）", p: "必须写 np.genfromtxt(文件名, dtype=str, delimiter=\",\") 全按文字读入，否则表头和城市名会变 nan！切出数字区后再 .astype(int)。" }
        ],
        syntax: 'vals, cnts = np.unique(row, return_counts=True)\nmodes = vals[cnts == cnts.max()]\ndata = np.genfromtxt("names.txt", dtype=str, delimiter=";")',
        example: 'import numpy as np\n# 1) 并列众数\nrow = np.array([3, 4, 3, 4, 5])\nvals, cnts = np.unique(row, return_counts=True)\nprint("并列众数:", vals[cnts == cnts.max()])\n\n# 2) 读取内置 names.txt\nraw = np.genfromtxt("names.txt", dtype=str, delimiter=";")\nnames = np.array([s.strip() for s in raw if s.strip()])\nu, c = np.unique(names, return_counts=True)\nprint("出现最多的名字:", u[c == c.max()], "次数:", c.max())',
        walkthrough: [
          { line: 'vals[cnts == cnts.max()]', note: "3 和 4 都出现 2 次，不会漏掉并列！" },
          { line: 'np.genfromtxt("names.txt", dtype=str, delimiter=";")', note: "Exercise 31 真题：直接读取内置虚拟文件 names.txt。" }
        ],
        practice: {
          prompt: "给定一维数组 scores = np.array([4.2, 3.8, 4.2, 2.5, 4.2])，找出所有最大值对应的 1-based 编号列表（存入 best_idx，应为 [1, 3, 5]），并求 scores 的众数存入 modes。",
          starter: 'import numpy as np\nscores = np.array([4.2, 3.8, 4.2, 2.5, 4.2])\n# TODO: 找出全部最大值 1-based 编号存入 best_idx，求众数存入 modes\nbest_idx = \nvals, cnts = np.unique(scores, return_counts=True)\nmodes = \nprint(best_idx, modes)\n',
          solution: 'import numpy as np\nscores = np.array([4.2, 3.8, 4.2, 2.5, 4.2])\nbest_idx = (np.where(scores == scores.max())[0] + 1).tolist()\nvals, cnts = np.unique(scores, return_counts=True)\nmodes = vals[cnts == cnts.max()]\nprint(best_idx, modes)',
          testCode: 'import numpy as np\nassert list(_ns["best_idx"]) == [1, 3, 5], f"best_idx 应为 [1, 3, 5]，实际 {_ns[\'best_idx\']}"\nassert np.allclose(_ns["modes"], [4.2])'
        }
      }
    ]
  },

  {
    id: "w10",
    num: "10",
    title: "Week 10 · Pandas 表格清洗与分析（必考 40%）",
    lessons: [
      {
        id: "w10-1",
        title: "读 CSV、Series 与 loc / iloc 选择",
        concept: [
          { h: "Series 与 DataFrame", p: "DataFrame 是整张 Excel 表格，取出其中一列 df[\"col\"] 就是一个一维 Series。" },
          { h: "loc vs iloc 区别（Week 10 重点）", p: "df.loc[行标签, 列名] 按名字选，切片包含右边界（df.loc[0:2] 取 0,1,2 三行）；df.iloc[行号, 列号] 按整数位置选，切片不含右边界（df.iloc[0:2] 取 0,1 两行）。" }
        ],
        syntax: 'df = pd.read_csv("students_info.csv")\ndf.loc[0:2, ["Name", "Age"]]   # 标签(含2)\ndf.iloc[0:2, 0:2]              # 位置(不含2)',
        example: 'import pandas as pd\ndf = pd.read_csv("examples/students_info.csv")\nprint("表格形状:", df.shape)\nprint(df.head(3))\nprint("iloc 前2行前2列:\\n", df.iloc[0:2, 0:2])',
        walkthrough: [
          { line: 'pd.read_csv("examples/students_info.csv")', note: "直接读取内置的 Week 10/Ex 34 真实课程 CSV。" },
          { line: 'df.iloc[0:2, 0:2]', note: "按位置切前 2 行、前 2 列。" }
        ],
        practice: {
          prompt: "读取内置文件 \"cake_sales.csv\" 存入 df，取出前 3 行存入 top3（使用 .head(3) 或 .iloc[:3]），并把总行数存入 row_count。",
          starter: 'import pandas as pd\n# TODO: 读取 cake_sales.csv 存入 df，取前 3 行存入 top3，总行数存入 row_count\ndf = \ntop3 = \nrow_count = \nprint(row_count)\nprint(top3)\n',
          solution: 'import pandas as pd\ndf = pd.read_csv("cake_sales.csv")\ntop3 = df.head(3)\nrow_count = len(df)\nprint(row_count)\nprint(top3)',
          testCode: 'assert len(_ns["top3"]) == 3 and _ns["row_count"] == len(_ns["df"]) and _ns["row_count"] > 0'
        }
      },
      {
        id: "w10-2",
        title: "缺失值、删异常、np.select、map 与 groupby",
        demo: "pandas",
        concept: [
          { h: "数据清洗 5 连招（期末 Q4 40 分核心）", p: "① .isna().sum() 查缺失 ② .fillna(\"Inactive\") 填缺失 ③ df = df[df[\"Coins\"] != 99999] 删异常行 ④ np.select(条件列表, 值列表, default=\"None\") 多分支造列 ⑤ .map(字典) 把文字映射成数字。" },
          { h: "统计与分组 3 招", p: ".value_counts().head(5) 统计前 5；.groupby(\"Region\")[\"Coins\"].mean() 分组均值；.sort_values(ascending=False) 降序排；去重用 df = df.drop_duplicates()（切忌加 inplace=True 再赋值！）。" }
        ],
        syntax: 'df["Date"] = df["Date"].fillna("Inactive")\ndf = df[df["Coins"] != 99999]\ndf["GiftCode"] = df["Gift"].map({"None": 0, "Pikacu": 1})\ndf.groupby("Region")["Coins"].mean().sort_values(ascending=False)',
        example: 'import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\n    "ID": [48, 12, 16, 7, 99],\n    "Coins": [500, 300, 400, 200, 99999],\n    "Date": ["2024-05", None, "2024-06", None, "2024-01"]\n})\ndf["Date"] = df["Date"].fillna("Inactive")\ndf = df[df["Coins"] != 99999].copy()\nconds = [(df["ID"]%6==0)&(df["ID"]%8==0), df["ID"]%6==0, df["ID"]%8==0]\ndf["Gift"] = np.select(conds, ["Pikacu", "Charmandir", "Bulbasar"], default="None")\ndf["Code"] = df["Gift"].map({"None":0, "Pikacu":1, "Charmandir":2, "Bulbasar":3})\nprint(df)',
        walkthrough: [
          { line: 'df["Date"].fillna("Inactive")', note: "把缺失日期替换为 Inactive。" },
          { line: 'df = df[df["Coins"] != 99999].copy()', note: "移除作弊金币行。" },
          { line: 'np.select(conds, [...], default="None")', note: "注意把同时被 6 和 8 整除放第一条！" }
        ],
        practice: {
          prompt: "对下方 df 完成 3 步：① 用 \"Inactive\" 填补 Date 列缺失值；② 删掉 Coins == 99999 的行；③ 按 Region 分组算 Coins 均值存入 avg_by_region。",
          starter: 'import pandas as pd\ndf = pd.DataFrame({\n    "Region": ["A", "A", "B", "B"],\n    "Coins": [100, 300, 500, 99999],\n    "Date": ["2024-01", None, "2024-02", "2024-03"]\n})\n# TODO: 填缺失、删 99999、按 Region 分组求 Coins 均值存入 avg_by_region\n\navg_by_region = \nprint(avg_by_region)\n',
          solution: 'import pandas as pd\ndf = pd.DataFrame({\n    "Region": ["A", "A", "B", "B"],\n    "Coins": [100, 300, 500, 99999],\n    "Date": ["2024-01", None, "2024-02", "2024-03"]\n})\ndf["Date"] = df["Date"].fillna("Inactive")\ndf = df[df["Coins"] != 99999]\navg_by_region = df.groupby("Region")["Coins"].mean()\nprint(avg_by_region)',
          testCode: 'assert _ns["df"]["Date"].isna().sum() == 0, "Date 仍有缺失值"\nassert 99999 not in _ns["df"]["Coins"].values, "未删除 99999"\nassert _ns["avg_by_region"]["A"] == 200 and _ns["avg_by_region"]["B"] == 500'
        }
      }
    ]
  },

  {
    id: "w11",
    num: "11",
    title: "Week 11 · Matplotlib 数据可视化",
    lessons: [
      {
        id: "w11-1",
        title: "五大常用图表与多线/子图",
        concept: [
          { h: "5 种图表函数", p: "柱状图 plt.bar(x, y)、折线图 plt.plot(x, y)、散点图 plt.scatter(x, y)、直方图 plt.hist(vals, bins=10)、饼图 plt.pie(vals, labels=..., autopct='%.1f%%')。" },
          { h: "图表装饰四件套", p: "plt.title(\"标题\")、plt.xlabel(\"X轴\")、plt.ylabel(\"Y轴\")、多条曲线时加 label=\"...\" + plt.legend()，最后 plt.show()。" },
          { h: "饼图百分比细节", p: "autopct='%.1f%%' 必须写两个百分号 %% 才能显示成 29.2%！" }
        ],
        syntax: 'plt.bar(top5.index, top5.values)\nplt.title("Top 5 Regions")\nplt.xlabel("Region"); plt.ylabel("Count")\nplt.show()',
        example: 'import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv("GDP.csv")\nplt.figure(figsize=(6, 3.5))\nfor col in ["Asia", "Korea", "China"]:\n    if col in df.columns:\n        plt.plot(df.iloc[:, 0], df[col], marker="o", label=col)\nplt.title("GDP Trend")\nplt.legend()\nplt.show()',
        walkthrough: [
          { line: 'pd.read_csv("GDP.csv")', note: "直接读取内置的 Week 11 / Ex 36 真实 GDP.csv！" },
          { line: 'plt.plot(..., marker="o", label=col)', note: "在同一坐标系画多条带图例的折线，右侧实时出图！" }
        ],
        practice: {
          prompt: "用 plt.bar 画出 regions = [\"Kanto\", \"Johto\", \"Hoenn\"] 对应人数 counts = [42, 35, 28] 的柱状图，设置标题 \"Top Regions\" 并调用 plt.show()（点击运行即可在右侧看到真实图表！）。",
          starter: 'import matplotlib.pyplot as plt\nregions = ["Kanto", "Johto", "Hoenn"]\ncounts = [42, 35, 28]\n# TODO: 画柱状图、加标题、调用 plt.show()\n',
          solution: 'import matplotlib.pyplot as plt\nregions = ["Kanto", "Johto", "Hoenn"]\ncounts = [42, 35, 28]\nplt.bar(regions, counts)\nplt.title("Top Regions")\nplt.xlabel("Region")\nplt.ylabel("Count")\nplt.show()',
          testCode: 'assert "plt.bar" in __user_code__ and "plt.show" in __user_code__, "请使用 plt.bar() 并调用 plt.show()"\nassert len(_imgs) >= 1, "未生成图表，请检查是否调用了 plt.show()"'
        }
      }
    ]
  },

  {
    id: "w12",
    num: "12",
    title: "Week 12 · scikit-learn 机器学习入门",
    lessons: [
      {
        id: "w12-1",
        title: "预处理、模型选型与 fit/predict 四步",
        concept: [
          { h: "四大标准步骤（所有模型通用）", p: "① 特征编码：文字类别列用 pd.get_dummies(df) 或 OneHotEncoder 转 0/1；② 切分 train_test_split(X, y, test_size=0.2)；③ 训练 model.fit(X_train, y_train)；④ 预测 pred = model.predict(X_test)。" },
          { h: "三个核心模型怎么选？", p: "预测连续数值（房价、销售额）→ LinearRegression；预测类别（是否流失、垃圾邮件 0/1）→ LogisticRegression 或 DecisionTreeClassifier。" },
          { h: "评估指标", p: "分类看 Confusion Matrix（混淆矩阵）、Accuracy（准确率）、Precision/Recall 与 ROC 曲线；回归看 R² / MSE。" }
        ],
        syntax: 'X = pd.get_dummies(df[["Dept", "Hours"]])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2)\nmodel = DecisionTreeClassifier()\nmodel.fit(X_tr, y_tr)\npred = model.predict(X_te)',
        example: '# 演示文字特征 One-Hot 编码与手动准确率计算（秒跑无需额外大包）\nimport pandas as pd\ndf = pd.DataFrame({"Dept": ["IT", "HR", "IT", "Sales"], "Left": [1, 0, 0, 1]})\nencoded = pd.get_dummies(df[["Dept"]], dtype=int)\nprint("One-Hot 编码后:\\n", encoded)\ny_true = [1, 0, 1, 1, 0]\ny_pred = [1, 0, 0, 1, 0]\nacc = sum(a == b for a, b in zip(y_true, y_pred)) / len(y_true)\nprint(f"分类准确率 Accuracy = {acc:.0%}")',
        walkthrough: [
          { line: 'pd.get_dummies(df[["Dept"]], dtype=int)', note: "把文字部门列转成 0/1 哑变量，机器学习模型才能读懂。" },
          { line: 'acc = sum(a == b ...)', note: "预测对了 4/5，Accuracy = 80%。" }
        ],
        practice: {
          prompt: "对下方 df 的文字列 \"Color\" 做 One-Hot 编码（整数 0/1）存入 X_enc；并计算真实标签 y_true 与预测 y_pred 的准确率（0~1 小数）存入 acc。",
          starter: 'import pandas as pd\ndf = pd.DataFrame({"Color": ["Red", "Blue", "Red"]})\n\ny_true = [1, 0, 1, 0]\ny_pred = [1, 1, 1, 0]\n\n# 在下方编写你的代码，生成变量 X_enc 和 acc\n',
          solution: 'import pandas as pd\ndf = pd.DataFrame({"Color": ["Red", "Blue", "Red"]})\nX_enc = pd.get_dummies(df[["Color"]], dtype=int)\ny_true = [1, 0, 1, 0]\ny_pred = [1, 1, 1, 0]\nacc = sum(a == b for a, b in zip(y_true, y_pred)) / len(y_true)\nprint(X_enc)\nprint("acc:", acc)',
          testCode: 'assert _ns["X_enc"].shape == (3, 2), "X_enc 应有 3 行 2 列"\nassert abs(_ns["acc"] - 0.75) < 1e-6, f"acc 应为 0.75，实际 {_ns[\'acc\']}"'
        }
      }
    ]
  }
];

const COURSE_WEEKS = [...WEEKS_PART1, ...WEEKS_PART2];
