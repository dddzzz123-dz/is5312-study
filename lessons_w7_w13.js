/* IS5312 Systematic Curriculum (WEEKS_PART2) — Bilingual Prompts & Step-by-Step Solutions */
const WEEKS_PART2 = [
  {
    "id": "w7",
    "num": "07",
    "title": "Week 7 · 高阶函数与自定义排序",
    "lessons": [
      {
        "id": "w7-1",
        "title": "map / filter / zip / reduce",
        "concept": [
          {
            "h": "它们作用于谁？哪个需要 import？",
            "p": "map、filter、zip 是 Python 内置函数，无需 import 直接用；只有 reduce 放在标准库 functools 里，用前必须写 from functools import reduce。它们都作用于列表/元组等序列，相当于省掉手写 for 循环的快捷工具。"
          },
          {
            "h": "四个工具各自干什么（输入 → 动作 → 结果）",
            "p": "① map(加工规则, 列表)：把列表每个元素套入规则加工（如全部乘 2）；② filter(判断规则, 列表)：只留下判断为 True 的元素；③ zip(列表1, 列表2)：把两个列表按位置一对一拉链配对（按短的截断）；④ reduce(两两合并规则, 列表)：从左到右滚雪球合并成 1 个值（如连乘）。"
          },
          {
            "h": "为什么外面要套 list(...) 或 dict(...)？",
            "p": "map / filter / zip 直接打印只是一层“未拆封包裹”（如 <map object>），套上 list(...) 才展开成列表；zip 配对结果套 dict(zip(键列表, 值列表)) 可直接变字典。"
          }
        ],
        "syntax": "from functools import reduce\n\nlist(map(lambda x: x * 2, [1, 2, 3]))                 # [2, 4, 6]\nlist(map(lambda a, b: (a + b) / 2, [70, 90], [80, 96])) # [75.0, 93.0]\nlist(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))      # [2, 4]\ndict(zip([\"a\", \"b\"], [10, 20]))                       # {\"a\": 10, \"b\": 20}\nreduce(lambda acc, x: acc + x, [10, 20, 30], 0)       # 60（含初始值 0）\ndict(filter(lambda kv: kv[1] >= 80, {\"A\": 75, \"B\": 90}.items()))",
        "example": "from functools import reduce\n\n# 1) map、filter 与 reduce 基础用法\nnums = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda x: x * 2, nums))\nevens = list(filter(lambda x: x % 2 == 0, nums))\nprod = reduce(lambda a, b: a * b, nums)\nsum_with_init = reduce(lambda acc, x: acc + x, nums, 100)\nprint(\"map:\", doubled, \"| filter:\", evens)\nprint(\"reduce 乘积:\", prod, \"| 带初始值 100 求和:\", sum_with_init)\n\n# 2) zip 配对成字典（不等长自动按短序列截断）\nkeys = [1, 3, 5]\nvals = [11, 22, 33, 44]\npaired = dict(zip(keys, vals))\nprint(\"zip 转字典:\", paired)\n\n# 3) 双序列 map + 字典按值 filter 流水线\nnames = [\"Amy\", \"Bob\", \"Cat\"]\nmid = [72, 88, 65]\nfinal = [84, 92, 75]\navgs = list(map(lambda m, f: (m + f) / 2, mid, final))\nscore_map = dict(zip(names, avgs))\nhigh = dict(filter(lambda kv: kv[1] >= 80, score_map.items()))\nprint(\"均分字典:\", score_map, \"| 高分筛选:\", high)",
        "walkthrough": [
          {
            "line": "doubled = list(map(lambda x: x * 2, nums))",
            "note": "对每个元素乘 2，并用 list() 将 map 迭代器转为列表 [2, 4, 6, 8, 10]。"
          },
          {
            "line": "evens = list(filter(lambda x: x % 2 == 0, nums))",
            "note": "保留满足偶数条件的元素，转为列表 [2, 4]。"
          },
          {
            "line": "reduce(lambda acc, x: acc + x, nums, 100)",
            "note": "从初始值 100 开始依次累加列表元素，得到 115；不传初始值时默认以首元素起算。"
          },
          {
            "line": "dict(zip(keys, vals))",
            "note": "将两个列表一一配对生成字典 {1: 11, 3: 22, 5: 33}；多余的 44 会被自动截断。"
          },
          {
            "line": "list(map(lambda m, f: (m + f) / 2, mid, final))",
            "note": "向 map 同时传入两个等长列表，lambda 接收对应位置的一对参数计算均分。"
          },
          {
            "line": "dict(filter(lambda kv: kv[1] >= 80, score_map.items()))",
            "note": "对字典的 (key, value) 项列表按 value 筛选，再用 dict() 还原为字典。"
          }
        ],
        "practice": {
          "prompt": "定义两个列表 l1 = [11, 22, 33] 和 l2 = [1, 3, 5]，用 zip() 创建字典 mapped（l2 作键、l1 作值），再用 filter() 与 lambda 从 l1 中筛出大于 15 的数存入列表 big，最后打印。",
          "starter": "# Write your complete code below (define l1 & l2, create mapped & big, and print)\n",
          "solution": "# Step 1: Define the two lists\nl1 = [11, 22, 33]\nl2 = [1, 3, 5]\n\n# Step 2: Pair l2 (keys) with l1 (values) into dictionary mapped\npairs = zip(l2, l1)\nmapped = dict(pairs)\n\n# Step 3: Filter elements greater than 15 from l1\nfiltered = filter(lambda x: x > 15, l1)\nbig = list(filtered)\n\n# Step 4: Print results\nprint(mapped, big)",
          "testCode": "_exp_m = {1: 11, 3: 22, 5: 33}\n_ok_m = (\"mapped\" in _ns and _ns[\"mapped\"] == _exp_m) or any(v == _exp_m for v in _ns.values())\n_ok_b = (\"big\" in _ns and _ns[\"big\"] == [22, 33]) or any(v == [22, 33] for v in _ns.values())\nassert _ok_m, f\"zip 字典应为 {_exp_m}，当前 mapped={_ns.get('mapped')!r}\"\nassert _ok_b, f\"filter 列表应为 [22, 33]，当前 big={_ns.get('big')!r}\"\nif \"mapped\" not in _ns or \"big\" not in _ns:\n    _notes.append(\"zip 与 filter 结果都正确！考试时建议按要求命名为 mapped 和 big。\")",
          "enPrompt": "Define two lists l1 = [11, 22, 33] and l2 = [1, 3, 5]. Use zip() to build dictionary mapped (keys from l2, values from l1), and use filter() with lambda to keep elements > 15 from l1 as list big. Print mapped and big.",
          "hint": "zip() 和 filter() 返回迭代器，记得分别用 dict() 和 list() 转换。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "A course gradebook records four students: names = [\"Amy\", \"Bob\", \"Cat\", \"Dan\"], midterm scores mid = [70, 88, 60, 92], and final exam scores final = [80, 94, 70, 96]. Compute each student's overall average (midterm + final) / 2 and store the name-to-average mapping in dictionary avg_map. Then create a second dictionary honors containing only students whose average is at least 80. Print avg_map and honors.",
            "prompt": "某课程成绩册记录了 4 位学生：names = [\"Amy\", \"Bob\", \"Cat\", \"Dan\"]、期中成绩 mid = [70, 88, 60, 92]、期末成绩 final = [80, 94, 70, 96]。请计算每位学生的总评均分 (期中 + 期末) / 2，建立“姓名 -> 均分”字典存入 avg_map；再从中筛选出总评均分 >= 80 的学生存入字典 honors，最后打印 avg_map 和 honors。",
            "starter": "# Write your complete code below\n",
            "hint": "可用 map(lambda m, f: (m + f) / 2, mid, final) 计算均分，再用 dict(zip(names, avgs)) 建字典，最后用 dict(filter(lambda kv: kv[1] >= 80, avg_map.items())) 或字典推导式筛选。",
            "solution": "# Step 1: Define student names and scores\nnames = [\"Amy\", \"Bob\", \"Cat\", \"Dan\"]\nmid = [70, 88, 60, 92]\nfinal = [80, 94, 70, 96]\n\n# Step 2: Compute averages and build dictionary avg_map\navgs = list(map(lambda m, f: (m + f) / 2, mid, final))\navg_map = dict(zip(names, avgs))\n\n# Step 3: Filter students with average >= 80 into honors\nhonors = dict(filter(lambda kv: kv[1] >= 80, avg_map.items()))\n\n# Step 4: Print results\nprint(avg_map)\nprint(honors)",
            "testCode": "_exp_a = {\"Amy\": 75.0, \"Bob\": 91.0, \"Cat\": 65.0, \"Dan\": 94.0}\n_exp_h = {\"Bob\": 91.0, \"Dan\": 94.0}\n_ok_a = (\"avg_map\" in _ns and _ns[\"avg_map\"] == _exp_a) or any(v == _exp_a for v in _ns.values())\n_ok_h = (\"honors\" in _ns and _ns[\"honors\"] == _exp_h) or any(v == _exp_h for v in _ns.values())\nassert _ok_a, f\"avg_map 应为 {_exp_a}，当前 avg_map={_ns.get('avg_map')!r}\"\nassert _ok_h, f\"honors 应为 {_exp_h}，当前 honors={_ns.get('honors')!r}\"\nif \"avg_map\" not in _ns or \"honors\" not in _ns:\n    _notes.append(\"平均分映射与高分筛选结果都正确！考试时建议按题干命名为 avg_map 和 honors。\")"
          }
        ]
      },
      {
        "id": "w7-2",
        "title": "sorted(key=lambda) 自定义排序",
        "concept": [
          {
            "h": "sorted() 作用于谁？key= 在干什么？",
            "p": "sorted() 是内置函数（无需 import），作用于列表、元组或 d.items()，返回排好序的新列表（不改原数据）。当元素是元组 (\"A\", 29.9) 或字典时，用 key=lambda x: ... 指定比大小的依据——这里的 x 就代表列表里的每一条元素（如按 x[1] 价格或 x[\"qty\"] 排）。"
          },
          {
            "h": "降序与多级排序",
            "p": "默认升序，加 reverse=True 变降序；若要“先按分数降序、同分再按姓名升序”，把多个依据放进元组：key=lambda x: (-x[1], x[0])。"
          },
          {
            "h": "max() / min() 同样支持 key=",
            "p": "max(列表, key=lambda x: ...) 与 min(...) 可直接按指定字段找出最大/最小的那一整条记录，无需先整表排序。"
          }
        ],
        "syntax": "students = [(\"Dan\", 88), (\"Amy\", 95), (\"Bob\", 88), (\"Cat\", 95)]\nsorted(students, key=lambda x: x[1], reverse=True)    # 按分数降序\nsorted(students, key=lambda x: (-x[1], x[0]))         # 分数降序、同分姓名升序\n\nmax(students, key=lambda x: x[1])                     # 最高分元组\nmin(students, key=lambda x: x[1])                     # 最低分元组\n\norders = [{\"id\": \"O1\", \"qty\": 3, \"unit\": 20}]\nsorted(orders, key=lambda o: o[\"qty\"] * o[\"unit\"], reverse=True)",
        "example": "# 1) 字典按值降序排名\nscores = {\"Amy\": 82, \"Bob\": 95, \"Cat\": 78, \"Dan\": 91}\nranked_dict = sorted(scores.items(), key=lambda kv: kv[1], reverse=True)\nfor name, sc in ranked_dict:\n    print(f\"{name}: {sc}\")\n\n# 2) 多级排序：分数降序，同分按姓名升序\nrecords = [(\"Dan\", 88), (\"Amy\", 95), (\"Bob\", 88), (\"Cat\", 95)]\nmulti_ranked = sorted(records, key=lambda x: (-x[1], x[0]))\nprint(\"多级排序:\", multi_ranked)\n\n# 3) 字典列表排序与 max/min(key=...)\nitems = [\n    {\"name\": \"Pen\", \"qty\": 10, \"unit\": 2.5},\n    {\"name\": \"Book\", \"qty\": 2, \"unit\": 40.0},\n    {\"name\": \"Lamp\", \"qty\": 1, \"unit\": 55.0}\n]\nby_val = sorted(items, key=lambda d: d[\"qty\"] * d[\"unit\"], reverse=True)\nbest_item = max(items, key=lambda d: d[\"qty\"] * d[\"unit\"])\ncheapest = min(items, key=lambda d: d[\"unit\"])\nprint(\"按总额降序:\", [d[\"name\"] for d in by_val])\nprint(\"总额最高:\", best_item[\"name\"], \"| 单价最低:\", cheapest[\"name\"])",
        "walkthrough": [
          {
            "line": "sorted(scores.items(), key=lambda kv: kv[1], reverse=True)",
            "note": "scores.items() 生成 (姓名, 分数) 序列，按第 2 项 kv[1] 降序排列。"
          },
          {
            "line": "sorted(records, key=lambda x: (-x[1], x[0]))",
            "note": "用 -x[1] 实现分数降序，同分时自动比较 x[0] 实现姓名升序（Amy 在 Cat 前，Bob 在 Dan 前）。"
          },
          {
            "line": "sorted(items, key=lambda d: d[\"qty\"] * d[\"unit\"], reverse=True)",
            "note": "key 函数不仅能取字段，还能动态计算总额作为排序依据。"
          },
          {
            "line": "max(items, key=lambda d: d[\"qty\"] * d[\"unit\"])",
            "note": "直接返回总额最大的那条字典记录，min(..., key=...) 同理。"
          }
        ],
        "practice": {
          "prompt": "定义包含元组的列表 products = [(\"A\", 29.9), (\"B\", 14.5), (\"C\", 45.0)]，用 sorted() 配合 key=lambda 按价格升序存入 cheap_first、降序存入 exp_first，最后打印。",
          "starter": "# Write your complete code below (define products, sort into cheap_first & exp_first, and print)\n",
          "solution": "# Step 1: Define product tuples (name, price)\nproducts = [(\"A\", 29.9), (\"B\", 14.5), (\"C\", 45.0)]\n\n# Step 2: Sort by price ascending\ncheap_first = sorted(products, key=lambda x: x[1])\n\n# Step 3: Sort by price descending\nexp_first = sorted(products, key=lambda x: x[1], reverse=True)\n\n# Step 4: Print both lists\nprint(cheap_first)\nprint(exp_first)",
          "testCode": "_exp_c = [(\"B\", 14.5), (\"A\", 29.9), (\"C\", 45.0)]\n_exp_e = [(\"C\", 45.0), (\"A\", 29.9), (\"B\", 14.5)]\n_ok_c = (\"cheap_first\" in _ns and _ns[\"cheap_first\"] == _exp_c) or any(v == _exp_c for v in _ns.values())\n_ok_e = (\"exp_first\" in _ns and _ns[\"exp_first\"] == _exp_e) or any(v == _exp_e for v in _ns.values())\nassert _ok_c, f\"升序结果应为 {_exp_c}，当前 cheap_first={_ns.get('cheap_first')!r}\"\nassert _ok_e, f\"降序结果应为 {_exp_e}，当前 exp_first={_ns.get('exp_first')!r}\"\nif \"cheap_first\" not in _ns or \"exp_first\" not in _ns:\n    _notes.append(\"升序与降序排序均正确！考试时建议按题干命名为 cheap_first 和 exp_first。\")",
          "enPrompt": "Define a list of tuples products = [(\"A\", 29.9), (\"B\", 14.5), (\"C\", 45.0)]. Use sorted() with key=lambda to sort by price ascending into cheap_first, and descending into exp_first. Print cheap_first and exp_first.",
          "hint": "每个元组第 2 项 x[1] 是价格；降序额外传 reverse=True。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "An online store records three pending orders: orders = [{\"id\": \"O1\", \"qty\": 3, \"unit\": 20}, {\"id\": \"O2\", \"qty\": 5, \"unit\": 15}, {\"id\": \"O3\", \"qty\": 2, \"unit\": 50}]. Produce a list by_total ranking all orders from highest to lowest total value (qty * unit), and identify the single highest-value order record as top_order. Print by_total and top_order.",
            "prompt": "某电商平台有三条待处理订单：orders = [{\"id\": \"O1\", \"qty\": 3, \"unit\": 20}, {\"id\": \"O2\", \"qty\": 5, \"unit\": 15}, {\"id\": \"O3\", \"qty\": 2, \"unit\": 50}]。请按订单总额（qty * unit）从高到低生成排序列表存入 by_total，并找出总额最高的那条订单记录存入 top_order，最后打印两者。",
            "starter": "# Write your complete code below\n",
            "hint": "用 sorted(orders, key=lambda o: o[\"qty\"] * o[\"unit\"], reverse=True) 降序排；最高额订单可用 max(orders, key=lambda o: o[\"qty\"] * o[\"unit\"]) 或取 by_total[0]。",
            "solution": "# Step 1: Define list of order dictionaries\norders = [\n    {\"id\": \"O1\", \"qty\": 3, \"unit\": 20},\n    {\"id\": \"O2\", \"qty\": 5, \"unit\": 15},\n    {\"id\": \"O3\", \"qty\": 2, \"unit\": 50}\n]\n\n# Step 2: Sort orders by total amount (qty * unit) descending\nby_total = sorted(orders, key=lambda o: o[\"qty\"] * o[\"unit\"], reverse=True)\n\n# Step 3: Find the order with the highest total amount\ntop_order = max(orders, key=lambda o: o[\"qty\"] * o[\"unit\"])\n\n# Step 4: Print results\nprint(by_total)\nprint(top_order)",
            "testCode": "_exp_b = [{\"id\": \"O3\", \"qty\": 2, \"unit\": 50}, {\"id\": \"O2\", \"qty\": 5, \"unit\": 15}, {\"id\": \"O1\", \"qty\": 3, \"unit\": 20}]\n_exp_t = {\"id\": \"O3\", \"qty\": 2, \"unit\": 50}\n_ok_b = (\"by_total\" in _ns and _ns[\"by_total\"] == _exp_b) or any(v == _exp_b for v in _ns.values())\n_ok_t = (\"top_order\" in _ns and _ns[\"top_order\"] == _exp_t) or any(v == _exp_t for v in _ns.values())\nassert _ok_b, f\"按总额降序 by_total 顺序应为 O3 -> O2 -> O1，当前 by_total={_ns.get('by_total')!r}\"\nassert _ok_t, f\"最高额订单 top_order 应为 {_exp_t}，当前 top_order={_ns.get('top_order')!r}\"\nif \"by_total\" not in _ns or \"top_order\" not in _ns:\n    _notes.append(\"字典列表排序与最高额查找均正确！考试时建议按题干命名为 by_total 和 top_order。\")"
          }
        ]
      }
    ]
  },
  {
    "id": "w8",
    "num": "08",
    "title": "Week 8 · 面向对象 OOP（必考 22%）",
    "lessons": [
      {
        "id": "w8-1",
        "title": "类 class、__init__、self 与 __str__",
        "concept": [
          {
            "h": "类、对象与 self 是什么？",
            "p": "无需 import。类（class）是“图纸”，对象是按图纸造出来的具体个体，把「属性数据 + 方法函数」打包在一起。__init__(self, ...) 在创建对象时自动运行；self 就代表“正在干活的当前对象自己”——定义方法时必须占第 1 个参数位，调用 r.area() 时不用传。"
          },
          {
            "h": "__str__(self) 决定 print(对象) 显示什么",
            "p": "当你写 print(r) 时，Python 会自动调用 r 的 __str__(self)，里面必须用 return 返回字符串（绝不能在里面写 print()，否则报 TypeError）。"
          },
          {
            "h": "改值方法与合法性校验",
            "p": "像 set_score(self, new_score) 这类修改属性的方法，先用 if 检查新值是否在合法范围，合法才改 self.score 并 return True，不合法就原样不动并 return False。"
          }
        ],
        "syntax": "class EditorReview:\n    def __init__(self, editor_name, score, comment):\n        self.editor_name = editor_name\n        self.score = score\n        self.comment = comment\n\n    def get_score(self):\n        return self.score\n\n    def set_score(self, new_score):\n        if 1 <= new_score <= 5:\n            self.score = new_score\n            return True\n        return False\n\n    def __str__(self):\n        return f\"{self.editor_name}: {self.score} - {self.comment}\"",
        "example": "class EditorReview:\n    def __init__(self, editor_name, score, comment):\n        self.editor_name = editor_name\n        self.score = score\n        self.comment = comment\n\n    def get_score(self):\n        return self.score\n\n    def set_score(self, new_score):\n        if 1 <= new_score <= 5:\n            self.score = new_score\n            return True\n        return False\n\n    def is_positive(self):\n        return self.score >= 4\n\n    def __str__(self):\n        return f\"{self.editor_name}: {self.score} - {self.comment}\"\n\nr = EditorReview(\"Editor1\", 5, \"Clear and accurate\")\nprint(r)\nprint(\"好评?\", r.is_positive(), \"| 当前分:\", r.get_score())\nprint(\"改分为 9（非法）:\", r.set_score(9), \"| 改分为 3（合法）:\", r.set_score(3))\nprint(\"更新后:\", r)",
        "walkthrough": [
          {
            "line": "def __init__(self, editor_name, score, comment):",
            "note": "构造函数接收外部传入的 3 个参数并挂在 self 上；调用 EditorReview(...) 时不用传 self。"
          },
          {
            "line": "def set_score(self, new_score): if 1 <= new_score <= 5:",
            "note": "Setter 在修改前校验范围，非法值 9 会被拒绝并返回 False，原分数不受影响。"
          },
          {
            "line": "def is_positive(self): return self.score >= 4",
            "note": "实例方法读取 self.score，直接返回布尔值 True 或 False。"
          },
          {
            "line": "def __str__(self): return f\"{self.editor_name}: {self.score} - {self.comment}\"",
            "note": "print(r) 自动调用 __str__；务必使用 return 返回字符串，不要写 print()。"
          }
        ],
        "practice": {
          "prompt": "定义类 Rectangle：__init__(self, width, height) 保存宽高，area(self) 返回面积，__str__(self) 返回 \"Rect(宽x高)\"（如 Rect(4x5)）。创建 Rectangle(4, 5) 并打印对象及面积。",
          "starter": "# Write your complete code below (define class Rectangle, create an object, and print)\n",
          "solution": "# Step 1: Define class Rectangle\nclass Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def __str__(self):\n        return f\"Rect({self.width}x{self.height})\"\n\n# Step 2: Create an object and print its string form and area\nr = Rectangle(4, 5)\nprint(r)\nprint(\"Area:\", r.area())",
          "testCode": "R = _ns.get(\"Rectangle\")\nassert isinstance(R, type), \"未找到类 Rectangle，请检查 class Rectangle: 拼写\"\nt = R(3, 7)\nassert t.area() == 21, f\"Rectangle(3, 7).area() 应返回 21，实际返回 {t.area()!r}\"\nassert _match_str([str(t)], \"Rect(3x7)\", \"__str__ 返回值\"), f\"__str__() 应返回 'Rect(3x7)'，实际返回 {str(t)!r}\"",
          "enPrompt": "Define a class Rectangle with __init__(self, width, height) storing width and height, a method area(self) returning width * height, and __str__(self) returning \"Rect(widthxheight)\" (e.g., \"Rect(4x5)\"). Create Rectangle(4, 5) and print the object and its area.",
          "hint": "__str__ 必须 return 字符串，不能直接写 print()。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "A news platform needs to store each editor's review of a draft article. Design class EditorReview with attributes editor_name, score (1–5), and comment, initialized via __init__(self, editor_name, score, comment). Provide set_score(self, new_score) to update score only when new_score is between 1 and 5 inclusive (returning True if updated, False otherwise), and is_positive(self) returning True when score is at least 4 (else False). Printing an EditorReview object must display \"editor_name: score - comment\". Create an instance, test updating its score, and print it.",
            "prompt": "某新闻平台需要记录编辑对稿件的审稿意见。请设计 EditorReview 类，包含属性 editor_name、score（1~5 分）和 comment，并提供：① set_score(self, new_score)：仅当新分数在 1~5 之间时更新分数并返回 True，否则保持原分并返回 False；② is_positive(self)：分数 >= 4 时返回 True，否则返回 False；③ 直接打印该对象时显示格式为 \"editor_name: score - comment\"。创建一个对象测试改分并打印。",
            "starter": "# Write your complete code below\n",
            "hint": "控制对象打印格式需定义 __str__(self) 并 return f\"{self.editor_name}: {self.score} - {self.comment}\"；set_score 内判断 1 <= new_score <= 5。",
            "solution": "# Step 1: Define class EditorReview\nclass EditorReview:\n    def __init__(self, editor_name, score, comment):\n        self.editor_name = editor_name\n        self.score = score\n        self.comment = comment\n\n    def set_score(self, new_score):\n        if 1 <= new_score <= 5:\n            self.score = new_score\n            return True\n        return False\n\n    def is_positive(self):\n        return self.score >= 4\n\n    def __str__(self):\n        return f\"{self.editor_name}: {self.score} - {self.comment}\"\n\n# Step 2: Create an instance, test methods, and print\nrev = EditorReview(\"Editor1\", 5, \"Well written\")\nprint(rev)\nprint(\"Positive:\", rev.is_positive())\nrev.set_score(4)\nprint(rev)",
            "testCode": "ER = _ns.get(\"EditorReview\")\nassert isinstance(ER, type), \"未找到类 EditorReview，请检查类名拼写\"\nr = ER(\"Ed1\", 3, \"Needs work\")\nassert r.is_positive() is False, \"score=3 时 is_positive() 应返回 False\"\nassert r.set_score(6) is False and r.score == 3, \"set_score(6) 超出 1~5 应返回 False 且保持原分\"\nassert r.set_score(5) is True and r.score == 5, \"set_score(5) 合法应更新 score 并返回 True\"\nassert r.is_positive() is True, \"score=5 时 is_positive() 应返回 True\"\nassert _match_str([str(r)], \"Ed1: 5 - Needs work\", \"__str__ 返回值\"), f\"__str__ 应返回 'Ed1: 5 - Needs work'，实际返回 {str(r)!r}\""
          }
        ]
      },
      {
        "id": "w8-2",
        "title": "类变量、对象列表与双类协作",
        "concept": [
          {
            "h": "全员共享的类变量 vs 个人专属的 self.属性",
            "p": "写在 class 里面、def 外面的是类变量，所有对象共用同一份（如总计数）；修改它必须写 类名.变量 += 1（如果误写 self.变量 += 1，只会在自己对象里另建一份私有的，改不到大家共用的）。"
          },
          {
            "h": "对象列表的构成与遍历",
            "p": "列表里可以装多个对象（如 [Book(...), Book(...)]）→ for b in books 每次吐出 1 个完整对象，直接用 b.属性 或 b.方法() 操作它。"
          },
          {
            "h": "双类协作与空列表防除零（Q1 核心）",
            "p": "外层容器类（如 ReadingList）用 self.books = [] 存内层条目对象（Book）。算均分前先判断 if not self.books: return (False, 0.0) 防止除以 0；方法可以直接 return (bool, float) 元组给外部解包。"
          }
        ],
        "syntax": "class Article:\n    total_articles = 0              # 类变量（全局共享）\n\n    def __init__(self, title):\n        self.title = title          # 实例变量（对象独有）\n        self.reviews = []           # 存放 Review 对象列表\n        Article.total_articles += 1 # 必须通过类名自增！\n\n    def add_review(self, rev):\n        self.reviews.append(rev)\n\n    def evaluate(self):\n        if not self.reviews:\n            return False, 0.0       # 空列表保护\n        avg = sum(r.score for r in self.reviews) / len(self.reviews)\n        return (avg >= 3), avg      # 返回 (bool, float) 元组",
        "example": "class Review:\n    def __init__(self, editor, score):\n        self.editor = editor\n        self.score = score\n\n    def __str__(self):\n        return f\"{self.editor}: {self.score}\"\n\nclass Article:\n    publisher = \"CityU Daily\"       # 类变量\n    total_articles = 0              # 类变量计数器\n\n    def __init__(self, title):\n        self.title = title\n        self.reviews = []           # 存放 Review 对象\n        Article.total_articles += 1\n\n    def add_review(self, rev):\n        self.reviews.append(rev)\n\n    def high_editors(self, min_score):\n        return [r.editor for r in self.reviews if r.score >= min_score]\n\n    def evaluate(self):\n        if not self.reviews:\n            return False, 0.0\n        avg = sum(r.score for r in self.reviews) / len(self.reviews)\n        return (avg >= 3), avg\n\na1 = Article(\"AI News\")\na2 = Article(\"Campus Tech\")\na1.add_review(Review(\"Ed1\", 5))\na1.add_review(Review(\"Ed2\", 4))\na1.add_review(Review(\"Ed3\", 2))\nready, avg = a1.evaluate()\nprint(Article.publisher, \"| 总文章数:\", Article.total_articles)\nprint(f\"{a1.title} -> 均分: {avg:.2f}, 可发布: {ready}, 高分编辑: {a1.high_editors(4)}\")\nfor rev in a1.reviews:\n    print(\" -\", rev)",
        "walkthrough": [
          {
            "line": "Article.total_articles += 1",
            "note": "通过类名递增类变量；创建 a1、a2 后 Article.total_articles 变为 2。"
          },
          {
            "line": "self.reviews.append(rev)",
            "note": "把 Review 对象存入 Article 的实例列表，实现双类协作。"
          },
          {
            "line": "[r.editor for r in self.reviews if r.score >= min_score]",
            "note": "遍历对象列表按属性筛选并提取编辑姓名。"
          },
          {
            "line": "if not self.reviews: return False, 0.0",
            "note": "空列表保护，避免没有审核记录时除以 0 报错。"
          },
          {
            "line": "ready, avg = a1.evaluate()",
            "note": "解包方法返回的 (bool, float) 元组，便于后续分别格式化输出。"
          }
        ],
        "practice": {
          "prompt": "编写 Classroom 类：__init__ 初始化 self.scores = []，add(self, s) 追加分数，passed_count(self) 返回 >= 60 的人数。依次添加 [45, 78, 92, 58, 60] 并打印及格人数。",
          "starter": "# Write your complete code below (define class Classroom, add scores, and print passed count)\n",
          "solution": "# Step 1: Define class Classroom\nclass Classroom:\n    def __init__(self):\n        self.scores = []\n\n    def add(self, s):\n        self.scores.append(s)\n\n    def passed_count(self):\n        count = 0\n        for score in self.scores:\n            if score >= 60:\n                count = count + 1\n        return count\n\n# Step 2: Create object, add scores, and print result\nc = Classroom()\nfor x in [45, 78, 92, 58, 60]:\n    c.add(x)\n\npassed = c.passed_count()\nprint(\"Passed count:\", passed)",
          "testCode": "C = _ns.get(\"Classroom\")\nassert isinstance(C, type), \"未找到类 Classroom，请检查 class Classroom: 拼写\"\nobj = C()\nfor x in [59, 60, 88, 30, 100]: obj.add(x)\nassert obj.passed_count() == 3, f\"传入 [59, 60, 88, 30, 100] 时 passed_count() 应返回 3，实际返回 {obj.passed_count()!r}\"",
          "enPrompt": "Define a class Classroom where __init__(self) initializes an empty list self.scores = [], add(self, s) appends a score to self.scores, and passed_count(self) returns how many scores are >= 60. Add [45, 78, 92, 58, 60] and print the passed count.",
          "hint": "passed_count 中可用计数器 count = 0 配合 for 循环统计 >= 60 的个数。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "A book club is building a prototype to manage curated reading lists. (1) Define class Book with attributes title and rating; printing a Book must display \"title (rating)\". (2) Define class ReadingList with attributes owner and books (initially empty), method add_book(self, book) to append a Book, and method evaluate(self) returning a (bool, float) tuple: if empty, return (False, 0.0); otherwise compute the average rating and return (True, avg) when avg >= 4.0 or (False, avg) when avg < 4.0. Create a ReadingList with 3 books, display the evaluation result, and print each book.",
            "prompt": "某读书会需要搭建书单评估原型：① 定义 Book 类，保存属性 title 和 rating，直接打印对象时显示为 \"书名 (评分)\"；② 定义 ReadingList 类，保存属性 owner 与初始为空的书目列表 books，提供 add_book(self, book) 添加书籍，并提供 evaluate(self) 返回 (bool, float) 元组：书单为空返回 (False, 0.0)，否则计算平均分，均分 >= 4.0 返回 (True, avg)，低于 4.0 返回 (False, avg)。创建一个含 3 本书的书单，输出评估结果并打印每本书。",
            "starter": "# Write your complete code below\n",
            "hint": "Book 中通过 __str__(self) 返回 f\"{self.title} ({self.rating})\"；ReadingList.evaluate() 先判断 if not self.books: return False, 0.0，再遍历 self.books 求均分；调用后可用 ok, avg = rl.evaluate() 解包。",
            "solution": "# Step 1: Define class Book\nclass Book:\n    def __init__(self, title, rating):\n        self.title = title\n        self.rating = rating\n\n    def __str__(self):\n        return f\"{self.title} ({self.rating})\"\n\n# Step 2: Define class ReadingList\nclass ReadingList:\n    def __init__(self, owner):\n        self.owner = owner\n        self.books = []\n\n    def add_book(self, book):\n        self.books.append(book)\n\n    def evaluate(self):\n        if not self.books:\n            return False, 0.0\n        avg = sum(b.rating for b in self.books) / len(self.books)\n        return (avg >= 4.0), avg\n\n# Step 3: Build objects and print evaluation\nrl = ReadingList(\"Ada\")\nrl.add_book(Book(\"Python Basics\", 5))\nrl.add_book(Book(\"Data Science\", 4))\nrl.add_book(Book(\"ML Intro\", 4))\n\nrecommended, avg_rating = rl.evaluate()\nprint(f\"Owner: {rl.owner} | Avg: {avg_rating:.2f} | Recommended: {recommended}\")\nfor book in rl.books:\n    print(book)",
            "testCode": "B, RL = _ns.get(\"Book\"), _ns.get(\"ReadingList\")\nassert isinstance(B, type), \"未找到类 Book\"\nassert isinstance(RL, type), \"未找到类 ReadingList\"\nb1 = B(\"Algo\", 4.5)\nassert _match_str([str(b1)], \"Algo (4.5)\", \"Book.__str__\"), f\"Book.__str__ 应返回 'Algo (4.5)'，实际为 {str(b1)!r}\"\nempty_rl = RL(\"Empty\")\nassert empty_rl.evaluate() == (False, 0.0), f\"空书单 evaluate() 应返回 (False, 0.0)，实际返回 {empty_rl.evaluate()!r}\"\nrl_t = RL(\"Bob\")\nrl_t.add_book(B(\"B1\", 5))\nrl_t.add_book(B(\"B2\", 3))\nok, avg = rl_t.evaluate()\nassert ok is True and abs(avg - 4.0) < 1e-6, f\"均分 4.0 时应返回 (True, 4.0)，实际为 {(ok, avg)!r}\"\nrl_low = RL(\"Cat\")\nrl_low.add_book(B(\"B3\", 3))\nok2, avg2 = rl_low.evaluate()\nassert ok2 is False and abs(avg2 - 3.0) < 1e-6, f\"均分 3.0 时应返回 (False, 3.0)，实际为 {(ok2, avg2)!r}\""
          }
        ]
      },
      {
        "id": "w8-3",
        "title": "继承、重写 super() 与 isinstance",
        "concept": [
          {
            "h": "继承怎么写、起什么作用？",
            "p": "写 class 子类(父类): 后，子类不用重抄代码，自动拥有父类的全部属性与方法；还支持多层继承（如 VIPAccount 继承 SavingsAccount 继承 Account）。"
          },
          {
            "h": "super() 到底是什么意思？",
            "p": "当子类想在父类基础上“加一点新逻辑”时，super() 就是把父类请出来先干它的活：如 super().__init__(name) 先让父类存好 name，或 super().annual_interest() + 50 在父类年息上加 50（千万别写 self.同名方法()，会自己调自己无限循环）。"
          },
          {
            "h": "用 isinstance() 判断对象归属",
            "p": "把父类和子类对象放进同一个列表，循环调用同名方法会自动各执行各的版本。isinstance(对象, 父类) 用来检查“这个对象是不是某类或其子类造出来的”（子类对象对父类也返回 True）。"
          }
        ],
        "syntax": "class Vehicle:\n    def __init__(self, name, capacity):\n        self.name = name\n        self.capacity = capacity\n    def fare(self):\n        return self.capacity * 100\n\nclass Bus(Vehicle):\n    def __init__(self, name, capacity, route):\n        super().__init__(name, capacity)  # 复用父类构造\n        self.route = route\n    def fare(self):\n        return super().fare() * 1.10      # 复用父类方法再加工\n\nisinstance(bus, Vehicle)   # True\nissubclass(Bus, Vehicle)   # True",
        "example": "class Vehicle:\n    def __init__(self, name, capacity):\n        self.name = name\n        self.capacity = capacity\n\n    def fare(self):\n        return self.capacity * 100\n\nclass Bus(Vehicle):\n    def __init__(self, name, capacity, route):\n        super().__init__(name, capacity)\n        self.route = route\n\n    def fare(self):\n        return super().fare() * 1.10\n\nclass Shuttle(Bus):\n    def fare(self):\n        return super().fare() + 200\n\nfleet = [Vehicle(\"Van\", 10), Bus(\"School Bus\", 50, \"R1\"), Shuttle(\"Airport Express\", 30, \"A1\")]\nfor v in fleet:\n    print(f\"{v.name}: fare={v.fare():.1f} | is Bus? {isinstance(v, Bus)} | is Vehicle? {isinstance(v, Vehicle)}\")\nprint(\"issubclass(Shuttle, Vehicle):\", issubclass(Shuttle, Vehicle))",
        "walkthrough": [
          {
            "line": "class Bus(Vehicle): ... super().__init__(name, capacity)",
            "note": "Bus 继承 Vehicle，先通过 super().__init__ 初始化 name 与 capacity，再添加专属属性 route。"
          },
          {
            "line": "return super().fare() * 1.10",
            "note": "先调用父类 Vehicle.fare() 得到 5000，再加收 10% 维护费得 5500.0。"
          },
          {
            "line": "class Shuttle(Bus):",
            "note": "多层继承示例：Shuttle 的 super().fare() 会先调用 Bus.fare()，再加 200。"
          },
          {
            "line": "isinstance(v, Bus) / isinstance(v, Vehicle)",
            "note": "Shuttle 既是 Bus 的实例，也是 Vehicle 的实例，二者都返回 True。"
          }
        ],
        "practice": {
          "prompt": "定义父类 Person(name) 保存 self.name；再定义子类 Employee(Person)，在 __init__(self, name, salary) 中调用 super().__init__(name) 并保存 self.salary，编写 annual_salary(self) 返回 salary * 12。创建 Employee(\"Ada\", 30000) 并打印姓名与年薪。",
          "starter": "# Write your complete code below (define Person & Employee, create an object, and print)\n",
          "solution": "# Step 1: Define parent class Person\nclass Person:\n    def __init__(self, name):\n        self.name = name\n\n# Step 2: Define subclass Employee inheriting from Person\nclass Employee(Person):\n    def __init__(self, name, salary):\n        super().__init__(name)\n        self.salary = salary\n\n    def annual_salary(self):\n        return self.salary * 12\n\n# Step 3: Create an Employee object and print details\ne = Employee(\"Ada\", 30000)\nprint(e.name, e.annual_salary())",
          "testCode": "P, E = _ns.get(\"Person\"), _ns.get(\"Employee\")\nassert isinstance(P, type), \"未找到父类 Person，请先定义 class Person:\"\nassert isinstance(E, type), \"未找到子类 Employee，请定义 class Employee(Person):\"\nassert issubclass(E, P), \"Employee 必须继承父类 Person\"\nemp = E(\"Bob\", 25000)\nassert emp.name == \"Bob\", f\"emp.name 应为 'Bob'（检查 super().__init__(name)），实际为 {getattr(emp, 'name', None)!r}\"\nassert emp.annual_salary() == 300000, f\"salary=25000 时 annual_salary() 应返回 300000，实际返回 {emp.annual_salary()!r}\"",
          "enPrompt": "Define parent class Person with __init__(self, name) storing self.name. Then define subclass Employee(Person) whose __init__(self, name, salary) calls super().__init__(name) and stores self.salary, plus a method annual_salary(self) returning salary * 12. Create Employee(\"Ada\", 30000) and print name and annual salary.",
          "hint": "子类括号里写父类名 class Employee(Person):，构造函数里调用 super().__init__(name)。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "A retail bank offers three tiered account types, each initialized with (owner, balance) and supporting an annual_interest(self) method: (1) Account pays 1% annual interest on balance; (2) SavingsAccount inherits from Account and pays 3% annual interest; (3) VIPAccount inherits from SavingsAccount and pays the savings account interest plus a flat 50 bonus. Place Account(\"A\", 10000), SavingsAccount(\"B\", 10000), and VIPAccount(\"C\", 10000) into list accounts, compute the total annual interest across all accounts into total_interest, and count how many accounts belong to the savings account tier (including VIP accounts) into savings_count. Print both.",
            "prompt": "某银行推出三级账户产品，均通过 (owner, balance) 初始化并提供 annual_interest(self) 计算年息：① 基础账户 Account 年利率 1%；② 储蓄账户 SavingsAccount 继承自 Account，年利率 3%；③ 贵宾账户 VIPAccount 继承自 SavingsAccount，在储蓄账户年息基础上额外发放 50 元固定奖金。创建三个余额均为 10000 的账户放入列表 accounts，计算总年息存入 total_interest，并统计其中属于储蓄账户体系（含 VIP）的账户总数存入 savings_count，最后打印两者。",
            "starter": "# Write your complete code below\n",
            "hint": "VIPAccount.annual_interest() 可用 super().annual_interest() + 50 复用父类逻辑；统计储蓄体系账户数用 isinstance(a, SavingsAccount)（VIPAccount 继承自 SavingsAccount 也会返回 True）。",
            "solution": "# Step 1: Define three-level class hierarchy\nclass Account:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def annual_interest(self):\n        return self.balance * 0.01\n\nclass SavingsAccount(Account):\n    def annual_interest(self):\n        return self.balance * 0.03\n\nclass VIPAccount(SavingsAccount):\n    def annual_interest(self):\n        return super().annual_interest() + 50\n\n# Step 2: Create list of mixed account objects\naccounts = [\n    Account(\"A\", 10000),\n    SavingsAccount(\"B\", 10000),\n    VIPAccount(\"C\", 10000)\n]\n\n# Step 3: Compute total interest and count SavingsAccount instances\ntotal_interest = sum(a.annual_interest() for a in accounts)\nsavings_count = sum(1 for a in accounts if isinstance(a, SavingsAccount))\n\n# Step 4: Print results\nprint(\"Total interest:\", total_interest)\nprint(\"Savings count:\", savings_count)",
            "testCode": "A, SA, VA = _ns.get(\"Account\"), _ns.get(\"SavingsAccount\"), _ns.get(\"VIPAccount\")\nassert all(isinstance(c, type) for c in (A, SA, VA)), \"请完整定义 Account、SavingsAccount 和 VIPAccount 三个类\"\nassert issubclass(SA, A) and issubclass(VA, SA), \"继承链应为 VIPAccount -> SavingsAccount -> Account\"\nassert abs(A(\"x\", 1000).annual_interest() - 10.0) < 1e-6, \"Account 利率应为 1%\"\nassert abs(SA(\"x\", 1000).annual_interest() - 30.0) < 1e-6, \"SavingsAccount 利率应为 3%\"\nassert abs(VA(\"x\", 1000).annual_interest() - 80.0) < 1e-6, \"VIPAccount 利息应为 SavingsAccount 利息 + 50\"\n_ok_ti = (\"total_interest\" in _ns and abs(float(_ns[\"total_interest\"]) - 750.0) < 1e-6) or any(isinstance(v, (int, float)) and abs(float(v) - 750.0) < 1e-6 for v in _ns.values())\n_ok_sc = (\"savings_count\" in _ns and _ns[\"savings_count\"] == 2) or any(v == 2 and k != \"__builtins__\" for k, v in _ns.items())\nassert _ok_ti, f\"total_interest 应为 750.0 (100 + 300 + 350)，实际为 {_ns.get('total_interest')!r}\"\nassert _ok_sc, f\"savings_count 应为 2（SavingsAccount 与 VIPAccount 均匹配），实际为 {_ns.get('savings_count')!r}\"\nif \"total_interest\" not in _ns or \"savings_count\" not in _ns:\n    _notes.append(\"继承计算与类型统计结果正确！考试时建议按题干命名为 total_interest 和 savings_count。\")"
          }
        ]
      }
    ]
  },
  {
    "id": "w9",
    "num": "09",
    "title": "Week 9 · NumPy 矩阵分析（必考 38%）",
    "lessons": [
      {
        "id": "w9-1",
        "title": "数组创建、shape、reshape 与 2D 切片",
        "concept": [
          {
            "h": "先 import！NumPy 数组由什么构成？",
            "p": "使用前必须写 import numpy as np。2D 数组是由「行 × 列」同类型数字排成的矩阵 → for row in arr 默认每次吐出一整行（1D 数组）；和列表不同，数组可以直接整张表一起加减乘除。"
          },
          {
            "h": "怎么造数组 & 看形状？",
            "p": "np.array(列表) 把列表转数组；np.arange(1, 13) 生成 1..12（不含尾）；np.linspace(0, 1, 5) 等距生成 5 个点（含尾）；np.zeros((2,3)) 造全 0 阵。arr.shape 看 (行数, 列数)，.reshape(3, 4) 改排成 3 行 4 列（填 -1 自动推算），arr.T 行列转置。"
          },
          {
            "h": "二维切片 arr[行, 列]",
            "p": "逗号前选行、逗号后选列，单独一个冒号 : 代表“全选”（如 A[:, :6] 取全部行的前 6 列）；想挑不连续的第 0 行和第 3 行，把行号放列表里：A[[0, 3], :]。"
          }
        ],
        "syntax": "import numpy as np\nnp.zeros((2, 3)); np.ones((2, 3))\nnp.arange(1, 13)              # 1..12（不含 13）\nnp.linspace(0, 10, 5)         # [0., 2.5, 5., 7.5, 10.]（含端点）\n\nA = np.arange(1, 13).reshape(-1, 4)  # 自动算成 (3, 4)\nA.shape, A.ndim, A.dtype      # (3, 4), 2, int64\nA[:, :2]                      # 切片：所有行的前 2 列\nA[[0, 2], :]                  # 花式索引：挑第 0 行和第 2 行\nA.T                           # 转置成 (4, 3)",
        "example": "import numpy as np\n\n# 1) 创建数组与查看属性\npts = np.linspace(0, 10, 5)\nz = np.zeros((2, 3))\nA = np.arange(1, 13).reshape(-1, 4)\nprint(\"linspace(0, 10, 5):\", pts)\nprint(\"zeros 形状:\", z.shape, \"| dtype:\", z.dtype)\nprint(\"矩阵 A (3x4):\\n\", A)\nprint(\"shape:\", A.shape, \"| ndim:\", A.ndim, \"| dtype:\", A.dtype)\n\n# 2) 二维切片、花式索引与转置\nprint(\"前两列 A[:, :2]:\\n\", A[:, :2])\nprint(\"花式索引第 0 和第 2 行:\\n\", A[[0, 2], :])\nprint(\"花式索引第 1 和第 3 列:\\n\", A[:, [1, 3]])\nprint(\"转置后形状 A.T.shape:\", A.T.shape)",
        "walkthrough": [
          {
            "line": "np.linspace(0, 10, 5)",
            "note": "在 0 到 10 之间均匀取 5 个点（包含 0 和 10），结果为浮点数组。"
          },
          {
            "line": "np.arange(1, 13).reshape(-1, 4)",
            "note": "生成 1~12 共 12 个整数，reshape(-1, 4) 自动算出 3 行 4 列。"
          },
          {
            "line": "A.shape, A.ndim, A.dtype",
            "note": "分别查看矩阵形状 (3, 4)、维度数 2 以及元素数据类型。"
          },
          {
            "line": "A[:, :2]",
            "note": "冒号全选行，:2 选列索引 0 和 1（不含 2）。"
          },
          {
            "line": "A[[0, 2], :] 与 A[:, [1, 3]]",
            "note": "花式索引传入索引列表，灵活挑选不相邻的指定行或指定列。"
          }
        ],
        "practice": {
          "prompt": "导入 NumPy（别名 np），创建包含 1~12 的 3 行 4 列矩阵 A，切出最后两列存入 right_half，求转置存入 AT，最后打印。",
          "starter": "# Write your complete code below (import numpy, build A, slice right_half & AT, and print)\n",
          "solution": "# Step 1: Import NumPy\nimport numpy as np\n\n# Step 2: Create 1D array 1..12 and reshape into 3x4 matrix A\narr = np.arange(1, 13)\nA = arr.reshape(3, 4)\n\n# Step 3: Slice the last two columns and compute transpose\nright_half = A[:, 2:]\nAT = A.T\n\n# Step 4: Print results\nprint(right_half)\nprint(AT)",
          "testCode": "import numpy as np\nassert \"right_half\" in _ns, \"未找到变量 right_half，请检查变量名拼写\"\nrh = _ns[\"right_half\"]\nassert hasattr(rh, \"shape\") and rh.shape == (3, 2), f\"right_half 形状应为 (3, 2)，实际为 {getattr(rh, 'shape', type(rh).__name__)}\"\nassert int(rh[0, 0]) == 3 and int(rh[2, 1]) == 12, f\"right_half 内容有误（应切最后两列 A[:, 2:]），实际为:\\n{rh}\"\nassert \"AT\" in _ns, \"未找到变量 AT（转置矩阵），请检查变量名拼写\"\nassert hasattr(_ns[\"AT\"], \"shape\") and _ns[\"AT\"].shape == (4, 3), f\"AT 形状应为 (4, 3)，实际为 {getattr(_ns['AT'], 'shape', None)}\"",
          "enPrompt": "Import NumPy as np. Create a 3x4 matrix A containing integers 1 to 12. Slice the last two columns into right_half (shape (3, 2)), compute the transpose into AT (shape (4, 3)), and print right_half and AT.",
          "hint": "先用 np.arange(1, 13) 再 .reshape(3, 4)；最后两列切片为 A[:, 2:]，转置为 A.T。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "A retail chain tracks monthly unit sales for 4 stores across all 12 months (Jan–Dec) in a 4x12 NumPy matrix sales filled row-by-row with integers 1 through 48. Extract: (1) first-half sales (Jan–Jun) into h1; (2) summer sales (Jun, Jul, Aug) into summer; (3) all 12 months of store #0 and store #3 (0-based row indices 0 and 3) into selected_stores. Print their shapes and summer.",
            "prompt": "某连锁品牌用 4×12 的 NumPy 二维矩阵 sales 记录 4 家门店全年 12 个月（1–12 月）的销量，矩阵按行依次填入整数 1 到 48。请提取：① 上半年（1–6 月）销量存入 h1；② 夏季（6、7、8 月）销量存入 summer；③ 第 0 家与第 3 家门店（0-based 行号 0 和 3）的全年销量存入 selected_stores，打印三个数组的形状及 summer。",
            "starter": "# Write your complete code below\n",
            "hint": "矩阵可用 np.arange(1, 49).reshape(4, 12) 构建；上半年为 sales[:, :6]；6/7/8 月对应 0-based 列切片 sales[:, 5:8]；挑选非连续行用花式索引 sales[[0, 3], :]。",
            "solution": "# Step 1: Import NumPy and create 4x12 monthly sales matrix\nimport numpy as np\nsales = np.arange(1, 49).reshape(4, 12)\n\n# Step 2: Slice first half (Jan-Jun) and summer (Jun-Aug)\nh1 = sales[:, :6]\nsummer = sales[:, 5:8]\n\n# Step 3: Select stores 0 and 3 via fancy indexing\nselected_stores = sales[[0, 3], :]\n\n# Step 4: Print shapes and summer slice\nprint(\"h1:\", h1.shape, \"| summer:\", summer.shape, \"| selected:\", selected_stores.shape)\nprint(summer)",
            "testCode": "import numpy as np\n_s = np.arange(1, 49).reshape(4, 12)\nassert \"h1\" in _ns and np.array_equal(_ns[\"h1\"], _s[:, :6]), \"h1 应为前 6 列 sales[:, :6]\"\nassert \"summer\" in _ns and np.array_equal(_ns[\"summer\"], _s[:, 5:8]), \"summer 应为第 6/7/8 月对应列 sales[:, 5:8]\"\nassert \"selected_stores\" in _ns and np.array_equal(_ns[\"selected_stores\"], _s[[0, 3], :]), \"selected_stores 应为第 0 和第 3 行 sales[[0, 3], :]\""
          }
        ]
      },
      {
        "id": "w9-2",
        "title": "axis=0 vs axis=1、布尔筛选与 np.where",
        "demo": "axis",
        "concept": [
          {
            "h": "axis=0 与 axis=1 作用于哪个方向？",
            "p": "同样需先 import numpy as np。对 2D 矩阵调用 .mean() / .sum() 时：axis=0 竖着压扁所有行，算出【每一列】的统计值；axis=1 横着压扁所有列，算出【每一行】的统计值。"
          },
          {
            "h": "按条件筛选与计数（True=1, False=0）",
            "p": "写 A > 5 会生成一张同尺寸的 True/False 表；放进 A[A > 5] 就把 True 位置的数全部抠出来。多条件不能写 and/or，必须用 &（且）、|（或）、~（非）并给每个条件加括号 ()。因为 True 当 1 算，(B == 100).sum(axis=1) 就是在数每行有几个 100。"
          },
          {
            "h": "np.where 与 np.all/np.any（Q2/Q3 核心）",
            "p": "np.where(条件, 满足填的值, 不满足填的值) 逐格批量替换（如 A >= 每列均值 会自动让每列各自对比本列均值）；np.all(条件, axis=1) 判断某一行是否“全部格子都满足”。"
          }
        ],
        "syntax": "import numpy as np\ncol_means = A.mean(axis=0)             # 每列均值（竖着算）\nrow_sums  = A.sum(axis=1)              # 每行总和\nmid_vals  = A[(A > 15) & (A < 45)]     # 多条件布尔筛选\nnot_zero  = A[~(A == 0)]               # 取反筛选\nB = np.where(A >= col_means, 100, 0)   # 广播条件替换\nnp.all(A < 50, axis=1)                 # 每行是否全部 < 50\nnp.any(A > 100, axis=1)                # 每行是否至少有一个 > 100",
        "example": "import numpy as np\n\nA = np.array([\n    [4, 3, 5, 2],\n    [3, 4, 3, 2],\n    [5, 4, 4, 5]\n])\n# 1) axis=0（按列）与 axis=1（按行）\ncol_m = A.mean(axis=0)\nrow_s = A.sum(axis=1)\nprint(\"每列均值:\", np.round(col_m, 2), \"| 每行总和:\", row_s)\n\n# 2) 布尔掩码与 & / ~ 组合\nbetween = A[(A >= 3) & (A <= 4)]\nnot_two = A[~(A == 2)]\nprint(\"3~4 之间的元素:\", between, \"| 非 2 元素个数:\", len(not_two))\n\n# 3) np.where 广播替换 + np.all / np.any 按行判断\nB = np.where(A >= col_m, 100, 0)\nprint(\"广播替换 100/0:\\n\", B)\nprint(\"每行得 100 的次数:\", (B == 100).sum(axis=1))\nprint(\"每行是否全部 >= 3:\", np.all(A >= 3, axis=1))\nprint(\"每行是否存在 5 分:\", np.any(A == 5, axis=1))",
        "walkthrough": [
          {
            "line": "A.mean(axis=0) 与 A.sum(axis=1)",
            "note": "axis=0 纵向按列求均值（4 列得 4 个值）；axis=1 横向按行求和（3 行得 3 个值）。"
          },
          {
            "line": "A[(A >= 3) & (A <= 4)]",
            "note": "每个条件加圆括号并用 & 连接，抽出所有 3 到 4 之间的元素组成一维数组。"
          },
          {
            "line": "np.where(A >= col_m, 100, 0)",
            "note": "将每个元素与其所在列的均值比较，≥列均值变为 100，否则变为 0。"
          },
          {
            "line": "(B == 100).sum(axis=1)",
            "note": "True 按 1、False 按 0 按行求和，统计每一行中 100 出现的次数。"
          },
          {
            "line": "np.all(A >= 3, axis=1) 与 np.any(A == 5, axis=1)",
            "note": "沿每行汇总布尔结果：第 2 行全部 >= 3 为 True；第 0、2 行包含 5 为 True。"
          }
        ],
        "practice": {
          "prompt": "导入 NumPy 并创建矩阵 A = np.array([[1, 6, 3], [4, 2, 9]])，计算每列平均值存入 col_means，再用 np.where() 将奇数替换为 -1、偶数保持原值存入新数组 clean，最后打印。",
          "starter": "# Write your complete code below (import numpy, define A, compute col_means & clean, and print)\n",
          "solution": "# Step 1: Import NumPy and create matrix A\nimport numpy as np\nA = np.array([[1, 6, 3], [4, 2, 9]])\n\n# Step 2: Compute column means (axis=0)\ncol_means = A.mean(axis=0)\n\n# Step 3: Replace odd numbers with -1, keep even numbers unchanged\nclean = np.where(A % 2 == 1, -1, A)\n\n# Step 4: Print results\nprint(col_means)\nprint(clean)",
          "testCode": "import numpy as np\nassert \"col_means\" in _ns, \"未找到变量 col_means，请检查变量名拼写\"\nassert np.allclose(_ns[\"col_means\"], [2.5, 4.0, 6.0]), f\"col_means 应为 [2.5, 4.0, 6.0]（请确认用 axis=0），实际为 {_ns['col_means']!r}\"\nassert \"clean\" in _ns, \"未找到变量 clean，请检查变量名拼写\"\nassert np.array_equal(_ns[\"clean\"], np.array([[-1, 6, -1], [4, 2, -1]])), f\"clean 应把奇数换为 -1、偶数不变，实际为:\\n{_ns['clean']}\"",
          "enPrompt": "Import NumPy as np and create A = np.array([[1, 6, 3], [4, 2, 9]]). Compute the mean of each column into col_means, then use np.where() to replace all odd elements with -1 while keeping even elements unchanged in a new array clean. Print col_means and clean.",
          "hint": "每列均值用 axis=0；奇数判断条件为 A % 2 == 1。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "Three annotators evaluate 4 generated image-prompt pairs with scores ratings = np.array([[4.0, 3.0, 5.0, 2.0], [3.0, 4.0, 3.0, 2.0], [5.0, 4.0, 4.0, 5.0]]) (rows = annotators, columns = pairs). Using NumPy: (1) compute each image-prompt pair's average rating across annotators into col_means; (2) build a new 2D array B where every rating greater than or equal to its pair's average becomes 100 and every rating below its pair's average becomes 0; (3) count how many 100s each annotator received into high_counts. Print col_means, B, and high_counts.",
            "prompt": "3 位标注员对 4 组文生图作品的打分矩阵为 ratings = np.array([[4.0, 3.0, 5.0, 2.0], [3.0, 4.0, 3.0, 2.0], [5.0, 4.0, 4.0, 5.0]])（行代表标注员，列代表作品组）。请用 NumPy 完成：① 计算每组作品的平均分存入 col_means；② 生成新矩阵 B：高于或等于所在作品组均分的打分改为 100，低于均分的改为 0；③ 统计每位标注员获得 100 的次数存入 high_counts。打印 col_means、B 和 high_counts。",
            "starter": "# Write your complete code below\n",
            "hint": "按列求均值用 ratings.mean(axis=0)；条件广播替换用 np.where(ratings >= col_means, 100, 0)；每行统计 100 的个数用 (B == 100).sum(axis=1)。",
            "solution": "# Step 1: Import NumPy and define ratings\nimport numpy as np\nratings = np.array([\n    [4.0, 3.0, 5.0, 2.0],\n    [3.0, 4.0, 3.0, 2.0],\n    [5.0, 4.0, 4.0, 5.0]\n])\n\n# Step 2: Compute column means\ncol_means = ratings.mean(axis=0)\n\n# Step 3: Broadcast replace >= column mean with 100, else 0\nB = np.where(ratings >= col_means, 100, 0)\n\n# Step 4: Count how many 100s each row has\nhigh_counts = (B == 100).sum(axis=1)\n\n# Step 5: Print results\nprint(np.round(col_means, 2))\nprint(B)\nprint(high_counts)",
            "testCode": "import numpy as np\n_exp_cm = np.array([4.0, 11.0 / 3, 4.0, 3.0])\n_exp_B = np.array([[100, 0, 100, 0], [0, 100, 0, 0], [100, 100, 100, 100]])\n_exp_hc = np.array([2, 1, 4])\nassert \"col_means\" in _ns and np.allclose(_ns[\"col_means\"], _exp_cm), f\"col_means 计算有误，实际为 {_ns.get('col_means')!r}\"\nassert \"B\" in _ns and np.array_equal(_ns[\"B\"], _exp_B), f\"B 广播替换有误，实际为:\\n{_ns.get('B')}\"\nassert \"high_counts\" in _ns and np.array_equal(_ns[\"high_counts\"], _exp_hc), f\"high_counts 应为 [2, 1, 4]，实际为 {_ns.get('high_counts')!r}\""
          }
        ]
      },
      {
        "id": "w9-3",
        "title": "并列最值、众数 np.unique 与 genfromtxt",
        "concept": [
          {
            "h": "为什么不能只用 argmax() 找最值？",
            "p": "需先 import numpy as np。arr.argmax() 只返回第 1 个最大值的下标，遇到并列第一会漏掉后面的！找全部并列最值：写 arr == arr.max() 得 True/False 筛选表，套 labels[arr == arr.max()] 拿名称，或用 np.where(arr == arr.max())[0] + 1 拿全部 1-based 编号。"
          },
          {
            "h": "用 np.unique() 找众数（出现最多次的值）",
            "p": "vals, cnts = np.unique(arr, return_counts=True) 会同时返回两个数组：去重后的所有值 vals 和各自出现次数 cnts；再用 vals[cnts == cnts.max()] 就能取出全部并列众数（若是 2D 表格，先用 .ravel() 拍扁成一维）。"
          },
          {
            "h": "用 np.genfromtxt() 读混合文字和数字的文件（Q3）",
            "p": "np.genfromtxt(文件名, delimiter=\",\", dtype=str) 把逗号分隔文件整张读成 2D 字符串数组 raw，接着切片拆出城市名 raw[1:, 0] 和数字部分 raw[1:, 1:].astype(int)（跳过第 0 行表头并转整数）。"
          }
        ],
        "syntax": "import numpy as np\n# 1. 并列最值（1-based 编号与标签筛选）\nidx_1based = np.where(scores == scores.max())[0] + 1\ncleanest = cities[annual_avg == annual_avg.min()]\n\n# 2. 并列众数\nvals, cnts = np.unique(row, return_counts=True)\nmodes = vals[cnts == cnts.max()]\n\n# 3. genfromtxt 两种读法（CityAQIData.txt）\nraw = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str)\ncities, aqi = raw[1:, 0], raw[1:, 1:].astype(int)\n# 或分列读取：\nnums = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", skip_header=1, usecols=range(1, 13))",
        "example": "import numpy as np\n\n# 1) 并列最值与众数\nrow = np.array([3, 4, 3, 4, 5, 5])\nprint(\"并列最大值 1-based 位置:\", np.where(row == row.max())[0] + 1)\nvals, cnts = np.unique(row, return_counts=True)\nprint(\"并列众数:\", vals[cnts == cnts.max()], \"| 最大频次:\", cnts.max())\n\n# 2) 读取二维分号文本 names.txt 并展平 .ravel()\nraw_names = np.genfromtxt(\"names.txt\", dtype=str, delimiter=\";\")\nnames = np.array([s.strip() for s in raw_names.ravel() if s.strip()])\nu, c = np.unique(names, return_counts=True)\nprint(\"names.txt 出现最多的名字:\", u[c == c.max()], \"次数:\", c.max())\n\n# 3) 读取 CityAQIData.txt（方式 A 全读切片 vs 方式 B skip_header + usecols）\nraw_aqi = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str)\ncities = raw_aqi[1:, 0]\naqi = raw_aqi[1:, 1:].astype(int)\naqi_alt = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", skip_header=1, usecols=range(1, 13))\nannual = aqi.mean(axis=1)\nprint(\"城市列表:\", cities, \"| 两种读法一致?\", np.allclose(aqi, aqi_alt))\nprint(\"年均 AQI 最低城市:\", cities[annual == annual.min()])",
        "walkthrough": [
          {
            "line": "np.where(row == row.max())[0] + 1",
            "note": "找出所有等于最大值的下标（而非只找第一个），加 1 转为 1-based 编号。"
          },
          {
            "line": "vals, cnts = np.unique(row, return_counts=True)",
            "note": "统计每个唯一值的出现次数，vals[cnts == cnts.max()] 一次拿全所有并列众数。"
          },
          {
            "line": "raw_names.ravel()",
            "note": "names.txt 读出为 10x4 二维数组，先用 .ravel() 展平为一维再逐个 .strip()。"
          },
          {
            "line": "raw_aqi[1:, 0] 与 raw_aqi[1:, 1:].astype(int)",
            "note": "按字符串整表读入避免表头和城市名变 nan，切分出城市名和整数矩阵。"
          },
          {
            "line": "np.genfromtxt(..., skip_header=1, usecols=range(1, 13))",
            "note": "也可跳过第 1 行表头并只读取第 1~12 列数值，与方式 A 结果完全一致。"
          }
        ],
        "practice": {
          "prompt": "导入 NumPy 并创建 scores = np.array([4.2, 3.8, 4.2, 2.5, 4.2])，找出所有并列最大值对应的 1-based 编号列表存入 best_idx（应得 [1, 3, 5]），再用 np.unique() 找出众数存入 modes，最后打印。",
          "starter": "# Write your complete code below (import numpy, define scores, find best_idx & modes, and print)\n",
          "solution": "# Step 1: Import NumPy and define scores\nimport numpy as np\nscores = np.array([4.2, 3.8, 4.2, 2.5, 4.2])\n\n# Step 2: Find all 1-based indices matching the maximum score\nmax_val = scores.max()\nbest_idx = []\nfor i in range(len(scores)):\n    if scores[i] == max_val:\n        best_idx.append(i + 1)\n\n# Step 3: Find the most frequent value(s)\nvals, cnts = np.unique(scores, return_counts=True)\nmax_cnt = cnts.max()\nmodes = vals[cnts == max_cnt]\n\n# Step 4: Print results\nprint(best_idx)\nprint(modes)",
          "testCode": "import numpy as np\nassert \"best_idx\" in _ns, \"未找到变量 best_idx，请检查变量名拼写\"\nassert list(_ns[\"best_idx\"]) == [1, 3, 5], f\"best_idx 应为 [1, 3, 5]（1-based 编号），实际为 {_ns['best_idx']!r}\"\nassert \"modes\" in _ns, \"未找到变量 modes，请检查变量名拼写\"\nassert np.allclose(_ns[\"modes\"], [4.2]), f\"modes 应包含众数 4.2，实际为 {_ns['modes']!r}\"",
          "enPrompt": "Import NumPy as np and create scores = np.array([4.2, 3.8, 4.2, 2.5, 4.2]). Find all 1-based indices where scores equals its maximum value (store as list best_idx, expected [1, 3, 5]), find the mode(s) into modes using np.unique(), and print best_idx and modes.",
          "hint": "先求 max_val = scores.max() 再遍历收集 i + 1；众数用 np.unique(scores, return_counts=True)。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "An environmental agency stores monthly Air Quality Index (AQI) readings for several cities in \"CityAQIData.txt\" (comma-separated; first row is the header City,Jan,...,Dec; first column is city names). Using NumPy, load the city names into cities and the 12-month AQI values into numeric 2D array aqi. Then find: (1) good_summer — cities whose AQI remained strictly below 50 throughout all three summer months (June, July, and August); (2) annual_avg — each city's annual average AQI; (3) cleanest_cities — the city or cities with the lowest annual average AQI (including all ties). Print all three.",
            "prompt": "环保部门在内置文件 \"CityAQIData.txt\" 中记录了多座城市全年 12 个月的空气质量指数 AQI（逗号分隔，首行为表头 City,Jan,...,Dec，首列为城市名）。请使用 NumPy 读入城市名存入 cities、12 个月数值存入二维数组 aqi，并分析：① 夏季三个月（6、7、8 月）AQI 全部严格低于 50 的城市名存入 good_summer；② 各城市全年平均 AQI 存入 annual_avg；③ 全年平均 AQI 最低的城市名（若并列需全部列出）存入 cleanest_cities，最后打印三者。",
            "starter": "# Built-in file: CityAQIData.txt\n# Write your complete code below\n",
            "hint": "可用 raw = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str) 整表读入后切片 cities = raw[1:, 0] 与 aqi = raw[1:, 1:].astype(int)；6/7/8 月对应列切片 aqi[:, 5:8]，判断全部 < 50 用 np.all(..., axis=1)；并列最低用 cities[annual_avg == annual_avg.min()]。",
            "solution": "# Step 1: Import NumPy and load CityAQIData.txt\nimport numpy as np\nraw = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str)\ncities = raw[1:, 0]\naqi = raw[1:, 1:].astype(int)\n\n# Step 2: Cities with AQI < 50 across Jun, Jul, Aug (cols 5, 6, 7)\nsummer_mask = np.all(aqi[:, 5:8] < 50, axis=1)\ngood_summer = cities[summer_mask]\n\n# Step 3: Annual average AQI per city and cleanest city/cities\nannual_avg = aqi.mean(axis=1)\ncleanest_cities = cities[annual_avg == annual_avg.min()]\n\n# Step 4: Print results\nprint(\"Good summer:\", good_summer)\nprint(\"Annual avg:\", np.round(annual_avg, 2))\nprint(\"Cleanest:\", cleanest_cities)",
            "testCode": "import numpy as np\nassert \"cities\" in _ns and list(_ns[\"cities\"]) == [\"Shanghai\", \"Beijing\", \"ShenZhen\", \"HongKong\"], f\"cities 应为 4 座城市名，实际为 {_ns.get('cities')!r}\"\nassert \"aqi\" in _ns and hasattr(_ns[\"aqi\"], \"shape\") and _ns[\"aqi\"].shape == (4, 12), f\"aqi 应为 (4, 12) 数值矩阵，实际为 {getattr(_ns.get('aqi'), 'shape', None)}\"\nassert \"good_summer\" in _ns and list(_ns[\"good_summer\"]) == [\"Shanghai\", \"ShenZhen\"], f\"good_summer 应为 ['Shanghai', 'ShenZhen']，实际为 {_ns.get('good_summer')!r}\"\nassert \"annual_avg\" in _ns and np.allclose(_ns[\"annual_avg\"], [61.5, 107.0833333, 40.8333333, 62.5], atol=1e-3), f\"annual_avg 计算有误，实际为 {_ns.get('annual_avg')!r}\"\nassert \"cleanest_cities\" in _ns and list(_ns[\"cleanest_cities\"]) == [\"ShenZhen\"], f\"cleanest_cities 应为 ['ShenZhen']，实际为 {_ns.get('cleanest_cities')!r}\""
          }
        ]
      }
    ]
  },
  {
    "id": "w10",
    "num": "10",
    "title": "Week 10 · Pandas 表格清洗与分析（必考 40%）",
    "lessons": [
      {
        "id": "w10-1",
        "title": "读 CSV、Series 与 loc / iloc 选择",
        "concept": [
          {
            "h": "先 import！DataFrame 和 Series 由什么构成？",
            "p": "使用前必须写 import pandas as pd。pd.read_csv(\"文件名\") 读出来的整张二维表叫 DataFrame，表里单独拎出来的每一列叫 Series。df[\"列名\"] 取单列，df[[\"列1\", \"列2\"]] 取多列子表；注意 for x in df 默认吐出列名（不是行！）。"
          },
          {
            "h": "读表后怎么快速看数据？",
            "p": "df.head(3) 看前 3 行，df.shape 看 (行数, 列数)，len(df) 看总行数，df.info() 看每列类型和缺失数，df.describe() 一键算出计数、均值、最值与四分位数等 8 项统计。"
          },
          {
            "h": "按行筛选、新增列与 .loc / .iloc",
            "p": "按条件筛行写 df[df[\"sale\"] >= 45]，新增列直接写 df[\"Revenue\"] = df[\"sale\"] * 25。精确切行列用 .loc[行标签, 列名]（含右端点）或 .iloc[行位置, 列位置]（不含右端点）。"
          }
        ],
        "syntax": "import pandas as pd\ndf = pd.read_csv(\"students_info.csv\")\ndf.head(3); df.shape; df.info(); df.describe()\n\ns = df[\"age\"]                          # 一维 Series\nsub = df[[\"name\", \"age\"]]              # 二维 DataFrame\ndf.loc[0:2, [\"name\", \"age\"]]           # 按标签（含 2，共 3 行）\ndf.iloc[0:2, 0:3]                      # 按位置（不含 2，共 2 行）\nolder = df[df[\"age\"] >= 13]            # 布尔行筛选\ndf[\"height_m\"] = df[\"height\"] / 100    # 新增计算列",
        "example": "import pandas as pd\n\ndf = pd.read_csv(\"students_info.csv\")\nprint(\"表格形状:\", df.shape)\nprint(df.head(3))\nprint(\"\\nage 列统计:\\n\", df[\"age\"].describe())\n\n# Series vs DataFrame\nprint(\"\\ndf['age'] 类型:\", type(df[\"age\"]).__name__, \"| df[['name','age']] 类型:\", type(df[[\"name\", \"age\"]]).__name__)\n\n# loc（含右边界）vs iloc（不含右边界）\nprint(\"\\nloc[0:2, ['name','age']] (3行):\\n\", df.loc[0:2, [\"name\", \"age\"]])\nprint(\"\\niloc[0:2, 0:3] (2行3列):\\n\", df.iloc[0:2, 0:3])\n\n# 布尔筛选与新增列\ndf[\"height_m\"] = df[\"height\"] / 100\nolder = df[df[\"age\"] >= 13]\nprint(\"\\nage >= 13 行数:\", len(older))\nprint(older[[\"name\", \"age\", \"height_m\"]])",
        "walkthrough": [
          {
            "line": "df = pd.read_csv(\"students_info.csv\")",
            "note": "读取内置课程 CSV 文件为 DataFrame，并用 df.shape 与 df.head(3) 快速检查。"
          },
          {
            "line": "df[\"age\"].describe()",
            "note": "输出 count、mean、std、min、25%、50%、75%、max 八项统计量（对应期末 Q4 第 2 问）。"
          },
          {
            "line": "df.loc[0:2, [\"name\", \"age\"]]",
            "note": "按标签选择，包含右端点 2，共返回 3 行与指定两列。"
          },
          {
            "line": "df.iloc[0:2, 0:3]",
            "note": "按整数位置选择，不含右端点，返回前 2 行、前 3 列。"
          },
          {
            "line": "df[\"height_m\"] = df[\"height\"] / 100",
            "note": "整列向量化运算并直接写入新列 height_m。"
          },
          {
            "line": "older = df[df[\"age\"] >= 13]",
            "note": "用布尔条件筛出年龄 >= 13 的全部行。"
          }
        ],
        "practice": {
          "prompt": "导入 pandas（别名 pd），读取内置文件 \"cake_sales.csv\" 存入 df，取前 3 行存入 top3，将总行数存入 row_count，最后打印 row_count 和 top3。",
          "starter": "# Built-in file: cake_sales.csv\n# Write your complete code below (import pandas, read file, extract top3 & row_count, and print)\n",
          "solution": "# Step 1: Import pandas\nimport pandas as pd\n\n# Step 2: Read cake_sales.csv into DataFrame df\ndf = pd.read_csv(\"cake_sales.csv\")\n\n# Step 3: Get the first 3 rows and total row count\ntop3 = df.head(3)\nrow_count = len(df)\n\n# Step 4: Print results\nprint(\"Row count:\", row_count)\nprint(top3)",
          "testCode": "assert \"df\" in _ns, \"未找到 DataFrame 变量 df，请用 pd.read_csv('cake_sales.csv') 读取\"\nassert \"top3\" in _ns, \"未找到变量 top3，请用 df.head(3) 取出前 3 行\"\nassert \"row_count\" in _ns, \"未找到变量 row_count，请用 len(df) 保存总行数\"\nassert len(_ns[\"top3\"]) == 3, f\"top3 应包含 3 行，实际为 {len(_ns['top3'])} 行\"\nassert _ns[\"row_count\"] == len(_ns[\"df\"]) and _ns[\"row_count\"] > 0, f\"row_count 应等于总行数 {len(_ns['df'])}，实际为 {_ns['row_count']!r}\"",
          "enPrompt": "Import pandas as pd. Read the built-in CSV file \"cake_sales.csv\" into DataFrame df, extract the first 3 rows into top3, store the total number of rows in row_count, and print row_count and top3.",
          "hint": "读 CSV 用 pd.read_csv(\"cake_sales.csv\")，前 3 行用 df.head(3)，行数用 len(df)。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "A bakery's sales log \"cake_sales.csv\" contains cake varieties (Cake) and unit sales (sale). Load the data into a pandas DataFrame df and prepare a sales summary: (1) assuming every cake sells at a unit price of 25, add a new column \"Revenue\"; (2) extract all best-selling cakes with at least 45 units sold into popular; (3) generate standard summary statistics (count, mean, std, min, quartiles, max) for the \"sale\" column into sale_stats. Print popular and sale_stats.",
            "prompt": "某烘焙店的销量表 \"cake_sales.csv\" 记录了各类蛋糕名称（Cake）与销量（sale）。请用 pandas 读取为 DataFrame 存入 df，并完成分析：① 假设每份蛋糕单价为 25 元，新增销售额列 \"Revenue\"；② 筛出销量不低于 45 份的热销蛋糕记录存入 popular；③ 生成 \"sale\" 列的标准描述性统计（计数、均值、标准差、四分位数与最值）存入 sale_stats，最后打印 popular 和 sale_stats。",
            "starter": "# Built-in file: cake_sales.csv\n# Write your complete code below\n",
            "hint": "用 pd.read_csv(\"cake_sales.csv\") 读入；新增列写 df[\"Revenue\"] = df[\"sale\"] * 25；标准描述统计用 df[\"sale\"].describe()。",
            "solution": "# Step 1: Import pandas and read cake_sales.csv\nimport pandas as pd\ndf = pd.read_csv(\"cake_sales.csv\")\n\n# Step 2: Create new column Revenue\ndf[\"Revenue\"] = df[\"sale\"] * 25\n\n# Step 3: Filter popular cakes with sale >= 45\npopular = df[df[\"sale\"] >= 45]\n\n# Step 4: Compute descriptive statistics for sale\nsale_stats = df[\"sale\"].describe()\n\n# Step 5: Print results\nprint(popular)\nprint(sale_stats)",
            "testCode": "assert \"df\" in _ns and \"Revenue\" in _ns[\"df\"].columns, \"df 中应新增列 'Revenue'\"\nassert list(_ns[\"df\"][\"Revenue\"]) == [625, 2050, 1125, 375, 2250, 1500, 375], \"Revenue 列应等于 sale * 25\"\nassert \"popular\" in _ns and len(_ns[\"popular\"]) == 4 and (_ns[\"popular\"][\"sale\"] >= 45).all(), f\"popular 应包含 4 条 sale >= 45 的记录，实际为 {len(_ns.get('popular', []))} 条\"\nassert \"sale_stats\" in _ns and \"mean\" in _ns[\"sale_stats\"] and abs(float(_ns[\"sale_stats\"][\"max\"]) - 90.0) < 1e-6, \"sale_stats 应包含 sale 列的描述统计量（如 describe()）\""
          }
        ]
      },
      {
        "id": "w10-2",
        "title": "缺失值、删异常、np.select、map 与 groupby",
        "demo": "pandas",
        "concept": [
          {
            "h": "先 import！缺失值填补与删除异常行（Q4）",
            "p": "本节通常同时写 import pandas as pd 和 import numpy as np（因为 np.where/np.select 来自 NumPy）。df[\"列\"].isna().sum() 数空值个数；.fillna(\"Inactive\") 把空值全替换成指定文字；删异常行实质是“只保留正常行”：df = df[df[\"Coins\"] != 99999].copy()。"
          },
          {
            "h": "按条件批量造新列 & 字典映射编码",
            "p": "二选一用 np.where(条件, 真值, 假值)；多分支（类似 if/elif/else）用 np.select(条件列表, 结果列表, default=\"None\")（最严格的条件放首位）；把一列文字按字典一对一翻成数字编码用 df[\"列\"].map({\"Pikacu\": 1, ...})。"
          },
          {
            "h": "频次统计与 groupby 分组聚合",
            "p": "df[\"Region\"].value_counts().head(5) 统计各地区出现次数并取前 5；df.groupby(\"分组列\")[\"数值列\"].mean().sort_values(ascending=False) 表示“先按地区分组，再算每组金币均值，最后从高到低排”。"
          }
        ],
        "syntax": "import numpy as np\nimport pandas as pd\ndf[\"LastBattleDate\"].isna().sum()\ndf[\"LastBattleDate\"] = df[\"LastBattleDate\"].fillna(\"Inactive\")\ndf_clean = df.dropna(subset=[\"LastBattleDate\"])\ndf = df[df[\"Coins\"] != 99999].copy()\n\nconds = [(df[\"ID\"] % 6 == 0) & (df[\"ID\"] % 8 == 0), df[\"ID\"] % 8 == 0, df[\"ID\"] % 6 == 0]\ndf[\"Gift\"] = np.select(conds, [\"Pikacu\", \"Droganite\", \"Lucoria\"], default=\"None\")\ndf[\"GiftCode\"] = df[\"Gift\"].map({\"Pikacu\": 1, \"Droganite\": 2, \"Lucoria\": 3, \"None\": 0})\ndf[\"Tag\"] = df[\"Coins\"].apply(lambda c: \"Rich\" if c >= 500 else \"Normal\")\n\ndf.groupby(\"Region\")[\"Coins\"].agg([\"count\", \"mean\"]).sort_values(\"mean\", ascending=False)",
        "example": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"ID\": [48, 12, 16, 7, 99],\n    \"Region\": [\"Asia\", \"Asia\", \"EU\", \"EU\", \"US\"],\n    \"Coins\": [500, 300, 400, 200, 99999],\n    \"Battles\": [10, 0, 8, 4, 999],\n    \"Wins\": [7, 0, 6, 1, 999],\n    \"Date\": [\"2024-05\", None, \"2024-06\", None, \"2024-01\"]\n})\n\n# 1) 缺失值统计、dropna 演示与 fillna 填补\nprint(\"Date 缺失数:\", df[\"Date\"].isna().sum(), \"| dropna 后行数:\", len(df.dropna(subset=[\"Date\"])))\ndf[\"Date\"] = df[\"Date\"].fillna(\"Inactive\")\n\n# 2) 删除异常行并安全计算 WinRate\ndf = df[df[\"Coins\"] != 99999].copy()\ndf[\"WinRate\"] = np.where(df[\"Battles\"] == 0, 0, df[\"Wins\"] / df[\"Battles\"].replace(0, 1))\n\n# 3) np.select 多分支 + .map 映射 + .apply 自定义变换\nconds = [(df[\"ID\"] % 6 == 0) & (df[\"ID\"] % 8 == 0), df[\"ID\"] % 8 == 0, df[\"ID\"] % 6 == 0]\ndf[\"Gift\"] = np.select(conds, [\"Pikacu\", \"Droganite\", \"Lucoria\"], default=\"None\")\ndf[\"Code\"] = df[\"Gift\"].map({\"Pikacu\": 1, \"Droganite\": 2, \"Lucoria\": 3, \"None\": 0})\ndf[\"Tier\"] = df[\"Coins\"].apply(lambda c: \"High\" if c >= 400 else \"Low\")\nprint(df)\n\n# 4) groupby 分组聚合与降序排序\nsummary = df.groupby(\"Region\")[\"Coins\"].agg([\"count\", \"mean\"]).sort_values(\"mean\", ascending=False)\nprint(\"\\n按地区汇总:\\n\", summary)",
        "walkthrough": [
          {
            "line": "df[\"Date\"].isna().sum() 与 df[\"Date\"].fillna(\"Inactive\")",
            "note": "先统计缺失个数，再用 \"Inactive\" 填补；若要删缺失行则用 dropna(subset=[\"Date\"])。"
          },
          {
            "line": "df = df[df[\"Coins\"] != 99999].copy()",
            "note": "移除作弊异常行，加 .copy() 避免后续新增列触发 SettingWithCopyWarning。"
          },
          {
            "line": "np.where(df[\"Battles\"] == 0, 0, df[\"Wins\"] / df[\"Battles\"].replace(0, 1))",
            "note": "分母先把 0 临时替换为 1，既避免除零警告，又把 Battles==0 的胜率设为 0。"
          },
          {
            "line": "np.select(conds, [...], default=\"None\")",
            "note": "按条件顺序匹配第一个为 True 的分支，务必把同时满足 6 和 8 的最严格条件放在首位。"
          },
          {
            "line": "df[\"Gift\"].map({...}) 与 df[\"Coins\"].apply(lambda ...)",
            "note": ".map(dict) 将类别文本映射为数字编码；.apply() 适合按自定义规则逐项转换。"
          },
          {
            "line": "df.groupby(\"Region\")[\"Coins\"].agg([\"count\", \"mean\"]).sort_values(\"mean\", ascending=False)",
            "note": "分组同时求人数与均值，并按均值从高到低排序。"
          }
        ],
        "practice": {
          "prompt": "对下方 df 按步骤完成 3 项操作：① 用 \"Inactive\" 填补 Date 列缺失值；② 删除 Coins == 99999 的记录；③ 按 Region 分组计算 Coins 均值存入 avg_by_region 并打印。",
          "starter": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"Region\": [\"A\", \"A\", \"B\", \"B\"],\n    \"Coins\": [100, 300, 500, 99999],\n    \"Date\": [\"2024-01\", None, \"2024-02\", \"2024-03\"]\n})\n\n# Write your step-by-step solution below\n",
          "solution": "import pandas as pd\n\n# Given DataFrame\ndf = pd.DataFrame({\n    \"Region\": [\"A\", \"A\", \"B\", \"B\"],\n    \"Coins\": [100, 300, 500, 99999],\n    \"Date\": [\"2024-01\", None, \"2024-02\", \"2024-03\"]\n})\n\n# Step 1: Fill missing values in Date with \"Inactive\"\ndf[\"Date\"] = df[\"Date\"].fillna(\"Inactive\")\n\n# Step 2: Remove rows where Coins == 99999\ndf = df[df[\"Coins\"] != 99999]\n\n# Step 3: Group by Region and calculate mean of Coins\navg_by_region = df.groupby(\"Region\")[\"Coins\"].mean()\n\n# Step 4: Print the grouped means\nprint(avg_by_region)",
          "testCode": "assert \"df\" in _ns, \"未找到 DataFrame 变量 df\"\nassert _ns[\"df\"][\"Date\"].isna().sum() == 0, \"Date 列仍有缺失值，请用 .fillna('Inactive') 填补\"\nassert 99999 not in _ns[\"df\"][\"Coins\"].values, \"尚未删除 Coins == 99999 的记录\"\nassert \"avg_by_region\" in _ns, \"未找到变量 avg_by_region，请按 Region 分组求 Coins 均值\"\nassert _ns[\"avg_by_region\"][\"A\"] == 200 and _ns[\"avg_by_region\"][\"B\"] == 500, f\"分组均值应为 A: 200, B: 500，实际为:\\n{_ns['avg_by_region']}\"",
          "enPrompt": "Using the DataFrame df below: (1) replace missing values in \"Date\" with \"Inactive\"; (2) remove rows where \"Coins\" == 99999; (3) group by \"Region\" and compute the mean of \"Coins\" into avg_by_region, then print avg_by_region.",
          "hint": "依次使用 .fillna(\"Inactive\")、条件筛选 df[df[\"Coins\"] != 99999] 与 df.groupby(\"Region\")[\"Coins\"].mean()。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "You are analyzing player telemetry from \"Pokenom.csv\" using pandas (load into df): (1) count missing entries in \"LastBattleDate\" into missing_cnt, then replace all missing dates with \"Inactive\"; (2) remove illegitimate records whose Coins equal 99999; (3) add a \"WinRate\" column equal to 0 when Battles == 0, otherwise Wins / Battles; (4) assign a reward column \"GiftPokenom\" based on TrainerID (divisible by both 6 and 8 -> \"Pikacu\", only 8 -> \"Droganite\", only 6 -> \"Lucoria\", otherwise \"None\"), and encode it numerically into \"GiftCode\" (Pikacu: 1, Droganite: 2, Lucoria: 3, None: 0); (5) find the 5 regions with the most trainers into top5_regions, and compute average Coins per region sorted from highest to lowest into region_coins. Print missing_cnt, top5_regions, and the top 3 rows of region_coins.",
            "prompt": "你正在分析游戏玩家数据 \"Pokenom.csv\"，请用 pandas 读入为 df 并完成全流程清洗与统计：① 统计 LastBattleDate 列缺失条数存入 missing_cnt，并将所有缺失值替换为 \"Inactive\"；② 删除 Coins 为 99999 的异常作弊记录；③ 新增胜率列 WinRate（Battles 为 0 时记 0，否则记 Wins / Battles）；④ 按 TrainerID 规则新增奖励列 GiftPokenom（同时被 6 和 8 整除→\"Pikacu\"，仅被 8 整除→\"Droganite\"，仅被 6 整除→\"Lucoria\"，其余→\"None\"），并编码为数字列 GiftCode（Pikacu: 1, Droganite: 2, Lucoria: 3, None: 0）；⑤ 找出训练师人数最多的前 5 个地区存入 top5_regions，以及各地区平均金币按降序排列存入 region_coins，最后打印 missing_cnt、top5_regions 与 region_coins 前 3 项。",
            "starter": "# Built-in file: Pokenom.csv\n# Write your complete code below\n",
            "hint": "缺失值用 .isna().sum() 与 .fillna(\"Inactive\")；多分支奖励推荐 np.select（把同时被 6 和 8 整除放首位），编码用 .map(dict)；地区人数前 5 用 .value_counts().head(5)，均值降序用 .groupby(\"Region\")[\"Coins\"].mean().sort_values(ascending=False)。",
            "solution": "# Step 1: Import numpy and pandas, load Pokenom.csv\nimport numpy as np\nimport pandas as pd\ndf = pd.read_csv(\"Pokenom.csv\")\n\n# Step 2: Count and fill missing LastBattleDate\nmissing_cnt = int(df[\"LastBattleDate\"].isna().sum())\ndf[\"LastBattleDate\"] = df[\"LastBattleDate\"].fillna(\"Inactive\")\n\n# Step 3: Remove cheat rows where Coins == 99999\ndf = df[df[\"Coins\"] != 99999].copy()\n\n# Step 4: Create WinRate safely\ndf[\"WinRate\"] = np.where(df[\"Battles\"] == 0, 0.0, df[\"Wins\"] / df[\"Battles\"].replace(0, 1))\n\n# Step 5: Create GiftPokenom and numeric GiftCode\nconds = [\n    (df[\"TrainerID\"] % 6 == 0) & (df[\"TrainerID\"] % 8 == 0),\n    df[\"TrainerID\"] % 8 == 0,\n    df[\"TrainerID\"] % 6 == 0\n]\ndf[\"GiftPokenom\"] = np.select(conds, [\"Pikacu\", \"Droganite\", \"Lucoria\"], default=\"None\")\ndf[\"GiftCode\"] = df[\"GiftPokenom\"].map({\"Pikacu\": 1, \"Droganite\": 2, \"Lucoria\": 3, \"None\": 0})\n\n# Step 6: Compute top 5 regions and mean Coins by Region\ntop5_regions = df[\"Region\"].value_counts().head(5)\nregion_coins = df.groupby(\"Region\")[\"Coins\"].mean().sort_values(ascending=False)\n\n# Step 7: Print summary\nprint(\"Missing dates:\", missing_cnt)\nprint(top5_regions)\nprint(region_coins.head(3))",
            "testCode": "assert \"missing_cnt\" in _ns and int(_ns[\"missing_cnt\"]) == 56, f\"missing_cnt 应为 56，实际为 {_ns.get('missing_cnt')!r}\"\nassert \"df\" in _ns and len(_ns[\"df\"]) == 492, f\"删除 Coins==99999 后 df 应剩 492 行，实际为 {len(_ns.get('df', []))} 行\"\nassert _ns[\"df\"][\"LastBattleDate\"].isna().sum() == 0, \"LastBattleDate 仍有缺失值未填补\"\nassert \"WinRate\" in _ns[\"df\"].columns and _ns[\"df\"][\"WinRate\"].isna().sum() == 0, \"WinRate 列缺失或存在 NaN（请处理 Battles == 0）\"\nassert _ns[\"df\"].loc[_ns[\"df\"][\"Battles\"] == 0, \"WinRate\"].iloc[0] == 0, \"Battles == 0 时 WinRate 应为 0\"\nassert \"GiftCode\" in _ns[\"df\"].columns and int((_ns[\"df\"][\"GiftCode\"] == 1).sum()) == int((( _ns[\"df\"][\"TrainerID\"] % 24 == 0)).sum()), \"GiftCode == 1（Pikacu）数量应等于 TrainerID 同时被 6 和 8 整除的人数\"\nassert \"top5_regions\" in _ns and len(_ns[\"top5_regions\"]) == 5, \"top5_regions 应包含前 5 个地区\"\nassert \"region_coins\" in _ns and _ns[\"region_coins\"].is_monotonic_decreasing, \"region_coins 应按均值降序排列\""
          }
        ]
      }
    ]
  },
  {
    "id": "w11",
    "num": "11",
    "title": "Week 11 · Matplotlib 数据可视化",
    "lessons": [
      {
        "id": "w11-1",
        "title": "五大常用图表与多线/子图",
        "concept": [
          {
            "h": "先 import！五大常用图表各自吃什么输入？",
            "p": "使用前必须写 import matplotlib.pyplot as plt。① 折线 plt.plot(x列表, y列表) 看趋势；② 柱状 plt.bar(分类列表, 数值列表) 比高低；③ 直方图 plt.hist(一列数字, bins=柱子数) 看分布；④ 散点 plt.scatter(x, y) 看相关性；⑤ 饼图 plt.pie(数值, labels=标签, autopct=\"%.1f%%\") 看占比（百分号要写双 %%）。"
          },
          {
            "h": "标准画图 4 步（开画布 → 画图 → 加标签 → 显示）",
            "p": "① plt.figure(figsize=(6, 4)) 定画布大小；② 调用 bar/plot 等画图（多条线给每条传 label=...）；③ 配 plt.title / xlabel / ylabel / legend()；④ 末尾调用 plt.show() 显示。"
          },
          {
            "h": "一页画多图：plt.subplots(行, 列)",
            "p": "写 fig, axes = plt.subplots(1, 2) 会建出 1 行 2 列两块小画布：左图操作 axes[0]，右图操作 axes[1]（方法名改写 axes[0].bar(...) 和 axes[0].set_title(...)），最后加 plt.tight_layout() 防文字重叠。"
          }
        ],
        "syntax": "import matplotlib.pyplot as plt\n\n# 单图 + 常用五大图表\nplt.figure(figsize=(7, 4))\nplt.plot(x, y, marker=\"o\", label=\"Series A\")  # 折线图\nplt.bar(cats, counts)                        # 柱状图\nplt.hist(values, bins=15)                    # 直方图\nplt.scatter(x, y)                            # 散点图\nplt.pie(sizes, labels=cats, autopct=\"%.1f%%\")# 饼图\nplt.title(\"Title\"); plt.xlabel(\"X\"); plt.ylabel(\"Y\")\nplt.legend(); plt.grid(True); plt.show()\n\n# 1 行 2 列子图\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\naxes[0].plot(x, y); axes[0].set_title(\"Left\")\naxes[1].bar(cats, counts); axes[1].set_title(\"Right\")\nplt.tight_layout()\nplt.show()",
        "example": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"GDP.csv\")\n\n# 创建 1 行 2 列子图：左图多线趋势，右图 2007 年柱状对比\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\n\nfor col in [\"Asia\", \"Korea\", \"China\"]:\n    axes[0].plot(df[\"Year\"], df[col], marker=\"o\", label=col)\naxes[0].set_title(\"GDP Trend (1952-2007)\")\naxes[0].set_xlabel(\"Year\")\naxes[0].set_ylabel(\"GDP\")\naxes[0].legend()\naxes[0].grid(True)\n\nlatest = df[df[\"Year\"] == 2007].iloc[0]\ncountries = [\"Korea\", \"HK\", \"India\", \"Japan\", \"China\"]\naxes[1].bar(countries, [latest[c] for c in countries])\naxes[1].set_title(\"GDP in 2007\")\naxes[1].set_xlabel(\"Country/Region\")\naxes[1].set_ylabel(\"GDP\")\n\nplt.tight_layout()\nplt.show()",
        "walkthrough": [
          {
            "line": "fig, axes = plt.subplots(1, 2, figsize=(10, 4))",
            "note": "创建 1 行 2 列子图网格，axes[0] 为左图，axes[1] 为右图。"
          },
          {
            "line": "axes[0].plot(df[\"Year\"], df[col], marker=\"o\", label=col)",
            "note": "在同一子图中循环画出三条带圆点标记与图例标签的折线。"
          },
          {
            "line": "axes[0].set_title(...) / axes[0].legend() / axes[0].grid(True)",
            "note": "子图对象设置标题和坐标轴用 set_title/set_xlabel/set_ylabel，再开启图例和网格。"
          },
          {
            "line": "axes[1].bar(countries, [latest[c] for c in countries])",
            "note": "在右子图绘制 2007 年各经济体 GDP 柱状图。"
          },
          {
            "line": "plt.tight_layout(); plt.show()",
            "note": "自动调整子图间距避免标签遮挡，再调用 plt.show() 渲染输出。"
          }
        ],
        "practice": {
          "prompt": "导入 matplotlib.pyplot（别名 plt），定义 regions = [\"Kanto\", \"Johto\", \"Hoenn\"] 与 counts = [42, 35, 28]，用 plt.bar() 绘制柱状图，加上标题 \"Top Regions\" 及坐标轴标签，最后调用 plt.show()。",
          "starter": "# Write your complete code below (import matplotlib, define data, plot bar chart, and show)\n",
          "solution": "# Step 1: Import matplotlib\nimport matplotlib.pyplot as plt\n\n# Step 2: Define categories and counts\nregions = [\"Kanto\", \"Johto\", \"Hoenn\"]\ncounts = [42, 35, 28]\n\n# Step 3: Plot bar chart with title and axis labels\nplt.figure(figsize=(6, 4))\nplt.bar(regions, counts)\nplt.title(\"Top Regions\")\nplt.xlabel(\"Region\")\nplt.ylabel(\"Count\")\n\n# Step 4: Display the chart\nplt.show()",
          "testCode": "assert \"plt.bar\" in __user_code__, \"请使用 plt.bar() 绘制柱状图\"\nassert \"plt.show\" in __user_code__, \"请调用 plt.show() 显示图表\"\nassert len(_imgs) >= 1, \"未捕获到生成的图表，请检查是否已调用 plt.show()\"",
          "enPrompt": "Import matplotlib.pyplot as plt. Define regions = [\"Kanto\", \"Johto\", \"Hoenn\"] and counts = [42, 35, 28]. Plot a bar chart using plt.bar(), set the title to \"Top Regions\", label x-axis and y-axis, and call plt.show().",
          "hint": "依次写 plt.bar(...)、plt.title(...)、plt.xlabel(...)、plt.ylabel(...)、plt.show()。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "Prepare an executive visual dashboard from \"Pokenom.csv\": after removing illegitimate records where Coins == 99999, display a single side-by-side 1x2 figure. The left chart should show a bar chart of the 5 regions with the most trainers (titled \"Top 5 Regions\"), and the right chart should show a 15-bin histogram of trainer \"Coins\" (titled \"Coins Distribution\"). Label both charts clearly, avoid overlapping text, and display the figure.",
            "prompt": "请为 \"Pokenom.csv\" 制作一张双栏管理看板：先剔除 Coins == 99999 的异常记录，再在同一画布中并排绘制 1×2 两幅图——左图为训练师人数最多的前 5 个地区柱状图（标题 \"Top 5 Regions\"），右图为训练师 Coins 的 15 组直方图（标题 \"Coins Distribution\"）。完善坐标轴标签、避免文字重叠并展示图表。",
            "starter": "# Built-in file: Pokenom.csv\n# Write your complete code below\n",
            "hint": "可用 fig, axes = plt.subplots(1, 2, figsize=(10, 4)) 建立双子图；前 5 地区用 top5 = df[\"Region\"].value_counts().head(5)，左图 axes[0].bar(top5.index, top5.values)，右图 axes[1].hist(df[\"Coins\"], bins=15)，最后 plt.tight_layout() 与 plt.show()。",
            "solution": "# Step 1: Import pandas and matplotlib, read and clean data\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"Pokenom.csv\")\ndf = df[df[\"Coins\"] != 99999]\ntop5 = df[\"Region\"].value_counts().head(5)\n\n# Step 2: Create 1x2 subplots\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\n\n# Left subplot: Top 5 Regions bar chart\naxes[0].bar(top5.index, top5.values)\naxes[0].set_title(\"Top 5 Regions\")\naxes[0].set_xlabel(\"Region\")\naxes[0].set_ylabel(\"Trainers\")\n\n# Right subplot: Coins histogram\naxes[1].hist(df[\"Coins\"], bins=15)\naxes[1].set_title(\"Coins Distribution\")\naxes[1].set_xlabel(\"Coins\")\naxes[1].set_ylabel(\"Frequency\")\n\n# Step 3: Adjust layout and show\nplt.tight_layout()\nplt.show()",
            "testCode": "assert len(_imgs) >= 1, \"未捕获到生成的图表，请检查绘图代码与 plt.show()\"\nassert (\"subplot\" in __user_code__), \"请使用 1×2 并排子图（如 plt.subplots(1, 2) 或 plt.subplot(1, 2, ...)）绘制两幅图\"\n_has_bar = (\".bar(\" in __user_code__) or (\"kind=\\\"bar\\\"\" in __user_code__) or (\"kind='bar'\" in __user_code__)\n_has_hist = (\".hist(\" in __user_code__) or (\"kind=\\\"hist\\\"\" in __user_code__) or (\"kind='hist'\" in __user_code__)\nassert _has_bar and _has_hist, \"请分别绘制前 5 地区柱状图与 Coins 直方图\"\nif \"df\" in _ns:\n    assert 99999 not in _ns[\"df\"][\"Coins\"].values, \"绘图前请先剔除 Coins == 99999 的异常记录\"\nif \"tight_layout\" not in __user_code__:\n    _notes.append(\"子图已成功生成！建议加上 plt.tight_layout() 避免子图标签重叠。\")"
          }
        ]
      }
    ]
  },
  {
    "id": "w12",
    "num": "12",
    "title": "Week 12 · scikit-learn 机器学习入门",
    "lessons": [
      {
        "id": "w12-1",
        "title": "预处理、模型选型与 fit/predict 四步",
        "concept": [
          {
            "h": "sklearn 工具分别从哪个子模块 import？",
            "p": "scikit-learn 按功能拆成了不同子模块，必须按模块导入：① model_selection 放 train_test_split（切分训练/测试集）；② preprocessing 放 StandardScaler（特征标准化）；③ linear_model / neighbors 放具体模型；④ metrics 放 accuracy_score / r2_score（算成绩）。文字特征先用 pandas 的 pd.get_dummies(..., dtype=int) 转成 0/1。"
          },
          {
            "h": "为什么测试集只能 .transform() 不能 .fit_transform()？",
            "p": "StandardScaler 会计算均值和标准差把不同量纲的特征拉齐。只能用训练集算统计量并转换：fit_transform(X_train)；测试集代表“未见过的新考题”，只能拿训练集的尺子做 transform(X_test)，防止数据泄露。"
          },
          {
            "h": "万能建模 3 步：建模型 → fit 训练 → predict 预测",
            "p": "预测连续数字用 LinearRegression（看 MSE / R²）；预测分类标签用 LogisticRegression 或 KNeighborsClassifier（看 accuracy_score）。统一套路：model.fit(X_train, y_train) 学规律 → y_pred = model.predict(X_test) 答题 → 用 metrics 对答案。"
          }
        ],
        "syntax": "from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LinearRegression, LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score, mean_squared_error, r2_score\n\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\nscaler = StandardScaler()\nX_tr_s = scaler.fit_transform(X_tr)   # 训练集 fit_transform\nX_te_s = scaler.transform(X_te)       # 测试集只用 transform！\n\nclf = LogisticRegression()            # 或 KNeighborsClassifier(n_neighbors=3)\nclf.fit(X_tr_s, y_tr)\nacc = accuracy_score(y_te, clf.predict(X_te_s))",
        "example": "import numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LinearRegression, LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score, mean_squared_error, r2_score\n\n# 1) 类别特征 One-Hot 编码\ndf_cat = pd.DataFrame({\"Dept\": [\"IT\", \"HR\", \"IT\", \"Sales\"]})\nprint(\"One-Hot 编码:\\n\", pd.get_dummies(df_cat[[\"Dept\"]], dtype=int))\n\n# 2) 回归任务：LinearRegression + MSE / R2\nX_reg = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])\ny_reg = np.array([2.1, 3.9, 6.2, 8.0, 10.1, 11.8, 14.1, 16.0])\nXr_tr, Xr_te, yr_tr, yr_te = train_test_split(X_reg, y_reg, test_size=0.25, random_state=42)\nreg = LinearRegression().fit(Xr_tr, yr_tr)\nyr_pred = reg.predict(Xr_te)\nprint(f\"\\n回归 MSE = {mean_squared_error(yr_te, yr_pred):.4f}, R2 = {r2_score(yr_te, yr_pred):.4f}\")\n\n# 3) 分类任务：StandardScaler + LogisticRegression / KNN + Accuracy\nX_clf = np.array([\n    [1, 40], [2, 45], [2, 50], [3, 55], [3, 48], [4, 52],\n    [6, 80], [7, 85], [8, 90], [8, 88], [9, 95], [10, 92]\n])\ny_clf = np.array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1])\nXc_tr, Xc_te, yc_tr, yc_te = train_test_split(X_clf, y_clf, test_size=0.25, random_state=42)\n\nscaler = StandardScaler()\nXc_tr_s = scaler.fit_transform(Xc_tr)\nXc_te_s = scaler.transform(Xc_te)\n\nlog_clf = LogisticRegression().fit(Xc_tr_s, yc_tr)\nknn_clf = KNeighborsClassifier(n_neighbors=3).fit(Xc_tr_s, yc_tr)\nprint(\"Logistic Accuracy:\", accuracy_score(yc_te, log_clf.predict(Xc_te_s)))\nprint(\"KNN Accuracy:\", accuracy_score(yc_te, knn_clf.predict(Xc_te_s)))",
        "walkthrough": [
          {
            "line": "pd.get_dummies(df_cat[[\"Dept\"]], dtype=int)",
            "note": "将文本类别列转为 0/1 数值列，供机器学习模型读取。"
          },
          {
            "line": "train_test_split(X_reg, y_reg, test_size=0.25, random_state=42)",
            "note": "按 75%/25% 切分训练集和测试集，固定 random_state 保证结果可复现。"
          },
          {
            "line": "mean_squared_error(yr_te, yr_pred) 与 r2_score(yr_te, yr_pred)",
            "note": "评估线性回归误差（MSE 接近 0）与解释力（R² 接近 1）。"
          },
          {
            "line": "Xc_tr_s = scaler.fit_transform(Xc_tr); Xc_te_s = scaler.transform(Xc_te)",
            "note": "标准化严格遵循训练集 fit_transform、测试集仅 transform，防止测试集信息泄露。"
          },
          {
            "line": "LogisticRegression().fit(...) 与 KNeighborsClassifier(n_neighbors=3).fit(...)",
            "note": "两种常见分类器遵循相同的 fit / predict 接口，并用 accuracy_score 评估测试集准确率。"
          }
        ],
        "practice": {
          "prompt": "使用 pandas 创建 df = pd.DataFrame({\"Color\": [\"Red\", \"Blue\", \"Red\"]})，对 \"Color\" 列做 0/1 整数 One-Hot 编码存入 X_enc；再定义 y_true = [1, 0, 1, 0] 与 y_pred = [1, 1, 1, 0]，计算分类准确率存入 acc，最后打印。",
          "starter": "# Write your complete code below (import pandas, encode X_enc, compute acc, and print)\n",
          "solution": "# Step 1: Import pandas and create DataFrame\nimport pandas as pd\ndf = pd.DataFrame({\"Color\": [\"Red\", \"Blue\", \"Red\"]})\n\n# Step 2: One-Hot encode the Color column as integers (0/1)\nX_enc = pd.get_dummies(df[[\"Color\"]], dtype=int)\n\n# Step 3: Define true labels and predicted labels\ny_true = [1, 0, 1, 0]\ny_pred = [1, 1, 1, 0]\n\n# Step 4: Calculate accuracy step by step\ncorrect = 0\nfor i in range(len(y_true)):\n    if y_true[i] == y_pred[i]:\n        correct = correct + 1\nacc = correct / len(y_true)\n\n# Step 5: Print results\nprint(X_enc)\nprint(\"Accuracy:\", acc)",
          "testCode": "assert \"X_enc\" in _ns, \"未找到变量 X_enc，请用 pd.get_dummies(df[['Color']], dtype=int) 生成\"\nassert hasattr(_ns[\"X_enc\"], \"shape\") and _ns[\"X_enc\"].shape == (3, 2), f\"X_enc 形状应为 (3, 2)，实际为 {getattr(_ns['X_enc'], 'shape', None)}\"\nassert \"acc\" in _ns, \"未找到变量 acc，请计算分类准确率并存入 acc\"\nassert abs(float(_ns[\"acc\"]) - 0.75) < 1e-6, f\"acc 应为 0.75（4 个样本对 3 个），实际为 {_ns['acc']!r}\"",
          "enPrompt": "Using pandas, create df = pd.DataFrame({\"Color\": [\"Red\", \"Blue\", \"Red\"]}) and apply One-Hot encoding (integer 0/1) on the \"Color\" column into X_enc. Then define y_true = [1, 0, 1, 0] and y_pred = [1, 1, 1, 0], compute classification accuracy (0 to 1) into acc, and print X_enc and acc.",
          "hint": "One-Hot 编码用 pd.get_dummies(df[[\"Color\"]], dtype=int)；准确率 = 预测正确的个数 / 总样本数。"
        },
        "extraPractices": [
          {
            "label": "考场实战",
            "enPrompt": "An academic advising team collected 16 student records with two differently scaled features — weekly study hours and attendance percentage (X) — along with pass/fail outcomes (y: 1 = pass, 0 = fail). Build an end-to-end scikit-learn classification workflow: hold out 25% of the records for testing (random_state=42), standardize the features using training-set statistics only (preventing test data leakage), train a binary classifier, and store the test-set accuracy (between 0 and 1) in acc. Print acc.",
            "prompt": "某教学团队收集了下方 16 条学生记录，特征 X 为量纲不同的两列（每周学习小时数、出勤率百分比），标签 y 表示是否通过考试（1 通过，0 未通过）。请使用 scikit-learn 完成端到端二分类建模：按 75%/25% 切分训练集与测试集（固定 random_state=42），在避免测试集信息泄露的前提下对特征做标准化，训练一个分类模型并计算测试集准确率存入 acc，最后打印 acc。",
            "starter": "import numpy as np\n\nX = np.array([\n    [1, 40], [2, 42], [2, 48], [3, 50], [3, 55], [4, 52], [4, 58], [5, 55],\n    [6, 80], [7, 82], [7, 86], [8, 88], [8, 90], [9, 92], [9, 95], [10, 96]\n])\ny = np.array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1])\n\n# Write your complete code below\n",
            "hint": "用 train_test_split(X, y, test_size=0.25, random_state=42) 切分；创建 StandardScaler()，训练集用 fit_transform(X_train)，测试集只用 transform(X_test)；分类器可选 LogisticRegression() 或 KNeighborsClassifier(n_neighbors=3)；评估用 accuracy_score(y_test, y_pred)。",
            "solution": "import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\n\nX = np.array([\n    [1, 40], [2, 42], [2, 48], [3, 50], [3, 55], [4, 52], [4, 58], [5, 55],\n    [6, 80], [7, 82], [7, 86], [8, 88], [8, 90], [9, 92], [9, 95], [10, 96]\n])\ny = np.array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1])\n\n# Step 1: Split data into train and test sets\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\n\n# Step 2: Fit scaler on training set only, then transform test set\nscaler = StandardScaler()\nX_train_s = scaler.fit_transform(X_train)\nX_test_s = scaler.transform(X_test)\n\n# Step 3: Train classifier and predict\nclf = LogisticRegression()\nclf.fit(X_train_s, y_train)\ny_pred = clf.predict(X_test_s)\n\n# Step 4: Evaluate accuracy\nacc = accuracy_score(y_test, y_pred)\nprint(\"Test Accuracy:\", acc)",
            "testCode": "assert \"sklearn\" in __user_code__, \"请使用 scikit-learn 完成划分、建模与评估\"\n_acc_val = _ns.get(\"acc\")\nif _acc_val is None:\n    _cands = [v for k, v in _ns.items() if isinstance(v, (int, float)) and not isinstance(v, bool) and 0.75 <= float(v) <= 1.0]\n    assert _cands, \"未找到测试集准确率变量 acc（范围 0~1），请计算并存入 acc\"\n    _acc_val = _cands[0]\n    _notes.append(\"分类流程与准确率计算正确！考试时建议按题干将准确率存入变量 acc。\")\nassert 0.75 <= float(_acc_val) <= 1.0, f\"测试集准确率 acc 应在 0.75~1.0 之间，实际为 {_acc_val!r}\"\nif \"Scaler\" not in __user_code__ and \"scale\" not in __user_code__.lower():\n    _notes.append(\"模型已通过测试！遇到量纲差异较大的特征时，建议搭配 StandardScaler（训练集 fit_transform、测试集 transform）。\")\nelif \"fit_transform\" in __user_code__ and \".transform(\" not in __user_code__ and \"Pipeline\" not in __user_code__:\n    _notes.append(\"提醒：标准化时测试集应调用 scaler.transform(X_test)，避免再次 fit_transform 造成数据泄露。\")"
          }
        ]
      }
    ]
  }
];

const COURSE_WEEKS = [...WEEKS_PART1, ...WEEKS_PART2];
