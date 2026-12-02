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
            "h": "Lambda 匿名函数",
            "tag": "内置语法",
            "p": "定义：`lambda 参数: 表达式` 用于编写单行匿名函数，等价于仅含一行 `return 表达式` 的 `def` 函数，可直接作为参数传入高阶函数。\n对象：常搭配 `map`、`filter`、`reduce`、`sorted` 等高阶函数，处理列表、元组、字典 `.items()` 等可迭代对象。\n机制：调用高阶函数时无需提前定义变量，外层函数会自动遍历序列，依次将每个元素（如 `x`、键值元组 `kv` 或累积对 `(acc, x)`）传入 `lambda` 的形参并计算冒号右侧的表达式。"
          },
          {
            "h": "map / filter / zip 序列处理",
            "tag": "Python 内置",
            "p": "映射：`map(fn, seq)` 逐项将元素传入 `fn` 计算新值（传入双列表时按同位置并行传入两个参数），不修改原序列。\n筛选：`filter(fn, seq)` 逐项将元素传入 `fn` 判断，仅保留返回 `True` 的原始元素，不修改原序列。\n配对：`zip(seq1, seq2)` 按索引位置一对一组合为元组，若两序列长度不同则按较短序列自动截断。\n返回：三者均返回惰性迭代器（直接打印仅显示对象信息），需外层包裹 `list(...)` 展开为新列表，或对 `zip(...)` / `filter(..., d.items())` 包裹 `dict(...)` 生成新字典。"
          },
          {
            "h": "reduce 累积合并",
            "tag": "from functools import reduce",
            "p": "作用：`reduce(fn, seq)` 将序列中全部元素按同一规则逐步合并为单个汇总值（如连乘、累加）。\n机制：无初始值时，先取前两项 `(a, b)` 传入 `fn` 得到中间结果，再将该结果与第 3 项配对传入 `fn`，依次向右迭代直至仅剩 1 个结果。\n初值：传入第 3 参数 `init`（如 `reduce(fn, seq, 0)`）时，第一步改为用 `(init, 首元素)` 起算，且能安全处理空序列。"
          }
        ],
        "syntax": "from functools import reduce\n\n# lambda x: x * 2 等价于 def f(x): return x * 2（外层函数自动喂入 x）\nlist(map(lambda x: x * 2, [1, 2, 3]))                     # 对单列表加工 -> 返回新列表 [2, 4, 6]\nlist(map(lambda a, b: (a + b) / 2, [70, 90], [80, 96]))   # 双列表并行喂入 a, b -> [75.0, 93.0]\nlist(filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))          # 只保留返回 True 的 x -> [2, 4]\ndict(zip([\"a\", \"b\"], [10, 20]))                           # 按位配对转新字典 -> {\"a\": 10, \"b\": 20}\nreduce(lambda acc, x: acc + x, [10, 20, 30], 0)           # 每次喂入 (累计acc, 当前x) -> 单个结果 60\ndict(filter(lambda kv: kv[1] >= 80, {\"A\": 75, \"B\": 90}.items()))  # items() 喂入 (键, 值) 给 kv",
        "example": "# --- 块 1：map、filter 与 reduce 基础用法 ---\nfrom functools import reduce                              # reduce 不是内置函数，必须先导入\n\nnums = [1, 2, 3, 4, 5]                                    # 准备原始整数列表（后续操作均不改动它）\ndoubled = list(map(lambda x: x * 2, nums))                # map 逐个把 nums 元素喂给 x，乘 2 后用 list() 展开\nevens = list(filter(lambda x: x % 2 == 0, nums))          # filter 仅保留条件为 True 的偶数，转成新列表\nprod = reduce(lambda a, b: a * b, nums)                   # 无初始值：从左到右两两相乘 1*2*3*4*5 = 120\nsum_with_init = reduce(lambda acc, x: acc + x, nums, 100) # 初始值 acc=100，再依次加上每个元素得 115\nprint(\"map 乘2:\", doubled, \"| filter 偶数:\", evens)\nprint(\"reduce 乘积:\", prod, \"| 带初始值 100 求和:\", sum_with_init)\n\n# --- 块 2：zip 按位配对并转为字典 ---\nkeys = [1, 3, 5]                                          # 长度 3 的键列表\nvals = [11, 22, 33, 44]                                   # 长度 4 的值列表（多出 1 项）\npaired = dict(zip(keys, vals))                            # zip 一一配对（按较短的 keys 截断，44 被忽略），dict() 转字典\nprint(\"zip 转字典:\", paired)\n\n# --- 块 3：双序列 map + 字典按值 filter 流水线 ---\nnames = [\"Amy\", \"Bob\", \"Cat\"]                             # 学生姓名列表\nmid = [72, 88, 65]                                        # 期中成绩列表\nfinal = [84, 92, 75]                                      # 期末成绩列表\navgs = list(map(lambda m, f: (m + f) / 2, mid, final))    # 同时从 mid 和 final 取同位元素喂给 m, f 算均分\nscore_map = dict(zip(names, avgs))                        # 将姓名与均分配对，生成字典 {\"Amy\": 78.0, ...}\nhigh = dict(filter(lambda kv: kv[1] >= 80, score_map.items()))  # items() 每次喂入 (姓名, 均分) 给 kv，筛出 >=80 后转字典\nprint(\"均分字典:\", score_map, \"| 高分筛选:\", high)",
        "walkthrough": [
          {
            "line": "from functools import reduce",
            "note": "map / filter / zip 是内置函数，唯独 reduce 必须从 functools 模块显式导入。"
          },
          {
            "line": "doubled = list(map(lambda x: x * 2, nums))",
            "note": "map 把 nums 的每项自动喂给 x 计算 x * 2，外层 list() 把迭代器展开为新列表 [2, 4, 6, 8, 10]。"
          },
          {
            "line": "evens = list(filter(lambda x: x % 2 == 0, nums))",
            "note": "filter 保留判断为 True 的元素，转成新列表 [2, 4]，原列表 nums 保持不变。"
          },
          {
            "line": "reduce(lambda acc, x: acc + x, nums, 100)",
            "note": "从初始值 acc=100 开始依次累加每个元素 x，返回单个结果 115；不传初始值时默认以首元素起算。"
          },
          {
            "line": "paired = dict(zip(keys, vals))",
            "note": "将两个列表按位置配对并转为字典 {1: 11, 3: 22, 5: 33}；较长列表末尾多余的 44 自动截断。"
          },
          {
            "line": "list(map(lambda m, f: (m + f) / 2, mid, final))",
            "note": "向 map 同时传入两个等长列表，lambda 接收对应位置的一对参数 (m, f) 计算均分。"
          },
          {
            "line": "dict(filter(lambda kv: kv[1] >= 80, score_map.items()))",
            "note": "score_map.items() 提供 (键, 值) 元组，filter 按值 kv[1] >= 80 筛选，再用 dict() 还原为新字典。"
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
            "h": "sorted() 基础排序与返回值",
            "tag": "Python 内置",
            "p": "作用：`sorted(iterable)` 将序列中的全部元素按默认升序（从小到大）排列。\n对象：适用于列表、元组、集合以及字典的 `d.items()` 等可迭代对象。\n返回：始终返回排序后的新列表，不修改原数据（对比：`list.sort()` 会原地修改列表且返回 `None`）。\n机制：当元素为纯数值或字符串时，`sorted()` 直接按数值大小或字典序两两比较并重排。"
          },
          {
            "h": "key=lambda 自定义比较依据",
            "tag": "自定义规则",
            "p": "场景：当元素是元组 `(\"A\", 29.9)`、字典或对象时，直接比较整条记录往往不合需求，需通过 `key=lambda` 指定排序依据。\n机制：`sorted()` 依次遍历每个元素并传入 `lambda` 的形参 `x`，计算冒号右侧表达式得到该元素的比较键值，再按这些键值排序并输出对应的原始元素。\n示例：`key=lambda x: x[1]` 按元组第 2 项排序，`key=lambda o: o[\"qty\"] * o[\"unit\"]` 可按实时计算的结果排序。"
          },
          {
            "h": "降序、多级排序与 max / min",
            "tag": "常用扩展",
            "p": "降序：`sorted()` 默认升序；传入 `reverse=True` 即可反转为从大到小降序排列。\n多级排序：当主键可能相同时，可在 `key` 中返回元组（如 `key=lambda x: (-x[1], x[0])`）：先比较第 1 项（数值加负号实现降序），同值时再按第 2 项升序打破平局。\n极值：内置函数 `max()` 与 `min()` 采用完全相同的 `key=lambda` 比较机制，直接返回最大值或最小值对应的整条原始记录，无需先完整排序。"
          }
        ],
        "syntax": "# 内置函数，无需 import；sorted() 返回新列表（不改原数据），list.sort() 原地修改返回 None\nstudents = [(\"Dan\", 88), (\"Amy\", 95), (\"Bob\", 88), (\"Cat\", 95)]\nsorted(students, key=lambda x: x[1], reverse=True)    # 自动把每个元组喂给 x，按 x[1] 分数降序\nsorted(students, key=lambda x: (-x[1], x[0]))         # 多级排序：分数降序（-x[1]），同分姓名升序（x[0]）\n\nmax(students, key=lambda x: x[1])                     # 直接返回分数最高的整条元组\nmin(students, key=lambda x: x[1])                     # 直接返回分数最低的整条元组\n\norders = [{\"id\": \"O1\", \"qty\": 3, \"unit\": 20}]\nsorted(orders, key=lambda o: o[\"qty\"] * o[\"unit\"], reverse=True)  # 按动态计算的总额降序",
        "example": "# --- 块 1：字典按值降序排名 ---\nscores = {\"Amy\": 82, \"Bob\": 95, \"Cat\": 78, \"Dan\": 91}             # 原始字典（排序不改变原字典）\nranked_dict = sorted(scores.items(), key=lambda kv: kv[1], reverse=True)  # items() 喂入 (姓名, 分数) 给 kv，按 kv[1] 降序返回新列表\nfor name, sc in ranked_dict:                                      # 依次解包排好序的 (姓名, 分数) 元组\n    print(f\"{name}: {sc}\")\n\n# --- 块 2：元组列表多级排序（分数降序、同分姓名升序） ---\nrecords = [(\"Dan\", 88), (\"Amy\", 95), (\"Bob\", 88), (\"Cat\", 95)]     # 含同分记录的 (姓名, 分数) 列表\nmulti_ranked = sorted(records, key=lambda x: (-x[1], x[0]))       # 先比 -x[1]（分数高在前），同分再比 x[0]（字母序在前）\nprint(\"多级排序:\", multi_ranked)\n\n# --- 块 3：字典列表按计算字段排序与 max / min(key=...) ---\nitems = [                                                         # 商品字典列表\n    {\"name\": \"Pen\", \"qty\": 10, \"unit\": 2.5},\n    {\"name\": \"Book\", \"qty\": 2, \"unit\": 40.0},\n    {\"name\": \"Lamp\", \"qty\": 1, \"unit\": 55.0}\n]\nby_val = sorted(items, key=lambda d: d[\"qty\"] * d[\"unit\"], reverse=True)  # 把每个字典喂给 d，按 qty*unit 总额降序\nbest_item = max(items, key=lambda d: d[\"qty\"] * d[\"unit\"])        # 直接返回总额最大的整条商品字典\ncheapest = min(items, key=lambda d: d[\"unit\"])                    # 直接返回单价最低的整条商品字典\nprint(\"按总额降序:\", [d[\"name\"] for d in by_val])\nprint(\"总额最高:\", best_item[\"name\"], \"| 单价最低:\", cheapest[\"name\"])",
        "walkthrough": [
          {
            "line": "sorted(scores.items(), key=lambda kv: kv[1], reverse=True)",
            "note": "scores.items() 提供 (姓名, 分数) 元组序列，sorted 自动把每项喂给 kv，按分数 kv[1] 降序生成新列表。"
          },
          {
            "line": "sorted(records, key=lambda x: (-x[1], x[0]))",
            "note": "元组第一项 -x[1] 让分数降序，同分时自动比较第二项 x[0] 让姓名升序（Amy 在 Cat 前，Bob 在 Dan 前）。"
          },
          {
            "line": "sorted(items, key=lambda d: d[\"qty\"] * d[\"unit\"], reverse=True)",
            "note": "key 函数既可直接取字段，也可实时计算总额作为排序依据，返回排序后的新字典列表。"
          },
          {
            "line": "max(items, key=lambda d: d[\"qty\"] * d[\"unit\"])",
            "note": "直接返回总额最大的那条原始字典记录，min(..., key=...) 同理。"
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
            "h": "什么是 OOP（面向对象编程）？",
            "tag": "先看定义",
            "p": "OOP = Object-Oriented Programming（面向对象编程）：以前我们把数据和函数分开写，OOP 则用 `class` 把「一组相关数据」和「专门操作这些数据的函数」打包到一起。\n看下面代码中的对应关系：\n• 类 (`class`)：`class EditorReview:` 定义出来的模板，规定每条审稿记录有哪些数据、能做什么操作。\n• 实例 / 对象：`r = EditorReview(\"Editor1\", 5, \"Clear\")` 创建出来的具体变量 `r` 就是一个实例（如果再创建 `r2 = EditorReview(...)`，`r` 和 `r2` 就是两个互不干扰的实例）。\n• 属性 & 方法：绑在 `r` 身上的数据叫属性（`r.editor_name`、`r.score`）；写在 `class` 里面的函数叫方法（`get_score`、`set_score`）。"
          },
          {
            "h": "class 里最核心的两个东西：__init__ 和 self",
            "tag": "内置语法",
            "p": "`__init__(self, ...)` 是初始化函数：每当你执行 `r = EditorReview(\"Editor1\", 5, \"Clear\")`，Python 会自动跑一遍 `__init__`，把你传进去的 3 个值分别存到 `self.editor_name`、`self.score`、`self.comment` 里。\n`self` 代表「当前这个实例自己」（也就是外面的 `r`）：在 `class` 内部，无论读取还是修改属性都要写 `self.score`。\n调用时不写 `self`：定义方法时括号第一位必须写 `self`（如 `def set_score(self, new_score):`），但外面调用写 `r.set_score(3)`——Python 会自动把 `r` 传给 `self`。"
          },
          {
            "h": "类里面的函数（方法）与 __str__ 打印格式",
            "tag": "内置语法",
            "p": "读取/判断方法：像 `get_score(self)`、`is_positive(self)` 直接读取 `self.score` 并 `return` 结果，不改动 `r`。\n带校验的修改方法：像 `set_score(self, new_score)` 先用 `if 1 <= new_score <= 5:` 检查，合法才改 `self.score = new_score` 并返回 `True`，非法则不改原值并返回 `False`。\n`__str__(self)` 控制 `print(r)` 显示什么：不写的话 `print(r)` 只会打印一串内存地址；写了 `__str__` 就必须用 `return` 返回字符串（绝不能在里面写 `print()`，否则会报 `TypeError`）。"
          }
        ],
        "syntax": "# 面向对象属于 Python 内置语法，无需 import\nclass EditorReview:\n    def __init__(self, editor_name, score, comment):  # 创建对象时自动运行\n        self.editor_name = editor_name                # 挂载到当前对象 self 上的实例属性\n        self.score = score\n        self.comment = comment\n\n    def get_score(self):                              # 查询方法：不修改对象，返回当前分数\n        return self.score\n\n    def set_score(self, new_score):                   # 改值方法：先校验范围，合法才原地修改 self.score\n        if 1 <= new_score <= 5:\n            self.score = new_score\n            return True\n        return False\n\n    def __str__(self):                                # print(r) 自动触发，必须 return 字符串\n        return f\"{self.editor_name}: {self.score} - {self.comment}\"\n\nr = EditorReview(\"Editor1\", 5, \"Clear\")               # 调用时不要传 self！Python 自动传入 r",
        "example": "# --- 块 1：定义 EditorReview 类（属性、校验方法与 __str__） ---\nclass EditorReview:                                   # 定义审稿意见类（图纸）\n    def __init__(self, editor_name, score, comment):  # 构造函数：调用 EditorReview(...) 时自动执行\n        self.editor_name = editor_name                # 将编辑姓名绑定为当前对象的实例属性\n        self.score = score                            # 将评分绑定为实例属性\n        self.comment = comment                        # 将评语绑定为实例属性\n\n    def get_score(self):                              # 取值方法：读取 self.score 并返回\n        return self.score\n\n    def set_score(self, new_score):                   # 改值方法：校验合法性后再原地更新 self.score\n        if 1 <= new_score <= 5:                       # 仅允许 1 到 5 之间的分数\n            self.score = new_score                    # 合法：原地修改对象属性\n            return True                               # 返回 True 表示修改成功\n        return False                                  # 非法：不改原值，返回 False\n\n    def is_positive(self):                            # 业务判断方法：返回布尔值 True/False\n        return self.score >= 4\n\n    def __str__(self):                                # 定义对象的字符串表示，print(r) 时自动调用\n        return f\"{self.editor_name}: {self.score} - {self.comment}\"  # 必须 return 字符串\n\nprint(\"类已定义完成:\", EditorReview.__name__)\n\n# --- 块 2：创建对象并调用查询方法与 __str__ ---\nr = EditorReview(\"Editor1\", 5, \"Clear and accurate\")  # 自动调用 __init__，Python 自动把 r 传给 self\nprint(\"直接打印对象:\", r)                             # 自动调用 r.__str__() 得到格式化字符串\nprint(\"是否好评:\", r.is_positive(), \"| 当前分:\", r.get_score())  # 调用方法时不传 self\n\n# --- 块 3：测试非法与合法改分（观察原地修改效果） ---\nok_bad = r.set_score(9)                               # 9 超出 1~5，拒绝修改并返回 False\nok_good = r.set_score(3)                              # 3 合法，原地把 r.score 改为 3 并返回 True\nprint(\"改分为 9（非法）:\", ok_bad, \"| 改分为 3（合法）:\", ok_good)\nprint(\"更新后的对象:\", r)                             # 再次打印可见分数已变为 3",
        "walkthrough": [
          {
            "line": "def __init__(self, editor_name, score, comment):",
            "note": "构造函数接收 3 个外部实参并保存到 self 上；调用 EditorReview(...) 时会自动运行，且无需传入 self。"
          },
          {
            "line": "def set_score(self, new_score): if 1 <= new_score <= 5:",
            "note": "改值方法先校验范围：传入 9 会被拒绝并返回 False，原分数保持不变；传入 3 才原地修改 self.score。"
          },
          {
            "line": "def is_positive(self): return self.score >= 4",
            "note": "实例方法读取当前对象的 self.score，直接返回布尔值 True 或 False。"
          },
          {
            "line": "def __str__(self): return f\"{self.editor_name}: {self.score} - {self.comment}\"",
            "note": "执行 print(r) 时自动调用 __str__；内部必须用 return 返回字符串，不可写成 print()。"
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
            "h": "类变量（大家共用）vs 实例属性（各管各的）",
            "tag": "内置语法",
            "p": "类变量：直接写在 `class Article:` 里面、`def` 外面（如 `total_articles = 0`），所有创建出来的文章对象 `a1`、`a2` 共用这一份数据。\n实例属性：写在 `__init__` 里的 `self.title`、`self.reviews`，`a1` 和 `a2` 各自独立保存一份，互不影响。\n修改计数器必须写类名：每次创建新文章要写 `Article.total_articles += 1`；不要写 `self.total_articles += 1`（那样只会给单个对象自己建个同名变量，不会加到全局计数器上）。"
          },
          {
            "h": "双类协作：一个 class 的列表里装另一个 class 的对象",
            "tag": "期末 Q1 高频",
            "p": "看下面代码：我们定义了两个 `class`——`Review`（单条审稿意见）和 `Article`（一篇文章）。\n在 `Article` 的 `__init__` 里建一个空列表 `self.reviews = []`，再用 `a1.add_review(Review(\"Ed1\", 5))` 把一个个 `Review` 对象存进去。\n遍历这个列表 `for rev in self.reviews:` 时，每次取出的 `rev` 就是一个 `Review` 对象，所以可以直接写 `rev.score` 取分数、`rev.editor` 取编辑名，或者 `print(rev)` 打印它。"
          },
          {
            "h": "空列表防除零 & 一次返回两个值",
            "tag": "考试细节",
            "p": "如果文章 `a2` 还没收到任何审稿（`self.reviews` 为空），直接算平均分 `sum(...) / len(self.reviews)` 会除以 0 报错（`ZeroDivisionError`），所以先加一行 `if not self.reviews: return False, 0.0`。\n`return (avg >= 3), avg` 会把两个值打包成 `(bool, float)` 元组一起返回。\n外面调用时直接写 `ready, avg = a1.evaluate()`，就能把返回的两个结果拆给 `ready` 和 `avg`。"
          }
        ],
        "syntax": "# 无需 import；区分共享类变量与对象独有实例属性\nclass Article:\n    total_articles = 0              # 类变量：所有 Article 实例共享\n\n    def __init__(self, title):\n        self.title = title          # 实例属性：每篇文章独有\n        self.reviews = []           # 组合：存放多个 Review 对象的列表\n        Article.total_articles += 1 # 必须通过类名自增，切忌写 self.total_articles += 1\n\n    def add_review(self, rev):      # 原地向当前文章的 reviews 列表追加对象\n        self.reviews.append(rev)\n\n    def evaluate(self):\n        if not self.reviews:        # 空列表保护，防止除零 ZeroDivisionError\n            return False, 0.0\n        avg = sum(r.score for r in self.reviews) / len(self.reviews)\n        return (avg >= 3), avg      # 返回 (bool, float) 元组供外部分别接收",
        "example": "# --- 块 1：定义条目类 Review 与容器类 Article（类变量 + 组合） ---\nclass Review:                                         # 内层条目类：表示一条审稿记录\n    def __init__(self, editor, score):                # 保存每条记录独有的编辑名与分数\n        self.editor = editor\n        self.score = score\n\n    def __str__(self):                                # print(rev) 时自动输出可读文本\n        return f\"{self.editor}: {self.score}\"\n\nclass Article:                                        # 外层容器类：管理一篇文章及其全部审稿意见\n    publisher = \"CityU Daily\"                         # 类变量：所有文章对象共享\n    total_articles = 0                                # 类变量：统计一共创建了多少篇文章\n\n    def __init__(self, title):\n        self.title = title                            # 实例属性：当前文章标题\n        self.reviews = []                             # 组合关系：存放 Review 对象的列表（每篇独立）\n        Article.total_articles += 1                   # 通过类名累加共享计数器\n\n    def add_review(self, rev):                        # 原地向 self.reviews 追加一个 Review 对象\n        self.reviews.append(rev)\n\n    def high_editors(self, min_score):                # 遍历对象列表，返回分数达标的编辑名新列表\n        return [r.editor for r in self.reviews if r.score >= min_score]\n\n    def evaluate(self):                               # 计算均分并返回 (是否可发布, 均分) 元组\n        if not self.reviews:                          # 空列表保护，避免除以 0 报错\n            return False, 0.0\n        avg = sum(r.score for r in self.reviews) / len(self.reviews)\n        return (avg >= 3), avg\n\nprint(\"默认出版社:\", Article.publisher, \"| 初始文章数:\", Article.total_articles)\n\n# --- 块 2：创建文章对象并向列表添加 Review 对象 ---\na1 = Article(\"AI News\")                               # total_articles 由 0 变为 1\na2 = Article(\"Campus Tech\")                           # total_articles 由 1 变为 2\na1.add_review(Review(\"Ed1\", 5))                       # 向 a1.reviews 追加第 1 个 Review 对象\na1.add_review(Review(\"Ed2\", 4))                       # 向 a1.reviews 追加第 2 个 Review 对象\na1.add_review(Review(\"Ed3\", 2))                       # 向 a1.reviews 追加第 3 个 Review 对象\nprint(\"总文章数:\", Article.total_articles, \"| a1 审稿数:\", len(a1.reviews), \"| a2 审稿数:\", len(a2.reviews))\n\n# --- 块 3：调用评估与筛选方法，并遍历对象列表 ---\nready, avg = a1.evaluate()                            # 解包返回的 (bool, float) 元组\nempty_ready, empty_avg = a2.evaluate()                # 测试空列表防除零分支\nprint(f\"{a1.title} -> 均分: {avg:.2f}, 可发布: {ready}, 高分编辑: {a1.high_editors(4)}\")\nprint(f\"{a2.title}（无审稿）-> 均分: {empty_avg:.2f}, 可发布: {empty_ready}\")\nfor rev in a1.reviews:                                # 依次取出每个 Review 对象并触发 __str__\n    print(\" -\", rev)",
        "walkthrough": [
          {
            "line": "Article.total_articles += 1",
            "note": "通过类名递增共享类变量；创建 a1、a2 两个对象后，Article.total_articles 变为 2。"
          },
          {
            "line": "self.reviews = [] 与 self.reviews.append(rev)",
            "note": "组合模式：每个 Article 对象内部持有一个独立列表，用来存放多个 Review 对象。"
          },
          {
            "line": "[r.editor for r in self.reviews if r.score >= min_score]",
            "note": "遍历对象列表，按每个对象的属性 r.score 筛选并提取编辑名，返回新列表。"
          },
          {
            "line": "if not self.reviews: return False, 0.0",
            "note": "空列表防除零保护：如 a2 尚无审稿记录时安全返回 (False, 0.0)。"
          },
          {
            "line": "ready, avg = a1.evaluate()",
            "note": "直接解包方法返回的 (bool, float) 元组，便于分别格式化输出。"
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
            "h": "什么是继承：class Bus(Vehicle):",
            "tag": "内置语法",
            "p": "已有父类 `class Vehicle:`（里面写好了 `name`、`capacity` 和 `fare()`），现在要写更具体的子类 `Bus`，只需在类名括号里写上父类：`class Bus(Vehicle):`。\n继承的效果：`Bus` 会自动拥有 `Vehicle` 的全部属性和方法，不用重复抄一遍；如果再写 `class Shuttle(Bus):`，`Shuttle` 就会同时继承 `Bus` 和 `Vehicle`。"
          },
          {
            "h": "修改父类方法（重写）与 super() 借用父类代码",
            "tag": "内置语法",
            "p": "重写：如果 `Bus` 的计费规则和 `Vehicle` 不同，就在 `Bus` 里再定义一个同名函数 `def fare(self):`，调用 `bus.fare()` 时就会执行 `Bus` 自己的版本。\n用 `super()` 调用父类版本（注意括号里不传 `self`）：\n• 在 `Bus.__init__` 里写 `super().__init__(name, capacity)`：先让父类帮忙存好 `name` 和 `capacity`，自己只需再补一句 `self.route = route`。\n• 在 `Bus.fare` 里写 `return super().fare() * 1.10`：先借用父类算基础票价，再加 10%（切勿写 `self.fare()`，否则会自己调自己导致无限递归报错）。"
          },
          {
            "h": "不同子类放同一列表 & isinstance() 判断类型",
            "tag": "Python 内置",
            "p": "把 `Vehicle`、`Bus`、`Shuttle` 的对象放进同一个列表 `fleet`，循环写 `v.fare()` 时，Python 会自动按每个对象 `v` 自己所属的 `class` 执行对应的 `fare()`（这在教材中称为“多态”）。\n`isinstance(bus, Vehicle)` 判断对象 `bus` 属不属于 `Vehicle` 或它的子类，返回 `True`；`issubclass(Bus, Vehicle)` 直接判断两个 `class` 之间是不是父子继承关系。"
          }
        ],
        "syntax": "# 内置语法与内置函数，无需 import\nclass Vehicle:\n    def __init__(self, name, capacity):\n        self.name = name\n        self.capacity = capacity\n    def fare(self):\n        return self.capacity * 100\n\nclass Bus(Vehicle):                        # Bus 继承父类 Vehicle\n    def __init__(self, name, capacity, route):\n        super().__init__(name, capacity)   # 调用父类 __init__，复用属性初始化（无需传 self）\n        self.route = route                 # 补充子类独有属性\n    def fare(self):                        # 重写 fare()：先用 super().fare() 算父类票价再加 10%\n        return super().fare() * 1.10\n\nisinstance(bus, Vehicle)                   # True（Bus 对象也属于父类 Vehicle）\nissubclass(Bus, Vehicle)                   # True（判断类之间的继承关系）",
        "example": "# --- 块 1：定义父类 Vehicle 与子类 Bus（super 复用构造与方法） ---\nclass Vehicle:                                        # 定义基类（父类）\n    def __init__(self, name, capacity):               # 初始化名称与载客量\n        self.name = name\n        self.capacity = capacity\n\n    def fare(self):                                   # 父类基础计费规则：载客量 * 100\n        return self.capacity * 100\n\nclass Bus(Vehicle):                                   # 定义子类 Bus，继承自 Vehicle\n    def __init__(self, name, capacity, route):\n        super().__init__(name, capacity)              # 先调用父类构造，复用 name 与 capacity 初始化\n        self.route = route                            # 再添加 Bus 专属属性 route\n\n    def fare(self):                                   # 重写父类 fare() 方法\n        return super().fare() * 1.10                  # 复用 Vehicle.fare() 并加收 10% 维护费\n\nprint(\"Bus 继承自 Vehicle?\", issubclass(Bus, Vehicle))\n\n# --- 块 2：定义二级子类 Shuttle（多层继承） ---\nclass Shuttle(Bus):                                   # 继承自 Bus（自动继承 Bus.__init__）\n    def fare(self):                                   # 再次重写 fare()\n        return super().fare() + 200                   # 调用上一级 Bus.fare() 后再加 200 附加费\n\nprint(\"Shuttle 继承自 Bus?\", issubclass(Shuttle, Bus), \"| 继承自 Vehicle?\", issubclass(Shuttle, Vehicle))\n\n# --- 块 3：构建混合车队，测试多态调用与 isinstance ---\nfleet = [                                             # 将父类与不同子类对象放进同一列表\n    Vehicle(\"Van\", 10),\n    Bus(\"School Bus\", 50, \"R1\"),\n    Shuttle(\"Airport Express\", 30, \"A1\")\n]\nfor v in fleet:                                       # 多态：同一个 v.fare() 自动调用各对象所属类的版本\n    print(f\"{v.name}: fare={v.fare():.1f} | is Bus? {isinstance(v, Bus)} | is Vehicle? {isinstance(v, Vehicle)}\")",
        "walkthrough": [
          {
            "line": "class Bus(Vehicle): ... super().__init__(name, capacity)",
            "note": "Bus 继承 Vehicle，先用 super().__init__ 复用父类初始化 name 和 capacity，再新增专属属性 route。"
          },
          {
            "line": "return super().fare() * 1.10",
            "note": "重写 fare() 时调用父类 Vehicle.fare()（50*100=5000），再乘 1.10 得到 5500.0。"
          },
          {
            "line": "class Shuttle(Bus): ... return super().fare() + 200",
            "note": "多层继承：Shuttle 自动沿用 Bus.__init__，其 super().fare() 先调用 Bus.fare() 得 3300.0，再加 200 得 3500.0。"
          },
          {
            "line": "isinstance(v, Bus) 与 isinstance(v, Vehicle)",
            "note": "isinstance 检查对象是否属于某类或其子类：Shuttle 对象对 Bus 和 Vehicle 均返回 True。"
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
            "h": "什么是 NumPy？它和普通 list 有什么区别？",
            "tag": "import numpy as np",
            "p": "NumPy（Numerical Python）是专门做**批量数字和矩阵计算**的工具库，用前必须先写 `import numpy as np`。\n和普通列表 `list` 最大的区别：列表写 `[1, 2, 3] * 2` 会变成重复两次 `[1, 2, 3, 1, 2, 3]`；而 NumPy 数组写 `np.array([1, 2, 3]) * 2` 直接把每个数字乘 2 得到 `[2, 4, 6]`——加减乘除自动算在每一个数字上，不用写 `for` 循环。\n二维数组（2D array）就像一张「行 × 列」的数字表格，对它写 `for row in A:` 会一行一行往下取。"
          },
          {
            "h": "对照下面块 1：怎么建矩阵、看形状、改形状？",
            "tag": "常用创建",
            "p": "看下面代码里的 4 种建法：`np.array([[1,2],[3,4]])` 把列表变矩阵；`np.zeros((2, 3))` 建 2 行 3 列全 0 矩阵；`np.arange(1, 13)` 生成 1 到 12（不含 13，跟 `range` 一样）；`np.linspace(0, 10, 5)` 在 0~10 之间均匀取 5 个点（含 0 和 10）。\n看形状：`A.shape` 返回 `(行数, 列数)`（如 `(3, 4)`）；`A.ndim` 看几维；`A.dtype` 看里面是整数还是小数。\n改形状：`A = np.arange(1, 13).reshape(-1, 4)` 把 12 个数排成 3 行 4 列（`-1` 让 NumPy 自己算行数）；`A.T` 把行和列互换变成 4 行 3 列（不改原 `A`）。"
          },
          {
            "h": "对照下面块 2–3：怎么从二维矩阵 A 里挑数据？",
            "tag": "二维切片",
            "p": "只记一条规则：方括号里用**一个逗号**分开——`A[选哪些行, 选哪些列]`，行号和列号都从 `0` 开始数。\n• 挑单个数字：`A[1, 2]` = 第 1 行、第 2 列（即第 2 行第 3 个数 `7`）。\n• 切一块连续区域：`A[:, :2]` 逗号前 `:` 表示「所有行」，逗号后 `:2` 表示「第 0、1 列（不含 2）」；`A[1:, 1:3]` 切出中间一块 2×2。\n• 挑不相邻的几行/几列：把行号或列号放进列表，如 `A[[0, 2], :]` 只挑第 0 行和第 2 行。"
          }
        ],
        "syntax": "import numpy as np\nnp.zeros((2, 3)); np.ones((2, 3))     # 传入形状元组，默认生成 float64 数组\nnp.arange(1, 13)                      # 1..12（不含右端点 13）\nnp.linspace(0, 10, 5)                 # [0., 2.5, 5., 7.5, 10.]（含两端点）\n\nA = np.arange(1, 13).reshape(-1, 4)   # 自动推算成 (3, 4) 二维数组\nA.shape, A.ndim, A.dtype              # 返回 (3, 4), 2, int64\nA[1, 2]                               # 单元素索引：第 1 行第 2 列（0-based）\nA[:, :2]                              # 2D 切片 [行范围, 列范围]：所有行的前 2 列\nA[[0, 2], :]                          # 花式索引：挑不连续的第 0 行和第 2 行\nA.T                                   # 转置成 (4, 3)（不改原变量 A）",
        "example": "# --- 块 1：导入 NumPy、创建数组与查看属性 ---\nimport numpy as np                                    # 使用 NumPy 前必须导入（约定别名 np）\n\npts = np.linspace(0, 10, 5)                           # 在 0~10 间等距取 5 个点（含 0 和 10），返回 1D 浮点数组\nz = np.zeros((2, 3))                                  # 创建 2 行 3 列全 0 浮点矩阵\nA = np.arange(1, 13).reshape(-1, 4)                   # 生成 1~12 共 12 个整数，reshape(-1, 4) 自动排成 3x4 矩阵\nprint(\"linspace(0, 10, 5):\", pts)\nprint(\"zeros 形状:\", z.shape, \"| dtype:\", z.dtype)\nprint(\"矩阵 A (3x4):\\n\", A)\nprint(\"shape:\", A.shape, \"| ndim:\", A.ndim, \"| dtype:\", A.dtype)\n\n# --- 块 2：2D 单元素索引 [row, col] 与连续切片 [行范围, 列范围] ---\nval = A[1, 2]                                         # 取第 1 行第 2 列（0-based，即第 2 行第 3 列）-> 7\nleft2 = A[:, :2]                                      # 逗号前 : 全选行，逗号后 :2 选列 0~1（不含 2）\nsub = A[1:, 1:3]                                      # 选第 1 行到末尾、第 1~2 列，得到 2x2 子矩阵\nprint(\"单元素 A[1, 2]:\", val)\nprint(\"前两列 A[:, :2]:\\n\", left2)\nprint(\"中间子矩阵 A[1:, 1:3]:\\n\", sub)\n\n# --- 块 3：花式索引（不连续行列）与矩阵转置 ---\nrows_02 = A[[0, 2], :]                                # 用列表 [0, 2] 挑选不相邻的第 0 行和第 2 行\ncols_13 = A[:, [1, 3]]                                # 用列表 [1, 3] 挑选所有行的第 1 列和第 3 列\nAT = A.T                                              # 行列互换生成转置矩阵 (4, 3)，原矩阵 A 形状仍为 (3, 4)\nprint(\"第 0 和第 2 行 A[[0, 2], :]:\\n\", rows_02)\nprint(\"第 1 和第 3 列 A[:, [1, 3]]:\\n\", cols_13)\nprint(\"转置后形状 A.T.shape:\", AT.shape, \"| 原 A.shape:\", A.shape)",
        "walkthrough": [
          {
            "line": "pts = np.linspace(0, 10, 5)",
            "note": "在 0 到 10 之间均匀取 5 个点（包含 0 和 10），返回 1D 浮点数组。"
          },
          {
            "line": "A = np.arange(1, 13).reshape(-1, 4)",
            "note": "先生成 1~12（不含 13）的一维数组，再通过 reshape(-1, 4) 自动算出 3 行 4 列。"
          },
          {
            "line": "A[1, 2] 与 A[:, :2] / A[1:, 1:3]",
            "note": "逗号前控制行、逗号后控制列（均为 0-based，连续切片不含右端点）；: 表示该维度全选。"
          },
          {
            "line": "A[[0, 2], :] 与 A[:, [1, 3]]",
            "note": "花式索引传入下标列表，可一次挑出不相邻的指定行或指定列，返回新数组。"
          },
          {
            "line": "AT = A.T",
            "note": "返回行列互换后的 (4, 3) 转置视图，不会改变原矩阵 A 的形状。"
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
            "h": "对着 3×4 矩阵 A，一秒分清 axis=0 和 axis=1",
            "tag": "import numpy as np",
            "p": "下面块 1 里的矩阵 `A` 有 **3 行（比如 3 个评委）、4 列（比如 4 个作品）**。\n• 不写 `axis`：`A.mean()` 把 12 个数混在一起，只算出 1 个总平均。\n• `axis=0`（竖着算每列）：`A.mean(axis=0)` 把每一列竖着压成 1 个数，4 列算出 4 个「每列均值」（例如每个作品的平均分）。\n• `axis=1`（横着算每行）：`A.sum(axis=1)` 把每一行横着压成 1 个数，3 行算出 3 个「每行总和」（例如每个评委打的总分）。可以点下面的交互演示直观对比。"
          },
          {
            "h": "按条件挑数字 & 统计满足条件的个数",
            "tag": "条件筛选",
            "p": "写 `A >= 3` 时，NumPy 会逐格检查这 12 个数字，得到一张 3×4 的 `True / False` 表；把它套进 `A[...]` 就会把所有 `True` 位置的数字挑出来。\n多条件写法（必考易错）：不能写 `and / or / not`，必须换成 `&`（且）、`|`（或）、`~`（非），而且每个条件都要用小括号包起来，如 `A[(A >= 3) & (A <= 4)]`。\n数个数技巧：计算时 `True` 当 `1`、`False` 当 `0`，所以 `(B == 100).sum(axis=1)` 直接算出每一行有几个 100。"
          },
          {
            "h": "np.where 的两种用法（换值 vs 找坐标）+ all / any",
            "tag": "考试高频",
            "p": "3 个参数 = 按条件批量换值：`B = np.where(A >= col_m, 100, 0)` 会把 `A` 的每一列跟它对应的列均值 `col_m` 比较，达标的变成 `100`，没达标的变成 `0`，生成新矩阵 `B`（不改原 `A`）。\n1 个参数 = 只找坐标不换值：`r_idx, c_idx = np.where(A == 5)` 返回所有等于 5 的行号数组和列号数组。\n整行判断：`np.all(A >= 3, axis=1)` 检查每一行是不是全部数字都 >= 3；`np.any(A == 5, axis=1)` 检查每一行是不是至少有一个 5。"
          }
        ],
        "syntax": "import numpy as np\ncol_means = A.mean(axis=0)             # 竖着压缩每列 -> 长度等于列数的 1D 数组\nrow_sums  = A.sum(axis=1)              # 横着压缩每行 -> 长度等于行数的 1D 数组\nmid_vals  = A[(A >= 3) & (A <= 4)]     # 多条件布尔筛选：用 & / | / ~，每个条件必须加括号 ()\nnot_zero  = A[~(A == 0)]               # 取反筛选，返回 1D 新数组\nB = np.where(A >= col_means, 100, 0)   # 三参数 np.where：条件替换，返回同形状新数组\nrows, cols = np.where(A == 5)          # 单参数 np.where：只查找满足条件的坐标 (行下标, 列下标)\nnp.all(A >= 3, axis=1)                 # 每行是否全部 >= 3 -> 1D 布尔数组\nnp.any(A == 5, axis=1)                 # 每行是否至少有一个 == 5 -> 1D 布尔数组",
        "example": "# --- 块 1：构建 2D 矩阵并对比 axis=0（每列）与 axis=1（每行） ---\nimport numpy as np                                    # 导入 NumPy\n\nA = np.array([                                        # 创建 3 行 4 列的二维评分矩阵\n    [4, 3, 5, 2],\n    [3, 4, 3, 2],\n    [5, 4, 4, 5]\n])\ncol_m = A.mean(axis=0)                                # axis=0 竖着压缩每列 -> 得到 4 个列均值\nrow_s = A.sum(axis=1)                                 # axis=1 横着压缩每行 -> 得到 3 个行总和\nprint(\"每列均值 (axis=0):\", np.round(col_m, 2))\nprint(\"每行总和 (axis=1):\", row_s)\n\n# --- 块 2：布尔掩码筛选（& / ~ 加括号）与单参数 np.where 找坐标 ---\nbetween = A[(A >= 3) & (A <= 4)]                      # 多条件用 & 且各自加 ()，抠出所有 3~4 之间的元素成 1D 数组\nnot_two = A[~(A == 2)]                                # ~ 取反，保留所有不等于 2 的元素成 1D 数组\nr_idx, c_idx = np.where(A == 5)                       # 单参数 np.where 返回等于 5 的 (行坐标数组, 列坐标数组)\nprint(\"3~4 之间的元素:\", between, \"| 非 2 元素个数:\", len(not_two))\nprint(\"数值 5 的坐标 (行, 列):\", list(zip(r_idx.tolist(), c_idx.tolist())))\n\n# --- 块 3：三参数 np.where 广播替换 + 计数 + np.all / np.any ---\nB = np.where(A >= col_m, 100, 0)                      # 三参数广播替换：每列与本列均值比，达标变 100 否则变 0（返回新数组）\nhigh_cnt = (B == 100).sum(axis=1)                     # True=1/False=0，按行求和统计每行有几个 100\nall_ge3 = np.all(A >= 3, axis=1)                      # 判断每行是否所有元素都 >= 3\nany_eq5 = np.any(A == 5, axis=1)                      # 判断每行是否至少包含一个 5\nprint(\"广播替换 100/0:\\n\", B)\nprint(\"每行得 100 的次数:\", high_cnt)\nprint(\"每行全部 >= 3:\", all_ge3, \"| 每行存在 5 分:\", any_eq5)",
        "walkthrough": [
          {
            "line": "col_m = A.mean(axis=0) 与 row_s = A.sum(axis=1)",
            "note": "axis=0 竖着压缩每列（4 列得 4 个均值）；axis=1 横着压缩每行（3 行得 3 个总和）。"
          },
          {
            "line": "A[(A >= 3) & (A <= 4)] 与 A[~(A == 2)]",
            "note": "布尔掩码组合条件必须用 & / | / ~ 并给每个条件加括号，返回满足条件的 1D 新数组。"
          },
          {
            "line": "r_idx, c_idx = np.where(A == 5)",
            "note": "单参数 np.where 用于查找满足条件的坐标位置，2D 矩阵返回 (行下标数组, 列下标数组) 元组。"
          },
          {
            "line": "B = np.where(A >= col_m, 100, 0)",
            "note": "三参数 np.where 按广播规则将每个元素与其所在列均值比较，生成新的 100/0 矩阵（不改原 A）。"
          },
          {
            "line": "(B == 100).sum(axis=1) 与 np.all / np.any",
            "note": "布尔矩阵按行求和直接计数 100 的个数；np.all / np.any 按行汇总是否全部或至少一个满足条件。"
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
            "h": "怎么把「并列第一」全部找出来？（别只用 argmax）",
            "tag": "import numpy as np",
            "p": "看下面块 1 的 `row = np.array([3, 4, 3, 4, 5, 5])`：最大值 `5` 同时出现在下标 4 和 5 两个位置。\n如果写 `row.argmax()`，它只会返回第 1 个位置 `4`，漏掉并列的另一个 `5`。\n稳妥 2 步写法：先找最大值 `row.max()`，再写 `np.where(row == row.max())[0]` 拿到所有并列下标（题目要从 1 开始编号就 `+ 1`）；如果要直接拿城市名，写 `cities[annual == annual.min()]` 就能把并列最低的城市全挑出来。"
          },
          {
            "h": "np.unique 统计出现次数 & 找众数（出现最多的值）",
            "tag": "频次与众数",
            "p": "写 `vals, cnts = np.unique(row, return_counts=True)`，它会一次给你两个一一对应的数组：去重后的所有值 `vals`（如 `[3, 4, 5]`）和每个值各出现了几次 `cnts`（如 `[2, 2, 2]`）。\n找众数（出现次数最多的值）：用 `vals[cnts == cnts.max()]`，有并列众数也会全部保留。\n如果是二维文字表（比如块 2 的 `names.txt` 是 10 行 4 列），先用 `.ravel()` 把它摊平成一维再统计。"
          },
          {
            "h": "np.genfromtxt 读入文字+数字混合文件（样题 Q3 必考）",
            "tag": "文件读取",
            "p": "像 `CityAQIData.txt` 这样第 0 行是表头、第 0 列是城市名、右边 12 列是数字的文件，如果直接按数字读，文字会全部变成 `nan`。\n照着下面块 3 记住最稳的 3 行写法：\n• ① 整张表先当纯文字读进来：`raw = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str)`。\n• ② 切出城市名（跳过第 0 行表头，取第 0 列）：`cities = raw[1:, 0]`。\n• ③ 切出数字区域并转成小数或整数：`aqi = raw[1:, 1:].astype(float)`（或 `.astype(int)`），之后就能直接算 `aqi.mean(axis=1)`。"
          }
        ],
        "syntax": "import numpy as np\n# 1. 并列最值：单参数 np.where 拿全部下标，或布尔掩码拿全部名称\nidx_1based = np.where(scores == scores.max())[0] + 1\ncleanest = cities[annual_avg == annual_avg.min()]\n\n# 2. 并列众数：np.unique(..., return_counts=True) 返回两个数组 (唯一值, 次数)\nvals, cnts = np.unique(arr, return_counts=True)\nmodes = vals[cnts == cnts.max()]\n\n# 3. genfromtxt 读混合文件（整表读 str 再切片转数值，不产生 nan）\nraw = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str)\ncities = raw[1:, 0]                          # 跳过第 0 行表头，取第 0 列城市名\naqi = raw[1:, 1:].astype(float)              # 数值区域转成 float（或 .astype(int)）新矩阵\n# 备选：直接跳过表头只读数值列\nnums = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", skip_header=1, usecols=range(1, 13))",
        "example": "# --- 块 1：单参数 np.where 找全部并列最值与 np.unique 找并列众数 ---\nimport numpy as np                                    # 导入 NumPy\n\nrow = np.array([3, 4, 3, 4, 5, 5])                    # 含并列最大值 5 与并列众数 3/4/5 的 1D 数组\nmax_pos = np.where(row == row.max())[0] + 1           # 单参数 np.where 找出全部最大值下标，[0] 取数组再 +1 转 1-based\nvals, cnts = np.unique(row, return_counts=True)       # 返回两个数组：去重后的唯一值 vals 与对应次数 cnts\nmodes = vals[cnts == cnts.max()]                      # 筛选频次等于最大频次的全部并列众数\nprint(\"并列最大值 1-based 位置:\", max_pos)\nprint(\"唯一值:\", vals, \"| 出现次数:\", cnts, \"| 并列众数:\", modes)\n\n# --- 块 2：genfromtxt 读取分号文件 names.txt 并展平统计众数 ---\nraw_names = np.genfromtxt(\"names.txt\", dtype=str, delimiter=\";\")  # 按分号整表读入为 2D 字符串数组\nnames = np.array([s.strip() for s in raw_names.ravel() if s.strip()])  # .ravel() 拍平为 1D 并清理首尾空格\nu, c = np.unique(names, return_counts=True)           # 统计每个名字的出现次数，返回 (名字数组, 频次数组)\nprint(\"raw_names 形状:\", raw_names.shape, \"| 展平后人数:\", len(names))\nprint(\"出现最多的名字:\", u[c == c.max()], \"| 次数:\", c.max())\n\n# --- 块 3：genfromtxt 读取混合文件 CityAQIData.txt 并计算年均 AQI ---\nraw_aqi = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", dtype=str)  # 整表读成字符串，避免表头与城市名变 nan\ncities = raw_aqi[1:, 0]                               # 切片取第 1 行起、第 0 列作为城市名 1D 数组\naqi = raw_aqi[1:, 1:].astype(float)                   # 切片取数值区并 .astype(float) 转为 2D 浮点矩阵\naqi_alt = np.genfromtxt(\"CityAQIData.txt\", delimiter=\",\", skip_header=1, usecols=range(1, 13))  # 备选：直接只读数值列\nannual = aqi.mean(axis=1)                             # axis=1 横着求每座城市全年 12 个月的平均 AQI\ncleanest = cities[annual == annual.min()]             # 用布尔掩码取出年均 AQI 最低的城市（兼容并列）\nprint(\"城市列表:\", cities, \"| 两种读法一致?\", np.allclose(aqi, aqi_alt))\nprint(\"各城年均 AQI:\", np.round(annual, 2), \"| 最低城市:\", cleanest)",
        "walkthrough": [
          {
            "line": "np.where(row == row.max())[0] + 1",
            "note": "单参数 np.where 找出所有等于最大值的下标（避免 argmax 漏掉并列项），[0] 取出下标数组后 +1 得 1-based 编号。"
          },
          {
            "line": "vals, cnts = np.unique(row, return_counts=True)",
            "note": "一次返回两个一维数组（唯一值 vals、频次 cnts），再用 vals[cnts == cnts.max()] 取出全部并列众数。"
          },
          {
            "line": "raw_names.ravel()",
            "note": "names.txt 读入后是 (10, 4) 二维数组，先用 .ravel() 展平为一维再去除空白并统计众数。"
          },
          {
            "line": "raw_aqi[1:, 0] 与 raw_aqi[1:, 1:].astype(float)",
            "note": "用 dtype=str 整表读入避免表头和城市名变 nan，切出数值区后调用 .astype(float)（或 .astype(int)）转为新数值矩阵。"
          },
          {
            "line": "np.genfromtxt(..., skip_header=1, usecols=range(1, 13))",
            "note": "也可跳过第 1 行表头并仅读取第 1~12 列数值，与方式 A 得到的矩阵完全一致。"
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
            "h": "DataFrame 与 Series 数据结构",
            "tag": "import pandas as pd",
            "p": "结构：`DataFrame` 是带行索引与列名的二维数据表（常由 `pd.read_csv(\"file.csv\")` 读取生成）；`Series` 是带行索引的一维单列数据。\n选列机制：单方括号 `df[\"age\"]` 提取单列并返回一维 `Series`；双方括号 `df[[\"name\", \"age\"]]` 传入列名列表，返回二维子表 `DataFrame`。\n注意：对 `DataFrame` 直接执行 `for x in df:` 默认依次遍历的是列名字符串，而非逐行数据。"
          },
          {
            "h": "数据探查与描述性统计",
            "tag": "表格探查",
            "p": "规模预览：`df.head(3)` 返回前 3 行，`df.shape` 返回 `(行数, 列数)` 元组，`len(df)` 返回总行数。\n结构诊断：`df.info()` 输出每列的数据类型与非空值计数，用于快速排查缺失值和异常类型。\n统计摘要：`df.describe()` 自动计算各数值列的 `count`、`mean`、`std`、`min`、四分位数与 `max`，以上探查方法均不修改原表。"
          },
          {
            "h": "iloc / loc 切片、行筛选与新增列",
            "tag": "索引与筛选",
            "p": "按位置：`df.iloc[行, 列]` 基于 0-based 整数位置定位，切片不含右端点（`0:2` 取 2 行）。\n按标签：`df.loc[行标签, 列名]` 基于行索引标签与列名定位，切片包含右端点（`0:2` 取 3 行）。\n条件筛选：`df[df[\"age\"] >= 13]` 先生成逐行布尔 `Series` 再保留 `True` 对应行，返回新 `DataFrame` 且不改原表。\n新增列：`df[\"新列\"] = df[\"height\"] / 100` 对整列执行向量化运算，并在原表上原地新增或覆盖该列。"
          }
        ],
        "syntax": "import pandas as pd\ndf = pd.read_csv(\"students_info.csv\")   # 读取 CSV 返回 DataFrame\ndf.head(3); df.shape; df.info(); df.describe()\n\ns = df[\"age\"]                           # 单括号 -> 一维 Series\nsub = df[[\"name\", \"age\"]]               # 双括号 -> 二维 DataFrame\ndf.iloc[0:2, 0:3]                       # 按 0-based 整数位置（不含右端点 2 -> 2 行 3 列）\ndf.loc[0:2, [\"name\", \"age\"]]            # 按行标签 + 列名（含右端点 2 -> 3 行 2 列）\nolder = df[df[\"age\"] >= 13]             # 布尔行筛选 -> 返回满足条件的新 DataFrame\ndf[\"height_m\"] = df[\"height\"] / 100     # 原地给 df 新增一列（向量化整列运算）",
        "example": "# --- 块 1：导入 Pandas、读取 CSV 并查看结构与描述统计 ---\nimport pandas as pd                                   # 使用 Pandas 前必须先导入（约定别名 pd）\n\ndf = pd.read_csv(\"students_info.csv\")                 # 读取内置 CSV 文件，返回二维表格 DataFrame\nprint(\"表格形状 (行, 列):\", df.shape, \"| 总行数:\", len(df))\nprint(df.head(3))                                     # 预览前 3 行（不修改 df）\nprint(\"\\nage 列 describe() 统计:\\n\", df[\"age\"].describe())  # 对单列 Series 计算 8 项描述统计量\n\n# --- 块 2：区分 Series 与 DataFrame，对比 loc 与 iloc ---\ncol_age = df[\"age\"]                                   # 单括号取一列 -> 类型为 Series（1D）\nsub_df = df[[\"name\", \"age\"]]                          # 双括号取多列 -> 类型为 DataFrame（2D）\nprint(\"df['age'] 类型:\", type(col_age).__name__, \"| df[['name','age']] 类型:\", type(sub_df).__name__)\n\nby_loc = df.loc[0:2, [\"name\", \"age\"]]                 # loc 按行标签与列名选：包含右端点 2，共返回 3 行\nby_iloc = df.iloc[0:2, 0:3]                           # iloc 按 0-based 整数位置选：不含右端点，返回 2 行 3 列\nprint(\"\\nloc[0:2, ['name','age']] (含右端点, 3行):\\n\", by_loc)\nprint(\"\\niloc[0:2, 0:3] (不含右端点, 2行3列):\\n\", by_iloc)\n\n# --- 块 3：新增计算列与按条件布尔筛选行 ---\ndf[\"height_m\"] = df[\"height\"] / 100                   # 整列除以 100，在 df 上直接新增列 height_m\nolder = df[df[\"age\"] >= 13]                           # 用布尔条件筛出年龄 >= 13 的行，返回新 DataFrame\nprint(\"age >= 13 的学生人数:\", len(older))\nprint(older[[\"name\", \"age\", \"height_m\"]])             # 只打印关心的 3 列核对结果",
        "walkthrough": [
          {
            "line": "df = pd.read_csv(\"students_info.csv\")",
            "note": "读取内置 CSV 为二维 DataFrame，再用 df.shape、len(df) 与 df.head(3) 快速检查表结构。"
          },
          {
            "line": "df[\"age\"].describe()",
            "note": "对单列 Series 生成 count、mean、std、min、25%、50%、75%、max 八项统计量。"
          },
          {
            "line": "df[\"age\"] vs df[[\"name\", \"age\"]]",
            "note": "单括号取出 1D Series，双括号取出 2D DataFrame，二者类型不同。"
          },
          {
            "line": "df.loc[0:2, [\"name\", \"age\"]] vs df.iloc[0:2, 0:3]",
            "note": "loc 按标签且包含右端点（得 3 行）；iloc 按 0-based 整数位置且不含右端点（得 2 行 3 列）。"
          },
          {
            "line": "df[\"height_m\"] = df[\"height\"] / 100",
            "note": "整列向量化计算并在原 df 上直接新增 height_m 列。"
          },
          {
            "line": "older = df[df[\"age\"] >= 13]",
            "note": "按布尔条件筛选行，返回包含满足条件记录的新 DataFrame，不破坏原表。"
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
            "h": "缺失值检测、填补与安全赋值",
            "tag": "import pandas as pd",
            "p": "检测：`df[\"列\"].isna()` 生成逐格布尔标记，链式调用 `.sum()` 统计该列缺失值个数。\n填补删除：`.fillna(\"Inactive\")` 将缺失值替换为指定内容；`.dropna(subset=[\"列\"])` 删除指定列存在缺失的整行，二者默认均返回新对象。\n安全赋值：推荐采用显式重新赋值（如 `df = df.dropna(...)`、`df[\"列\"] = df[\"列\"].fillna(...)`），避免在切片副本上误用 `inplace=True` 导致链式赋值失效或警告。"
          },
          {
            "h": "异常值过滤与 IQR 四分位距法",
            "tag": "数据清洗",
            "p": "定值过滤：已知具体错误值时直接用布尔筛选剔除，如 `df = df[df[\"Coins\"] != 99999].copy()`。\n四分位距：对目标列计算下四分位数 `Q1 = s.quantile(0.25)`、上四分位数 `Q3 = s.quantile(0.75)` 与 `IQR = Q3 - Q1`，由此确定正常值区间 `[Q1 - 1.5 * IQR, Q3 + 1.5 * IQR]`。\n副本保护：筛选保留区间内的正常行后在末尾加 `.copy()`，创建独立子表副本以避免后续修改列时触发 `SettingWithCopyWarning`。"
          },
          {
            "h": "条件新列与字典映射编码",
            "tag": "import numpy as np",
            "p": "二分支：`np.where(cond, 真值, 假值)` 按单个条件逐行选择结果数组并赋给新列。\n多分支：`np.select(conds, choices, default=\"None\")` 按列表顺序依次检查条件，每行仅命中第一个为 `True` 的分支，因此最严格的组合条件必须排在最前面。\n字典映射：`df[\"列\"].map({\"Pikacu\": 1, ...})` 按字典逐行查找并将原类别替换为对应编码值，返回新 `Series`。"
          },
          {
            "h": "频次统计与 groupby 分组聚合",
            "tag": "分组聚合",
            "p": "频次统计：`df[\"Region\"].value_counts().head(5)` 统计各类别出现次数并默认按频次降序返回新 `Series`。\n分组机制：`df.groupby(\"分组列\")[\"数值列\"].mean()` 按「拆分—计算—合并」三步执行：先按分组列拆成若干子表，再对各子表的目标列分别计算统计量，最后合并为以分组名为索引的结果。\n多指标：结合 `.agg([\"count\", \"mean\"])` 可一次输出多个统计列，再接 `.sort_values(\"mean\", ascending=False)` 按指定指标排序。"
          }
        ],
        "syntax": "import numpy as np\nimport pandas as pd\n\n# 1. 缺失值：推荐重新赋值而非 inplace=True\ndf[\"Date\"].isna().sum()                               # 统计该列缺失条数\ndf[\"Date\"] = df[\"Date\"].fillna(\"Inactive\")            # 用指定值填补并赋回原列\ndf_no_na = df.dropna(subset=[\"Date\"])                 # 删除 Date 缺失行，返回新 DataFrame\n\n# 2. 异常值剔除（指定值过滤 & IQR 四分位距法）\nQ1, Q3 = df[\"Coins\"].quantile(0.25), df[\"Coins\"].quantile(0.75)\nIQR = Q3 - Q1                                         # 正常上界 Q3 + 1.5*IQR，下界 Q1 - 1.5*IQR\ndf = df[df[\"Coins\"] != 99999].copy()                  # 保留正常行，加 .copy() 防链式赋值警告\n\n# 3. 条件新列、字典映射与分组聚合\nconds = [(df[\"ID\"] % 6 == 0) & (df[\"ID\"] % 8 == 0), df[\"ID\"] % 8 == 0, df[\"ID\"] % 6 == 0]\ndf[\"Gift\"] = np.select(conds, [\"Pikacu\", \"Droganite\", \"Lucoria\"], default=\"None\")\ndf[\"Code\"] = df[\"Gift\"].map({\"Pikacu\": 1, \"Droganite\": 2, \"Lucoria\": 3, \"None\": 0})\ndf.groupby(\"Region\")[\"Coins\"].mean()                  # 按 Region 分组求 Coins 均值\ndf.groupby(\"Region\")[\"Coins\"].agg([\"count\", \"mean\"]).sort_values(\"mean\", ascending=False)",
        "example": "# --- 块 1：构造表格、统计缺失值并演示 dropna 与 fillna ---\nimport numpy as np                                    # 导入 NumPy（供 np.where / np.select 使用）\nimport pandas as pd                                   # 导入 Pandas\n\ndf = pd.DataFrame({                                   # 构造含缺失值与作弊异常值的玩家示例表\n    \"ID\": [48, 12, 16, 7, 99],\n    \"Region\": [\"Asia\", \"Asia\", \"EU\", \"EU\", \"US\"],\n    \"Coins\": [500, 300, 400, 200, 99999],\n    \"Battles\": [10, 0, 8, 4, 999],\n    \"Wins\": [7, 0, 6, 1, 999],\n    \"Date\": [\"2024-05\", None, \"2024-06\", None, \"2024-01\"]\n})\nna_cnt = df[\"Date\"].isna().sum()                      # 统计 Date 列的缺失条数（True 按 1 累加）\ndf_drop_demo = df.dropna(subset=[\"Date\"])             # 演示 dropna 返回删去缺失行的新表（不修改原 df）\ndf[\"Date\"] = df[\"Date\"].fillna(\"Inactive\")            # 用 \"Inactive\" 填补缺失并显式赋回（不用 inplace=True）\nprint(\"Date 原缺失数:\", na_cnt, \"| 若用 dropna 剩行数:\", len(df_drop_demo))\nprint(\"fillna 后 Date 列:\", df[\"Date\"].tolist())\n\n# --- 块 2：IQR 异常值边界演示、剔除作弊行与安全算胜率 ---\nQ1 = df[\"Coins\"].quantile(0.25)                       # 第 1 四分位数（25% 分位）\nQ3 = df[\"Coins\"].quantile(0.75)                       # 第 3 四分位数（75% 分位）\nIQR = Q3 - Q1                                         # 四分位距 IQR = Q3 - Q1\nupper = Q3 + 1.5 * IQR                                # IQR 规则正常上限（99999 远超此上限）\nprint(f\"Coins 四分位: Q1={Q1}, Q3={Q3}, IQR={IQR}, 上界={upper}\")\n\ndf = df[df[\"Coins\"] != 99999].copy()                  # 过滤掉作弊行，加 .copy() 避免后续新增列触发警告\ndf[\"WinRate\"] = np.where(                             # 三参数 np.where：Battles==0 记 0，否则安全算 Wins/Battles\n    df[\"Battles\"] == 0, 0.0, df[\"Wins\"] / df[\"Battles\"].replace(0, 1)\n)\nprint(\"清洗后行数:\", len(df), \"| WinRate 列:\", df[\"WinRate\"].round(2).tolist())\n\n# --- 块 3：np.select 多分支分级、.map 编码与 .apply 标签 ---\nconds = [                                             # 多条件列表：最严格（同时被 6 和 8 整除）必须排第 1 位\n    (df[\"ID\"] % 6 == 0) & (df[\"ID\"] % 8 == 0),\n    df[\"ID\"] % 8 == 0,\n    df[\"ID\"] % 6 == 0\n]\ndf[\"Gift\"] = np.select(conds, [\"Pikacu\", \"Droganite\", \"Lucoria\"], default=\"None\")  # 按顺序匹配返回新列\ndf[\"Code\"] = df[\"Gift\"].map({\"Pikacu\": 1, \"Droganite\": 2, \"Lucoria\": 3, \"None\": 0}) # .map(字典) 转数字编码\ndf[\"Tier\"] = df[\"Coins\"].apply(lambda c: \"High\" if c >= 400 else \"Low\")            # .apply 逐项打标签\nprint(df[[\"ID\", \"Region\", \"Coins\", \"WinRate\", \"Gift\", \"Code\", \"Tier\"]])\n\n# --- 块 4：groupby 分组聚合与降序排名 ---\nmean_only = df.groupby(\"Region\")[\"Coins\"].mean()      # 单指标：按 Region 分组求 Coins 均值（返回 Series）\nsummary = df.groupby(\"Region\")[\"Coins\"].agg([\"count\", \"mean\"]).sort_values(\"mean\", ascending=False)  # 多指标汇总并按均值降序\nprint(\"各地区平均金币:\\n\", mean_only)\nprint(\"\\n按地区汇总（人数 + 均值降序）:\\n\", summary)",
        "walkthrough": [
          {
            "line": "df[\"Date\"].isna().sum() 与 df[\"Date\"] = df[\"Date\"].fillna(\"Inactive\")",
            "note": "先统计缺失条数，再显式赋值填补缺失；删缺失行同样推荐写 df = df.dropna(subset=[\"Date\"]) 而非 inplace=True。"
          },
          {
            "line": "Q1, Q3, IQR = ... 与 df = df[df[\"Coins\"] != 99999].copy()",
            "note": "IQR = Q3 - Q1 用于计算异常值上下界；条件过滤保留正常行并加 .copy() 避免 SettingWithCopyWarning。"
          },
          {
            "line": "np.where(df[\"Battles\"] == 0, 0.0, df[\"Wins\"] / df[\"Battles\"].replace(0, 1))",
            "note": "分母先把 0 临时换成 1 避免除零警告，同时通过 np.where 把 Battles==0 的胜率置为 0.0。"
          },
          {
            "line": "np.select(conds, [...], default=\"None\")",
            "note": "按顺序匹配第一个为 True 的分支，因此同时满足 6 和 8 的最严格条件必须放在第一位。"
          },
          {
            "line": "df[\"Gift\"].map({...}) 与 df[\"Coins\"].apply(lambda ...)",
            "note": ".map(dict) 按字典把类别文本一一映射为数字编码；.apply() 适合按自定义函数逐项转换。"
          },
          {
            "line": "df.groupby(\"Region\")[\"Coins\"].mean() 与 .agg([\"count\", \"mean\"])",
            "note": "按 Region 分组后对 Coins 列求均值或多指标聚合，再用 .sort_values(..., ascending=False) 降序排列。"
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
            "h": "单图标准 5 步绘图流程",
            "tag": "import matplotlib.pyplot as plt",
            "p": "机制：Matplotlib 基于「画布 `Figure` + 坐标系 `Axes`」模型工作，每次调用 `plt` 绘图命令都会向当前活跃坐标系叠加图形与标注。\n建图绘制：先用 `plt.figure(figsize=(宽, 高))` 创建新画布，再调用具体绘图函数（如 `plt.plot` / `plt.bar`）渲染数据。\n标注显示：用 `plt.title()`、`plt.xlabel()`、`plt.ylabel()` 添加标题和轴名；若传入 `label=...` 须调用 `plt.legend()` 显示图例，最后用 `plt.show()` 输出图像。"
          },
          {
            "h": "五大常用图表与数据场景匹配",
            "tag": "图表选型",
            "p": "类别对比：`plt.bar(cats, vals)` 用柱高比较不同离散类别的数值大小。\n连续趋势：`plt.plot(x, y, marker=\"o\", label=...)` 按顺序连线展示随时间或序列变化的趋势，多次调用可叠加多条折线。\n占比分布：`plt.pie(sizes, labels=..., autopct=\"%.1f%%\")` 展示各部分占比（百分号须写双 `%%`）；`plt.hist(vals, bins=15)` 展示单列数值的频数分布。\n双变量：`plt.scatter(x, y)` 绘制散点图，用于观察两个连续数值变量之间的相关关系。"
          },
          {
            "h": "并排子图 subplots() 机制",
            "tag": "子图排版",
            "p": "创建：`fig, axes = plt.subplots(r, c, figsize=(宽, 高))` 一次创建画布 `fig` 与 `r×c` 个独立子图对象数组 `axes`。\n独立绘图：每个 `axes[i]`（单行或单列）或 `axes[r, c]`（多行多列）都是独立坐标系，须直接在该对象上调用绘图方法，如 `axes[0].bar(...)`、`axes[1].pie(...)`。\n标注排版：子图设置标题和轴名须带 `set_` 前缀（`axes[i].set_title(...)`、`set_xlabel(...)`、`set_ylabel(...)`）；显示前调用 `plt.tight_layout()` 自动调整间距防止文字重叠。"
          }
        ],
        "syntax": "import matplotlib.pyplot as plt\n\n# 标准 5 步单图（figure -> 绘图 -> title/xlabel/ylabel -> legend -> show）\nplt.figure(figsize=(7, 4))\nplt.plot(x, y, marker=\"o\", label=\"Series A\")   # 折线图：看趋势\nplt.bar(cats, counts)                         # 柱状图：比各类别高低\nplt.pie(sizes, labels=cats, autopct=\"%.1f%%\") # 饼图：看各部分占比（双 %%）\nplt.hist(values, bins=15)                     # 直方图：看单列数值分布\nplt.scatter(x, y)                             # 散点图：看两列数值相关性\nplt.title(\"Title\"); plt.xlabel(\"X\"); plt.ylabel(\"Y\")\nplt.legend(); plt.grid(True); plt.show()\n\n# 1 行 2 列并排子图：每个子图是独立的 Axes 对象（标题/轴名用 set_ 前缀）\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\naxes[0].bar(cats, counts); axes[0].set_title(\"Left\")\naxes[1].pie(sizes, labels=cats, autopct=\"%.1f%%\"); axes[1].set_title(\"Right\")\nplt.tight_layout()\nplt.show()",
        "example": "# --- 块 1：读取 GDP.csv 并绘制 2007 年柱状图（标准 5 步） ---\nimport pandas as pd                                   # 导入 Pandas 读取 CSV 数据\nimport matplotlib.pyplot as plt                       # 导入 Matplotlib 绘图模块（约定别名 plt）\n\ndf = pd.read_csv(\"GDP.csv\")                           # 读取内置课程数据 GDP.csv\nlatest = df[df[\"Year\"] == 2007].iloc[0]               # 筛选 2007 年那一行（返回 Series）\ncountries = [\"Korea\", \"HK\", \"India\", \"Japan\", \"China\"]  # 准备横轴类别列表\nvals_2007 = [latest[c] for c in countries]            # 提取对应 5 个经济体的 2007 年 GDP 数值\n\nplt.figure(figsize=(6, 3.6))                          # 第 1 步：新建画布并设定尺寸 (宽, 高)\nplt.bar(countries, vals_2007, label=\"2007 GDP\")       # 第 2 步：绘制柱状图并附带图例标签\nplt.title(\"GDP Comparison in 2007\")                   # 第 3 步：设置标题与横纵轴标签\nplt.xlabel(\"Country/Region\")\nplt.ylabel(\"GDP\")\nplt.legend()                                          # 第 4 步：显示图例\nplt.show()                                            # 第 5 步：渲染输出（图表直接呈现在本块下方）\n\n# --- 块 2：绘制多条折线图（时间趋势 + marker + legend） ---\nplt.figure(figsize=(6.5, 3.6))                        # 开一块独立的新画布\nfor col in [\"Asia\", \"Korea\", \"China\"]:                # 循环在同一张坐标系中画 3 条折线\n    plt.plot(df[\"Year\"], df[col], marker=\"o\", label=col)  # marker=\"o\" 标数据点，label 供 legend() 识别\nplt.title(\"GDP Trend (1952-2007)\")                    # 设置主标题\nplt.xlabel(\"Year\")                                    # 设置横轴名称\nplt.ylabel(\"GDP\")                                     # 设置纵轴名称\nplt.legend()                                          # 自动把 3 条线的 label 汇总成图例\nplt.grid(True)                                        # 开启网格线方便读数\nplt.show()                                            # 渲染多折线图\n\n# --- 块 3：使用 plt.subplots(1, 2) 绘制并排双子图（柱状图 + 饼图） ---\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))       # 建 1 行 2 列子图：axes[0] 为左图，axes[1] 为右图\n\naxes[0].bar(countries, vals_2007)                     # 左子图：对 axes[0] 调用 .bar() 画柱状图\naxes[0].set_title(\"2007 GDP Bar\")                     # 子图标题必须用 set_title()\naxes[0].set_xlabel(\"Country/Region\")                  # 子图横轴用 set_xlabel()\naxes[0].set_ylabel(\"GDP\")                             # 子图纵轴用 set_ylabel()\n\naxes[1].pie(vals_2007, labels=countries, autopct=\"%.1f%%\")  # 右子图：画饼图并显示 1 位小数百分比（双 %%）\naxes[1].set_title(\"2007 GDP Share\")                   # 右子图标题\n\nplt.tight_layout()                                    # 自动调整左右子图间距，避免文字重叠\nplt.show()                                            # 一次性显示整张 1x2 组合画布",
        "walkthrough": [
          {
            "line": "plt.figure(...) -> plt.bar(...) -> plt.title/xlabel/ylabel -> plt.legend() -> plt.show()",
            "note": "块 1 演示标准 5 步单图流程：开画布、绘图、加标题与轴名、显示图例、渲染输出。"
          },
          {
            "line": "for col in [\"Asia\", \"Korea\", \"China\"]: plt.plot(..., marker=\"o\", label=col)",
            "note": "块 2 在同一画布循环绘制 3 条带圆点标记的折线，每条线传 label=... 再由 plt.legend() 生成图例。"
          },
          {
            "line": "fig, axes = plt.subplots(1, 2, figsize=(10, 4))",
            "note": "块 3 创建 1 行 2 列并排子图，返回画布 fig 与包含两个子图对象的数组 axes（axes[0] 左、axes[1] 右）。"
          },
          {
            "line": "axes[0].set_title(...) 与 axes[1].pie(..., autopct=\"%.1f%%\")",
            "note": "子图对象设置标题和坐标轴需加 set_ 前缀；饼图百分比格式字符串里百分号需写成双 %%。"
          },
          {
            "line": "plt.tight_layout(); plt.show()",
            "note": "绘制多子图时加 plt.tight_layout() 自动留白防重叠，最后调用 plt.show() 展示。"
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
            "h": "特征矩阵 X、目标列 y 与类别编码",
            "tag": "pandas / sklearn.preprocessing",
            "p": "特征矩阵：监督学习输入 `X` 必须为二维结构 `(样本数, 特征数)`，即使只有单个特征也须写作 `df[[\"col\"]]` 或 `[[1], [2]]`。\n目标列：标签 `y` 为一维数组 `(样本数,)`，回归任务存放连续数值，分类任务存放离散类别标签。\n文本编码：模型仅接受数值输入；特征中的文本类别用 `pd.get_dummies(df[[\"Dept\"]], dtype=int)` 转为 0/1 独热多列，单列分类目标可用 `LabelEncoder().fit_transform(col)` 转为整数编号 `0, 1, 2...`。"
          },
          {
            "h": "数据集切分与防泄露标准化",
            "tag": "sklearn.model_selection / preprocessing",
            "p": "切分：`train_test_split(X, y, test_size=0.25, random_state=42)` 按比例随机划分为训练集与测试集，返回 `X_train, X_test, y_train, y_test` 四份新数组。\n机制：不同特征量纲差异大会影响距离与梯度模型，`StandardScaler()` 按各列均值和标准差将特征缩放至零均值、单位方差。\n防泄露：必须先切分再标准化：训练集调用 `scaler.fit_transform(X_train)` 计算参数并转换，测试集只能调用 `scaler.transform(X_test)` 复用训练集参数，严禁在测试集上再次 `fit`。"
          },
          {
            "h": "统一建模接口 fit / predict",
            "tag": "sklearn.linear_model / neighbors",
            "p": "机制：Scikit-learn 所有监督学习模型共享统一三步接口：实例化模型对象 → 调用 `.fit(X_train, y_train)` 在训练集上学习参数（原地更新模型） → 调用 `.predict(X_test)` 输出测试集 1D 预测数组。\n回归模型：当目标 `y` 为连续数值（如房价、成绩）时，选用回归模型如 `LinearRegression()`。\n分类模型：当目标 `y` 为离散类别（如是否通过、风险等级）时，选用分类模型如 `LogisticRegression()` 或 `KNeighborsClassifier(n_neighbors=3)`。"
          },
          {
            "h": "回归与分类评估指标选型",
            "tag": "sklearn.metrics",
            "p": "原理：评估阶段将测试集真实值 `y_test` 与模型预测值 `y_pred` 逐条对比，量化模型在未见样本上的泛化表现。\n回归指标：用 `mean_squared_error(y_test, y_pred)` 计算均方误差 `MSE`，开方得同量纲的 `RMSE = np.sqrt(MSE)`（越小越好），并结合决定系数 `r2_score`（越接近 `1` 拟合越好）。\n分类指标：用 `accuracy_score(y_test, y_pred)` 计算预测准确率（`0~1`，越高越好）；需细看各类误判情况时，可配合 `confusion_matrix` 与 `classification_report`。"
          }
        ],
        "syntax": "import numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, LabelEncoder\nfrom sklearn.linear_model import LinearRegression, LogisticRegression\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score, mean_squared_error, r2_score\n\n# 1. 编码：特征常用 One-Hot，单列标签可用 LabelEncoder\nX_oh = pd.get_dummies(df[[\"Dept\"]], dtype=int)\ny_num = LabelEncoder().fit_transform(df[\"Level\"])   # 文本标签 -> 0, 1, 2...\n\n# 2. 切分与防泄露标准化（X 为 2D 特征矩阵，y 为 1D 目标列）\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42)\nscaler = StandardScaler()\nX_tr_s = scaler.fit_transform(X_tr)                 # 训练集：fit + transform\nX_te_s = scaler.transform(X_te)                     # 测试集：只 transform！\n\n# 3. 统一 fit -> predict 与两类指标\nreg = LinearRegression().fit(X_tr, y_tr)\ny_hat = reg.predict(X_te)\nrmse = np.sqrt(mean_squared_error(y_te, y_hat)); r2 = r2_score(y_te, y_hat)\n\nclf = LogisticRegression().fit(X_tr_s, y_tr)        # 或 KNeighborsClassifier(n_neighbors=3)\nacc = accuracy_score(y_te, clf.predict(X_te_s))     # 分类准确率",
        "example": "# --- 块 1：导入各子模块，演示 One-Hot 与 LabelEncoder 编码 ---\nimport numpy as np                                              # 数值计算（如 np.sqrt 求 RMSE）\nimport pandas as pd                                             # 表格与 pd.get_dummies\nfrom sklearn.model_selection import train_test_split            # 划分训练集与测试集\nfrom sklearn.preprocessing import StandardScaler, LabelEncoder  # 标准化器与标签编码器\nfrom sklearn.linear_model import LinearRegression, LogisticRegression  # 线性回归与逻辑回归\nfrom sklearn.neighbors import KNeighborsClassifier               # K 近邻分类器\nfrom sklearn.metrics import accuracy_score, mean_squared_error, r2_score  # 分类与回归评估指标\n\ndf_cat = pd.DataFrame({                                         # 含文本特征与文本标签的示例表\n    \"Dept\": [\"IT\", \"HR\", \"IT\", \"Sales\"],\n    \"Level\": [\"Low\", \"Mid\", \"High\", \"Mid\"]\n})\nX_oh = pd.get_dummies(df_cat[[\"Dept\"]], dtype=int)              # 特征列 One-Hot 编码为 0/1 整数列\nle = LabelEncoder()                                             # 创建标签编码器对象\ny_enc = le.fit_transform(df_cat[\"Level\"])                       # 将单列文本标签转为整数 0, 1, 2\nprint(\"One-Hot 特征矩阵:\\n\", X_oh)\nprint(\"LabelEncoder 编码结果:\", y_enc, \"| 类别顺序:\", list(le.classes_))\n\n# --- 块 2：回归任务（LinearRegression + MSE / RMSE / R2） ---\nX_reg = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])      # X 必须是 2D 特征矩阵，形状 (8, 1)\ny_reg = np.array([2.1, 3.9, 6.2, 8.0, 10.1, 11.8, 14.1, 16.0])  # y 是 1D 连续目标值，形状 (8,)\nXr_tr, Xr_te, yr_tr, yr_te = train_test_split(                  # 按 75%/25% 切分，固定随机种子\n    X_reg, y_reg, test_size=0.25, random_state=42\n)\nreg = LinearRegression()                                        # 创建线性回归模型对象\nreg.fit(Xr_tr, yr_tr)                                           # 在训练集上拟合直线参数（原地更新模型）\nyr_pred = reg.predict(Xr_te)                                    # 对测试集特征做预测，返回 1D 预测数组\nmse = mean_squared_error(yr_te, yr_pred)                        # 均方误差 MSE（越小越好）\nrmse = np.sqrt(mse)                                             # 均方根误差 RMSE（与 y 同量纲，越小越好）\nr2 = r2_score(yr_te, yr_pred)                                   # 决定系数 R2（越接近 1 拟合越好）\nprint(f\"回归评估 -> MSE={mse:.4f}, RMSE={rmse:.4f}, R2={r2:.4f}\")\n\n# --- 块 3：分类数据准备（切分训练/测试集 + StandardScaler 标准化） ---\nX_clf = np.array([                                              # 2D 特征矩阵 (12, 2)：学习时长与出勤率量纲不同\n    [1, 40], [2, 45], [2, 50], [3, 55], [3, 48], [4, 52],\n    [6, 80], [7, 85], [8, 90], [8, 88], [9, 95], [10, 92]\n])\ny_clf = np.array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1])          # 1D 二分类标签 (12,)：0=未通过，1=通过\nXc_tr, Xc_te, yc_tr, yc_te = train_test_split(                  # 切分 9 条训练、3 条测试\n    X_clf, y_clf, test_size=0.25, random_state=42\n)\nscaler = StandardScaler()                                       # 创建标准化器\nXc_tr_s = scaler.fit_transform(Xc_tr)                           # 训练集：学习均值与标准差并转换\nXc_te_s = scaler.transform(Xc_te)                               # 测试集：只用训练集参数转换，防数据泄露\nprint(\"训练集形状:\", Xc_tr_s.shape, \"| 测试集形状:\", Xc_te_s.shape)\nprint(\"标准化后前 2 行特征:\\n\", np.round(Xc_tr_s[:2], 2))\n\n# --- 块 4：训练 LogisticRegression 与 KNN，并对比分类准确率 ---\nlog_clf = LogisticRegression()                                  # 创建逻辑回归分类器\nlog_clf.fit(Xc_tr_s, yc_tr)                                     # 在标准化训练集上拟合\nlog_pred = log_clf.predict(Xc_te_s)                             # 预测测试集类别\n\nknn_clf = KNeighborsClassifier(n_neighbors=3)                   # 创建 K=3 近邻分类器\nknn_clf.fit(Xc_tr_s, yc_tr)                                     # 统一接口：同样是 .fit(X_train, y_train)\nknn_pred = knn_clf.predict(Xc_te_s)                             # 统一接口：同样是 .predict(X_test)\n\nprint(\"测试集真实标签:\", yc_te.tolist())\nprint(\"Logistic Accuracy:\", accuracy_score(yc_te, log_pred), \"| 预测:\", log_pred.tolist())\nprint(\"KNN (k=3) Accuracy:\", accuracy_score(yc_te, knn_pred), \"| 预测:\", knn_pred.tolist())",
        "walkthrough": [
          {
            "line": "pd.get_dummies(df_cat[[\"Dept\"]], dtype=int) 与 LabelEncoder().fit_transform(...)",
            "note": "块 1 对比两种编码：特征列常用 One-Hot 转 0/1 多列，单列标签可用 LabelEncoder 转 0, 1, 2 整数编码。"
          },
          {
            "line": "X_reg (8, 1) vs y_reg (8,) 与 LinearRegression().fit / predict",
            "note": "块 2 明确 X 必须是二维特征矩阵、y 是一维目标列，并演示回归模型的 fit/predict 与 MSE/RMSE/R2 指标。"
          },
          {
            "line": "Xc_tr_s = scaler.fit_transform(Xc_tr); Xc_te_s = scaler.transform(Xc_te)",
            "note": "块 3 切分分类数据并做标准化：严格遵守训练集 fit_transform、测试集仅 transform，避免数据泄露。"
          },
          {
            "line": "LogisticRegression().fit(...) 与 KNeighborsClassifier(n_neighbors=3).fit(...)",
            "note": "块 4 演示所有分类模型统一的 fit / predict 接口，并用 accuracy_score 评估测试集分类准确率。"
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
