/* =====================================================================
   IS5312 Systematic Curriculum Part 1 — Weeks 1 to 6 (24 Structured Lessons)
   Each lesson: Concept + Syntax + Line-by-Line Runnable Example + Auto-Graded Coding Task
   ===================================================================== */

const WEEKS_PART1 = [
  {
    id: "w1",
    num: "01",
    title: "Week 1 · Python 入门与运算",
    lessons: [
      {
        id: "w1-1",
        title: "变量、数据类型与 print 输出",
        concept: [
          { h: "什么是变量？", p: "变量就是给数据贴一个名字标签（例如 score = 95）。等号 = 在 Python 里意思是“把右边的值放进左边的名字里”，不是数学里的相等。" },
          { h: "4 种最基本数据类型", p: "整数 int（95）、小数 float（3.14）、字符串 str（必须带引号 \"Ada\"）、布尔值 bool（True / False，首字母必须大写）。用 type(x) 可以查看类型。" },
          { h: "print() 的常用参数", p: "print(a, b) 默认用空格隔开；可以加 sep=\", \" 改分隔符，加 end=\"\" 取消末尾换行。" }
        ],
        syntax: 'name = "Ada"          # str 字符串\nage = 20              # int 整数\ngpa = 3.85            # float 小数\nis_pass = True        # bool 布尔值\nprint(name, age, sep=": ")',
        example: 'name = "Ada"\nscore = 92\nprint("姓名:", name)\nprint(name, score, sep=" -> ")\nprint(type(name), type(score), type(score / 2))',
        walkthrough: [
          { line: 'name = "Ada"', note: "把文字 \"Ada\" 存进变量 name，加引号所以类型是 str。" },
          { line: 'score = 92', note: "把整数 92 存进 score，类型是 int。" },
          { line: 'print(name, score, sep=" -> ")', note: "用 \" -> \" 替代默认空格连接输出：Ada -> 92。" },
          { line: 'type(score / 2)', note: "普通除法 / 永远返回小数 float（46.0）。" }
        ],
        practice: {
          prompt: "定义变量 course = \"IS5312\" 和 credits = 3，用 print() 输出一行精确结果：IS5312: 3（提示：可以用 sep=\": \"）。",
          starter: '# 定义 course 和 credits，并打印 "IS5312: 3"\ncourse = "IS5312"\ncredits = 3\n# TODO: 在下面写出 print 语句\n',
          solution: 'course = "IS5312"\ncredits = 3\nprint(course, credits, sep=": ")',
          testCode: 'assert _out.strip() == "IS5312: 3", f"期望输出 \'IS5312: 3\'，实际输出: {_out.strip()!r}"\nassert _ns.get("course") == "IS5312" and _ns.get("credits") == 3, "请保留变量 course 和 credits"'
        }
      },
      {
        id: "w1-2",
        title: "算术运算、优先级与 // %",
        concept: [
          { h: "7 个算术运算符", p: "+ 加、- 减、* 乘、/ 普通除法（结果恒为 float）、// 整除（向下取整数商）、% 取余数、** 乘方。" },
          { h: "运算优先级（从高到低）", p: "圆括号 () > 乘方 ** > 乘除整除余数 (* / // %) > 加减 (+ -)。拿不准就加括号！" },
          { h: "整除与取余的实战价值", p: "判断 x 能否被 k 整除：x % k == 0；换算时间/硬币找零（如 16 天是几周零几天）：16 // 7 得 2 周，16 % 7 得 2 天。" }
        ],
        syntax: '10 / 3   # 3.3333...\n10 // 3  # 3  (整除商)\n10 % 3   # 1  (余数)\n2 ** 3   # 8  (乘方)',
        example: 'total_days = 16\nweeks = total_days // 7\nremain = total_days % 7\nprint(f"{total_days}天 = {weeks}周零{remain}天")\nprint("优先级测试:", 2 + 3 * 2 ** 2)',
        walkthrough: [
          { line: 'weeks = total_days // 7', note: "16 除以 7 的整数商是 2。" },
          { line: 'remain = total_days % 7', note: "16 除以 7 余 2，所以剩余 2 天。" },
          { line: '2 + 3 * 2 ** 2', note: "先算 2**2=4，再算 3*4=12，最后 2+12=14。" }
        ],
        practice: {
          prompt: "给定总分钟数 total_minutes = 135，计算并赋值给变量 hours（完整小时数）和 minutes（剩余分钟数），然后打印 hours 和 minutes。",
          starter: 'total_minutes = 135\n# TODO: 用 // 和 % 计算 hours 和 minutes\nhours = \nminutes = \nprint(hours, minutes)\n',
          solution: 'total_minutes = 135\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours, minutes)',
          testCode: 'assert _ns.get("hours") == 2, f"hours 应为 2，实际为 {_ns.get(\'hours\')}"\nassert _ns.get("minutes") == 15, f"minutes 应为 15，实际为 {_ns.get(\'minutes\')}"'
        }
      },
      {
        id: "w1-3",
        title: "类型转换、abs/round 与 input()",
        concept: [
          { h: "input() 的头号陷阱", p: "input() 读进来的永远是字符串 str！哪怕用户输入 10，它也是 \"10\"，直接相加会变成字符串拼接 \"1020\"。做数学运算前必须转 int() 或 float()。" },
          { h: "int() vs round() vs abs()", p: "int(7.9) 直接截断小数得 7（不四舍五入）；round(3.146, 2) 四舍五入保留 2 位得 3.15；abs(-5.2) 求绝对值得 5.2。" }
        ],
        syntax: 'price = float("19.9")   # 转小数\nqty = int("3")          # 转整数\nround(3.146, 2)         # 3.15\nabs(-8)                 # 8',
        example: 'raw_a = "12"\nraw_b = "8"\nprint("不转换直接加:", raw_a + raw_b)\nprint("转 int 后相加:", int(raw_a) + int(raw_b))\nprint("int(7.9) =", int(7.9), "| round(7.9) =", round(7.9))\nprint("abs(-4.5) =", abs(-4.5))',
        walkthrough: [
          { line: 'raw_a + raw_b', note: "两个字符串相加是直接拼起来，输出 \"128\"。" },
          { line: 'int(raw_a) + int(raw_b)', note: "先转成整数再加，才得到 20。" },
          { line: 'int(7.9) vs round(7.9)', note: "int() 砍掉小数得 7，round() 四舍五入得 8。" }
        ],
        practice: {
          prompt: "给定两个字符串数字 s1 = \"15.5\" 和 s2 = \"4.25\"，将它们转为浮点数相加，并用 round(..., 1) 保留 1 位小数存进变量 result，最后打印 result。",
          starter: 's1 = "15.5"\ns2 = "4.25"\n# TODO: 转 float 相加并保留 1 位小数赋给 result\nresult = \nprint(result)\n',
          solution: 's1 = "15.5"\ns2 = "4.25"\nresult = round(float(s1) + float(s2), 1)\nprint(result)',
          testCode: 'assert _ns.get("result") == 19.8, f"result 应为 19.8，实际为 {_ns.get(\'result\')}"'
        }
      },
      {
        id: "w1-4",
        title: "f-string 格式化与小数保留",
        concept: [
          { h: "为什么用 f-string？", p: "在引号前面写一个 f，就能直接在字符串里用 {变量} 插入数据，不用写一堆加号和 str()。" },
          { h: "考试最高频格式写法", p: "{val:.2f} 保留 2 位小数（如 4.50）；{rate:.1%} 自动乘 100 并加百分号（如 0.256 → 25.6%）；{name:<10} 左对齐占 10 格。" }
        ],
        syntax: 'avg = 4.268\nprint(f"Avg: {avg:.2f}")     # Avg: 4.27\nroi = 0.256\nprint(f"ROI: {roi:.1%}")     # ROI: 25.6%',
        example: 'item = "Coffee"\nprice = 38.5\ntax_rate = 0.08\ntotal = price * (1 + tax_rate)\nprint(f"{item} 含税价: {total:.2f} (税率 {tax_rate:.0%})")',
        walkthrough: [
          { line: 'f"{item} 含税价: {total:.2f}"', note: "大括号里写 :.2f 会把 41.580000 固定格式化成两位小数 41.58。" },
          { line: '{tax_rate:.0%}', note: "0.08 乘 100 并保留 0 位小数，输出 8%。" }
        ],
        practice: {
          prompt: "给定 earnings = 120000, cost = 80000，计算 roi = (earnings - cost) / cost，并用 f-string 打印精确文本：ROI: 50.00%",
          starter: 'earnings = 120000\ncost = 80000\nroi = (earnings - cost) / cost\n# TODO: 用 f-string 打印 "ROI: 50.00%"\n',
          solution: 'earnings = 120000\ncost = 80000\nroi = (earnings - cost) / cost\nprint(f"ROI: {roi:.2%}")',
          testCode: 'assert _out.strip() == "ROI: 50.00%", f"期望输出 \'ROI: 50.00%\'，实际输出: {_out.strip()!r}"'
        }
      }
    ]
  },

  {
    id: "w2",
    num: "02",
    title: "Week 2 · 字符串、列表与元组",
    lessons: [
      {
        id: "w2-1",
        title: "索引与切片（含头不含尾）",
        demo: "slice",
        concept: [
          { h: "索引从 0 开始，负索引从 -1 开始", p: "s[0] 是第 1 个字符，s[-1] 是最后 1 个字符。越界（如长度 6 却写 s[6]）会报 IndexError。" },
          { h: "切片 [start:end:step]", p: "永远包含 start、不包含 end！省略 start 默认从 0 开始（s[:3]），省略 end 默认到结尾（s[3:]）。" },
          { h: "步长与一键反转", p: "s[::2] 每隔一个取一次；s[::-1] 步长为 -1，直接把整个字符串或列表倒序反转！" }
        ],
        syntax: 's = "PYTHON"\ns[1:4]   # "YTH" (索引 1,2,3)\ns[:3]    # "PYT"\ns[-1]    # "N"\ns[::-1]  # "NOHTYP" (反转)',
        example: 'phone = "9876543219"\nformatted = f"({phone[:3]}) {phone[3:6]}-{phone[6:]}"\nprint("电话格式:", formatted)\nprint("倒序:", "PYTHON"[::-1])\nprint("隔位取:", "ABCDEF"[::2])',
        walkthrough: [
          { line: 'phone[:3]', note: "取索引 0,1,2 → \"987\"。" },
          { line: 'phone[3:6]', note: "取索引 3,4,5 → \"654\"（不含 6）。" },
          { line: 'phone[6:]', note: "从索引 6 一直取到结尾 → \"3219\"。" },
          { line: '"PYTHON"[::-1]', note: "步长 -1 反转字符串，这是 Exercise 6 与 Week 2 核心写法。" }
        ],
        practice: {
          prompt: "给定 digits = \"8521234567\"，用切片构造变量 result = \"(852) 123-4567\"，再把 digits 反转存入 rev，最后打印 result。",
          starter: 'digits = "8521234567"\n# TODO: 用切片构造 result 和反转 rev\nresult = \nrev = \nprint(result)\n',
          solution: 'digits = "8521234567"\nresult = f"({digits[:3]}) {digits[3:6]}-{digits[6:]}"\nrev = digits[::-1]\nprint(result)',
          testCode: 'assert _ns.get("result") == "(852) 123-4567", f"result 错误: {_ns.get(\'result\')!r}"\nassert _ns.get("rev") == "7654321258", f"rev 错误: {_ns.get(\'rev\')!r}"'
        }
      },
      {
        id: "w2-2",
        title: "字符串常用方法与转义符",
        concept: [
          { h: "文本清洗黄金连招", p: ".strip() 去掉首尾空格和换行符 \\n；.split(\",\") 按逗号拆成列表；.lower()/.upper() 统一大小写；.replace(旧, 新) 替换文字。" },
          { h: "用 .join() 把列表拼回字符串", p: "写法是 \"分隔符\".join(列表)，例如 \"-\".join([\"2026\", \"12\", \"04\"]) → \"2026-12-04\"。" },
          { h: "常见转义字符", p: "\\n 表示换行，\\t 表示制表符（对齐列），\\\\ 表示真正的反斜杠。" }
        ],
        syntax: 'line = "  Shanghai,42,38\\n"\nparts = line.strip().split(",")  # ["Shanghai", "42", "38"]\n"-".join(["A", "B", "C"])        # "A-B-C"',
        example: 'raw = "  Reach the stars.\\n"\nclean = raw.strip()\nwords = clean.split()\nprint("第一词:", words[0], "| 末词:", words[-1])\nprint("拼成连字符:", "-".join(words))',
        walkthrough: [
          { line: 'raw.strip()', note: "清掉前导空格和末尾换行符 \\n。" },
          { line: 'clean.split()', note: "不传参数默认按空白拆分成单词列表。" },
          { line: 'words[0], words[-1]', note: "轻松取出第一个词和最后一个词（Exercise 9 原题）。" }
        ],
        practice: {
          prompt: "给定 line = \"  HK,SZ,SH  \\n\"，先去首尾空格换行再按逗号拆分得到列表 cities，然后用 \" / \" 拼接存入 joined。",
          starter: 'line = "  HK,SZ,SH  \\n"\n# TODO: 生成 cities 列表和 joined 字符串\ncities = \njoined = \nprint(joined)\n',
          solution: 'line = "  HK,SZ,SH  \\n"\ncities = line.strip().split(",")\njoined = " / ".join(cities)\nprint(joined)',
          testCode: 'assert _ns.get("cities") == ["HK", "SZ", "SH"], f"cities 错误: {_ns.get(\'cities\')}"\nassert _ns.get("joined") == "HK / SZ / SH", f"joined 错误: {_ns.get(\'joined\')!r}"'
        }
      },
      {
        id: "w2-3",
        title: "列表操作与 sort() vs sorted()",
        concept: [
          { h: "列表常用增删与统计", p: "lst.append(x) 末尾添加；lst.remove(x) 按值删除；len(lst) 长度；max/min/sum 求极值与总和。" },
          { h: "sort() 与 sorted() 的核心区别（必考！）", p: "lst.sort() 直接修改原列表且返回 None（绝不能写 y = lst.sort()！）；sorted(lst) 返回排好序的新列表，原列表保持不变。" },
          { h: "嵌套列表（二维列表）", p: "grid = [[\"Apple\", \"USA\"], [\"Sony\", \"Japan\"]] 用两层方括号 grid[行][列] 访问。" }
        ],
        syntax: 'nums = [6, 2, 8, 0]\nnew_nums = sorted(nums, reverse=True)  # [8, 6, 2, 0]，nums 不变\nnums.sort()                            # 原地改为 [0, 2, 6, 8]，无返回值',
        example: 'nums = [6, 2, 8, 0]\nprint("最大:", max(nums), "个数:", len(nums), "总和:", sum(nums))\ndesc = sorted(nums, reverse=True)\nprint("sorted 降序:", desc, "| 原列表未变:", nums)\nnums.sort()\nprint("sort() 后原列表:", nums)',
        walkthrough: [
          { line: 'sorted(nums, reverse=True)', note: "返回新降序列表 [8, 6, 2, 0]，原列表 nums 不受影响。" },
          { line: 'nums.sort()', note: "直接修改 nums 本身，不要把它赋值给别的变量。" }
        ],
        practice: {
          prompt: "给定 scores = [72, 95, 84, 60]，使用 sorted() 创建降序新列表 top_down（保持原 scores 不变），并计算平均分存入 avg。",
          starter: 'scores = [72, 95, 84, 60]\n# TODO: 用 sorted() 降序排序存入 top_down，计算均值存入 avg\ntop_down = \navg = \nprint(top_down, avg)\n',
          solution: 'scores = [72, 95, 84, 60]\ntop_down = sorted(scores, reverse=True)\navg = sum(scores) / len(scores)\nprint(top_down, avg)',
          testCode: 'assert _ns.get("scores") == [72, 95, 84, 60], "原列表 scores 不能被原地修改，请使用 sorted()"\nassert _ns.get("top_down") == [95, 84, 72, 60], f"top_down 错误: {_ns.get(\'top_down\')}"\nassert abs(_ns.get("avg", 0) - 77.75) < 1e-6, f"avg 应为 77.75"'
        }
      },
      {
        id: "w2-4",
        title: "元组 Tuple 不可变与解包",
        concept: [
          { h: "元组和列表的区别", p: "列表用方括号 []，可以增删改；元组用圆括号 ()，一旦创建不能修改里面的元素（试图 t[0] = 9 会报 TypeError）。" },
          { h: "元组解包（Unpacking）", p: "可以把元组里的多个值一次拆给多个变量：a, b = (True, 4.5)。这在函数返回多个值（如期末 Q1）时非常常用！" }
        ],
        syntax: 'record = ("AI News", 4.5, True)\ntitle, avg, ready = record   # 一次解包三个变量',
        example: 'info = ("CityU", "IS5312", 2026)\nschool, code, year = info\nprint(f"{school} - {code} ({year})")\n# 单元素元组必须带逗号：\nsingle = (42,)\nprint(type(single))',
        walkthrough: [
          { line: 'school, code, year = info', note: "按顺序一一拆包赋值给三个变量。" },
          { line: 'single = (42,)', note: "只有一个元素的元组必须加逗号，否则 (42) 只是普通整数。" }
        ],
        practice: {
          prompt: "给定元组 res = (True, 4.3333)，把它解包成两个变量 ready 和 avg_score，并打印 \"Ready: True, Avg: 4.33\"。",
          starter: 'res = (True, 4.3333)\n# TODO: 解包为 ready, avg_score 并按要求打印\n',
          solution: 'res = (True, 4.3333)\nready, avg_score = res\nprint(f"Ready: {ready}, Avg: {avg_score:.2f}")',
          testCode: 'assert _ns.get("ready") is True and abs(_ns.get("avg_score", 0) - 4.3333) < 1e-6\nassert _out.strip() == "Ready: True, Avg: 4.33", f"输出不匹配: {_out.strip()!r}"'
        }
      }
    ]
  },

  {
    id: "w3",
    num: "03",
    title: "Week 3 · 条件判断与逻辑",
    lessons: [
      {
        id: "w3-1",
        title: "关系运算符与逻辑运算符",
        concept: [
          { h: "6 个关系运算符", p: "== 等于、!= 不等于、>、<、>=、<=，运算结果永远是布尔值 True 或 False。支持链式写法如 0 <= x <= 100。" },
          { h: "3 个逻辑运算符（纯 Python）", p: "and（且，全真才真）、or（或，一真即真）、not（取反）。注意：在 NumPy/Pandas 数组里要换成 & | ~！" },
          { h: "字符串比较与 ASCII", p: "字符串按字典序逐字符比 ASCII 码：大写 'A'-'Z' (65-90) 小于 小写 'a'-'z' (97-122)，所以 \"apple\" > \"Banana\" 为 True。" }
        ],
        syntax: 'score = 85\n60 <= score <= 100           # True\n(score % 5 == 0) and (score > 80)  # True\n"A" in "ABC"                 # True (成员判断)',
        example: 'ch = "K"\nis_upper_single = (len(ch) == 1) and ("A" <= ch <= "Z")\nprint("单个大写字母?", is_upper_single)\nprint("apple > Banana:", "apple" > "Banana")\nprint("ord(\'A\') =", ord("A"), "| ord(\'a\') =", ord("a"))',
        walkthrough: [
          { line: 'len(ch) == 1 and "A" <= ch <= "Z"', note: "Exercise 10 原题的核心校验逻辑。" },
          { line: '"apple" > "Banana"', note: "比较首字母 'a'(97) > 'B'(66)，结果为 True。" }
        ],
        practice: {
          prompt: "给定变量 n = 24，写一个布尔表达式赋给变量 ok：当 n 同时能被 6 和 8 整除，且 n > 0 时 ok 为 True。",
          starter: 'n = 24\n# TODO: 计算布尔变量 ok\nok = \nprint(ok)\n',
          solution: 'n = 24\nok = (n % 6 == 0) and (n % 8 == 0) and (n > 0)\nprint(ok)',
          testCode: 'assert _ns.get("ok") is True, "ok 应为 True"\nassert "%" in __user_code__, "请使用取余运算符 % 判断整除"'
        }
      },
      {
        id: "w3-2",
        title: "if / elif / else 与条件顺序",
        concept: [
          { h: "缩进与冒号规范", p: "if / elif / else 行尾必须有英文冒号 :，下一行统一缩进 4 个空格。" },
          { h: "为什么顺序极其重要？", p: "Python 从上往下检查，一旦命中第一个 True 的分支，后面的 elif 和 else 全部跳过！所以【最严格 / 多条件交集】必须写在最前面。" }
        ],
        syntax: 'if n % 6 == 0 and n % 8 == 0:\n    gift = "Pikacu"      # 交集必须放第一！\nelif n % 6 == 0:\n    gift = "Charmandir"\nelif n % 8 == 0:\n    gift = "Bulbasar"\nelse:\n    gift = "None"',
        example: 'for n in [48, 12, 16, 7]:\n    if n % 6 == 0 and n % 8 == 0:\n        gift = "Pikacu"\n    elif n % 6 == 0:\n        gift = "Charmandir"\n    elif n % 8 == 0:\n        gift = "Bulbasar"\n    else:\n        gift = "None"\n    print(n, "->", gift)',
        walkthrough: [
          { line: 'if n % 6 == 0 and n % 8 == 0:', note: "48 在这里直接命中 Pikacu；若把 %6==0 放第一行，48 会被误判成 Charmandir！" },
          { line: 'else: gift = "None"', note: "其余不满足任何条件的统一兜底。" }
        ],
        practice: {
          prompt: "给定分数 score = 83，按规则给 grade 赋值：>=90 为 \"A\"，>=80 为 \"B\"，>=70 为 \"C\"，否则为 \"F\"，并打印 grade。",
          starter: 'score = 83\n# TODO: 用 if / elif / else 给 grade 赋值\ngrade = ""\n\nprint(grade)\n',
          solution: 'score = 83\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelif score >= 70:\n    grade = "C"\nelse:\n    grade = "F"\nprint(grade)',
          testCode: 'assert _ns.get("grade") == "B", f"score=83 时 grade 应为 \'B\'，实际为 {_ns.get(\'grade\')!r}"\nassert "elif" in __user_code__, "请使用 if / elif / else 结构"'
        }
      },
      {
        id: "w3-3",
        title: "while 循环与防死循环",
        concept: [
          { h: "什么时候用 while？", p: "不知道要循环多少次、只知道“满足某条件就继续”（比如菜单循环、逆序遍历指针）时用 while。" },
          { h: "防死循环两要素", p: "① 循环体内必须改变条件变量（如 i -= 1），让条件最终变 False；② 菜单类 while True 必须配有 break 出口。" }
        ],
        syntax: 'text = "hello"\nrev, i = "", len(text) - 1\nwhile i >= 0:\n    rev += text[i]\n    i -= 1   # 绝不能忘！否则死循环',
        example: 'text = "IS5312"\nrev = ""\ni = len(text) - 1\nwhile i >= 0:\n    rev += text[i]\n    i -= 1\nprint("原串:", text, "| while反转:", rev)',
        walkthrough: [
          { line: 'i = len(text) - 1', note: "从最后一个字符的索引开始。" },
          { line: 'while i >= 0:', note: "只要还没走到第 0 个之前就继续。" },
          { line: 'i -= 1', note: "每轮往左移一位，最终 i=-1 正常退出（Exercise 12 原题）。" }
        ],
        practice: {
          prompt: "使用 while 循环把整数 1 到 10 累加到变量 total（应得 55），并打印 total。",
          starter: 'total = 0\ni = 1\n# TODO: 用 while 循环累加 1 到 10\n\nprint(total)\n',
          solution: 'total = 0\ni = 1\nwhile i <= 10:\n    total += i\n    i += 1\nprint(total)',
          testCode: 'assert _ns.get("total") == 55, f"total 应为 55，实际为 {_ns.get(\'total\')}"\nassert "while" in __user_code__, "请使用 while 循环实现"'
        }
      }
    ]
  },

  {
    id: "w4",
    num: "04",
    title: "Week 4 · for 循环与文件读写",
    lessons: [
      {
        id: "w4-1",
        title: "for 循环、range() 与累加器",
        concept: [
          { h: "for 遍历万物", p: "for x in 序列: 可以直接遍历 range()、字符串、列表、元组、文件行。" },
          { h: "range(start, stop, step)", p: "和切片一样【含头不含尾】！range(5) 是 0,1,2,3,4；range(1, 6) 是 1,2,3,4,5；range(0, 10, 2) 是 0,2,4,6,8。" },
          { h: "random.randint vs np.random.randint", p: "标准库 random.randint(1, 10) 包含 10；而 NumPy 的 np.random.randint(1, 10) 不包含 10（要含 10 必须写 11）！" }
        ],
        syntax: 'total = 0\nfor i in range(1, 11):   # 1..10\n    if i % 2 == 0:\n        total += i',
        example: 'nums = [12, 7, 20, 5, 8]\neven_sum = 0\nfor x in nums:\n    if x % 2 == 0:\n        even_sum += x\nprint("偶数和:", even_sum)\nprint("range(1,10,2):", list(range(1, 10, 2)))',
        walkthrough: [
          { line: 'even_sum = 0', note: "累加器必须在循环外面初始化为 0。" },
          { line: 'if x % 2 == 0: even_sum += x', note: "筛选偶数累加（12 + 20 + 8 = 40）。" }
        ],
        practice: {
          prompt: "用 for 循环遍历 range(1, 21)（1 到 20 含 20），计算所有能被 3 整除的数之和存入 ans，并打印 ans。",
          starter: 'ans = 0\n# TODO: 遍历 1 到 20，把能被 3 整除的数累加到 ans\n\nprint(ans)\n',
          solution: 'ans = 0\nfor i in range(1, 21):\n    if i % 3 == 0:\n        ans += i\nprint(ans)',
          testCode: 'assert _ns.get("ans") == 63, f"3+6+9+12+15+18 应为 63，实际为 {_ns.get(\'ans\')}"\nassert "for" in __user_code__, "请使用 for 循环"'
        }
      },
      {
        id: "w4-2",
        title: "break、continue、pass 与嵌套循环",
        concept: [
          { h: "三个控制语句对比", p: "break：立刻终止并跳出整个循环；continue：跳过本轮剩下代码，直接开始下一轮；pass：空占位符，啥都不做防止语法报错。" },
          { h: "嵌套循环", p: "外层每走 1 次，内层完整走完一轮（例如打印乘法表、遍历二维表格行和列）。" }
        ],
        syntax: 'for x in [1, -2, 3, 0, 5]:\n    if x < 0:\n        continue  # 跳过负数\n    if x == 0:\n        break     # 遇到 0 立刻停\n    print(x)',
        example: 'kept = []\nfor x in [4, -1, 7, -3, 0, 9]:\n    if x < 0:\n        continue\n    if x == 0:\n        break\n    kept.append(x)\nprint("保留结果:", kept)',
        walkthrough: [
          { line: 'if x < 0: continue', note: "跳过 -1 和 -3，不执行 append。" },
          { line: 'if x == 0: break', note: "碰到 0 立刻退出循环，后面的 9 不再处理。" }
        ],
        practice: {
          prompt: "遍历列表 nums = [5, -2, 8, -1, 10, 99, 3]，跳过所有负数，遇到 99 时立刻 break 停止，把其余正数依次 append 到 result 列表。",
          starter: 'nums = [5, -2, 8, -1, 10, 99, 3]\nresult = []\n# TODO: 用 continue 跳过负数，用 break 在 99 处停止\n\nprint(result)\n',
          solution: 'nums = [5, -2, 8, -1, 10, 99, 3]\nresult = []\nfor x in nums:\n    if x < 0:\n        continue\n    if x == 99:\n        break\n    result.append(x)\nprint(result)',
          testCode: 'assert _ns.get("result") == [5, 8, 10], f"期望 [5, 8, 10]，实际 {_ns.get(\'result\')}"'
        }
      },
      {
        id: "w4-3",
        title: "with open() 读写文本文件",
        concept: [
          { h: "为什么推荐 with open()？", p: "用 with open(文件名, 模式) as f: 离开缩进块会自动关闭文件，不怕忘记 f.close()。" },
          { h: "3 种打开模式", p: "\"r\" 只读（默认）；\"w\" 覆盖写（新建或清空原文件！）；\"a\" 追加写（保留原内容在末尾接着写）。" },
          { h: "逐行读取标准套路", p: "for line in f: 每次读一行，末尾自带换行符 \\n，先 line.strip() 再 .split()。" }
        ],
        syntax: 'with open("names.txt", "r") as f:\n    for line in f:\n        print(line.strip())',
        example: '# 这里读取内置的课程真实文件 names.txt！\nwith open("names.txt", "r") as f:\n    text = f.read().strip()\nnames = [x.strip() for x in text.split(";") if x.strip()]\nprint("总名字数:", len(names), "| 前5个:", names[:5])',
        walkthrough: [
          { line: 'open("names.txt", "r")', note: "打开内置的 Week 9/Ex 31 真实课程文件 names.txt。" },
          { line: 'text.split(";")', note: "names.txt 用分号分隔名字，拆成列表后统计数量。" }
        ],
        practice: {
          prompt: "用 with open(\"demo_out.txt\", \"w\") 写入两行文字（第一行 \"Alice\"、第二行 \"Bob\"），然后再用 \"r\" 模式读回，把去掉换行后的各行存入列表 lines。",
          starter: '# Step 1: 写入 demo_out.txt\nwith open("demo_out.txt", "w") as f:\n    f.write("Alice\\nBob\\n")\n\n# Step 2: 用 with open(..., "r") 读取每行并 .strip() 存入 lines\nlines = []\n# TODO:\n\nprint(lines)\n',
          solution: 'with open("demo_out.txt", "w") as f:\n    f.write("Alice\\nBob\\n")\n\nlines = []\nwith open("demo_out.txt", "r") as f:\n    for line in f:\n        lines.append(line.strip())\nprint(lines)',
          testCode: 'assert _ns.get("lines") == ["Alice", "Bob"], f"lines 应为 [\'Alice\', \'Bob\']，实际 {_ns.get(\'lines\')}"'
        }
      }
    ]
  },

  {
    id: "w5",
    num: "05",
    title: "Week 5 · 函数、集合与字典",
    lessons: [
      {
        id: "w5-1",
        title: "def 函数、return 与作用域/传址",
        concept: [
          { h: "return vs print（最重要区别）", p: "print() 只是把结果印在屏幕上，函数交回的值是 None；想让调用者拿去继续运算（如 x = f(5)），必须写 return！" },
          { h: "一次返回多个值", p: "return a + b, a - b 会自动打包成元组，调用处用 s, d = calc(10, 4) 直接接住。" },
          { h: "传值（不可变）vs 传址（可变）", p: "传 int/str 进函数改参数不影响外面；但传 list/dict 进函数调用 .append() 会直接修改外部原对象！" }
        ],
        syntax: 'def calc(a, b):\n    return a + b, a - b, a * b\n\ns, d, p = calc(10, 4)',
        example: 'def calc(a, b):\n    return a + b, a - b, a * b\n\ns, d, p = calc(10, 4)\nprint("和/差/积:", s, d, p)\n\ndef add_item(lst):\n    lst.append("new")\n\nbox = ["old"]\nadd_item(box)\nprint("外部列表被修改:", box)',
        walkthrough: [
          { line: 'return a + b, a - b, a * b', note: "Exercise 15 原题：用逗号一次返回三个值。" },
          { line: 'add_item(box)', note: "列表是可变对象，函数内 append 直接改变了外部 box。" }
        ],
        practice: {
          prompt: "定义函数 stats(nums)，接收数字列表，返回元组 (最大值, 最小值, 平均值)。测试调用 stats([4, 8, 6]) 应返回 (8, 4, 6.0)。",
          starter: 'def stats(nums):\n    # TODO: 返回 (最大值, 最小值, 平均值)\n    pass\n\nprint(stats([4, 8, 6]))\n',
          solution: 'def stats(nums):\n    return max(nums), min(nums), sum(nums) / len(nums)\n\nprint(stats([4, 8, 6]))',
          testCode: 'fn = _ns.get("stats")\nassert callable(fn), "请定义函数 stats(nums)"\nassert fn([4, 8, 6]) == (8, 4, 6.0), f"stats([4,8,6]) 返回了 {fn([4,8,6])}"\nassert fn([10, 20]) == (20, 10, 15.0)'
        }
      },
      {
        id: "w5-2",
        title: "字典计数神器 .get() 与遍历",
        demo: "dict",
        concept: [
          { h: "字典 {key: value}", p: "按名字（key）秒查对应的值（value）。查不存在的 key 用 d[k] 会报 KeyError，改用 d.get(k, 默认值) 绝对安全！" },
          { h: "词频/字母频次万能模板", p: "counts[w] = counts.get(w, 0) + 1：如果 w 没出现过就当 0，加 1 存回去，一行搞定统计！" },
          { h: "遍历键值对", p: "for k, v in d.items(): 同时拿到键和值。" }
        ],
        syntax: 'counts = {}\nfor w in ["cat", "dog", "cat"]:\n    counts[w] = counts.get(w, 0) + 1\n# {"cat": 2, "dog": 1}',
        example: 'sentence = "banana"\nfreq = {}\nfor ch in sentence:\n    freq[ch] = freq.get(ch, 0) + 1\nfor k, v in freq.items():\n    print(f"{k}: {v}次")',
        walkthrough: [
          { line: 'freq[ch] = freq.get(ch, 0) + 1', note: "首次遇到 'b' 时 get 返回 0 → 变 1；再次遇到 'a' 时 get 返回 1 → 变 2。" },
          { line: 'for k, v in freq.items():', note: "遍历每个字母和它的出现次数。" }
        ],
        practice: {
          prompt: "统计列表 words = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"] 中每个单词出现的次数，存入字典 counts 并打印。",
          starter: 'words = ["py", "ai", "py", "data", "ai", "py"]\ncounts = {}\n# TODO: 用 .get() 统计每个词的出现次数\n\nprint(counts)\n',
          solution: 'words = ["py", "ai", "py", "data", "ai", "py"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)',
          testCode: 'assert _ns.get("counts") == {"py": 3, "ai": 2, "data": 1}, f"counts 错误: {_ns.get(\'counts\')}"'
        }
      },
      {
        id: "w5-3",
        title: "集合 Set 去重与集合运算",
        concept: [
          { h: "集合的特点", p: "用花括号 {1, 2, 3} 或 set(列表) 创建，自动去除重复元素（注意：建空集合必须写 set()，因为 {} 是空字典！）。" },
          { h: "三大集合运算", p: "并集 A | B（合在一起去重）、交集 A & B（共同拥有的）、差集 A - B（A 有而 B 没有的）。" }
        ],
        syntax: 'A = {1, 2, 3}\nB = {2, 3, 4}\nA | B   # {1, 2, 3, 4} 并集\nA & B   # {2, 3}       交集\nA - B   # {1}          差集',
        example: 'cities = ["HK", "SZ", "HK", "SH", "SZ"]\nunique_cities = set(cities)\nprint("去重后:", unique_cities, "| 个数:", len(unique_cities))\nA, B = {1, 2, 3}, {2, 3, 4}\nprint("交集:", A & B, "| 差集:", A - B)',
        walkthrough: [
          { line: 'set(cities)', note: "瞬间去除重复城市。" },
          { line: 'A & B, A - B', note: "交集与差集常用于 Exercise 16/19/22。" }
        ],
        practice: {
          prompt: "给定 l1 = [10, 20, 30, 40] 和 l2 = [30, 40, 50]，用集合运算求出两者的交集 common 和只属于 l1 的差集 only_l1。",
          starter: 'l1 = [10, 20, 30, 40]\nl2 = [30, 40, 50]\n# TODO: 用 set() 求交集 common 和差集 only_l1\ncommon = \nonly_l1 = \nprint(common, only_l1)\n',
          solution: 'l1 = [10, 20, 30, 40]\nl2 = [30, 40, 50]\ncommon = set(l1) & set(l2)\nonly_l1 = set(l1) - set(l2)\nprint(common, only_l1)',
          testCode: 'assert _ns.get("common") == {30, 40}, f"common 错误: {_ns.get(\'common\')}"\nassert _ns.get("only_l1") == {10, 20}, f"only_l1 错误: {_ns.get(\'only_l1\')}"'
        }
      }
    ]
  },

  {
    id: "w6",
    num: "06",
    title: "Week 6 · Lambda、递归与推导式",
    lessons: [
      {
        id: "w6-1",
        title: "Lambda 匿名函数与列表/字典推导式",
        concept: [
          { h: "Lambda 一行短函数", p: "格式：lambda 参数: 表达式（自动返回结果，不能写 return）。适合只需写一行的小逻辑。" },
          { h: "三种推导式（极高频！）", p: "列表推导 [表达式 for x in 序列 if 条件]；集合推导 {x for ...}；字典推导 {k: v for ...}。把 4 行 for+if+append 浓缩成清晰的一行！" }
        ],
        syntax: 'square = lambda x: x ** 2\n[w.upper() for w in words if len(w) > 2]   # 列表推导\n{x for x in range(101) if x % 2 == 0}     # 集合推导\n{x: x**2 for x in [1, 2, 3]}              # 字典推导',
        example: 'words = ["hi", "python", "ai", "data"]\nlong_upper = [w.upper() for w in words if len(w) > 2]\nsq_map = {n: n ** 2 for n in range(1, 5)}\nprint("筛选转大写:", long_upper)\nprint("平方字典:", sq_map)',
        walkthrough: [
          { line: '[w.upper() for w in words if len(w) > 2]', note: "Exercise 21 原题：先筛长度>2，再转大写。" },
          { line: '{n: n ** 2 for n in range(1, 5)}', note: "生成 {1: 1, 2: 4, 3: 9, 4: 16}。" }
        ],
        practice: {
          prompt: "用列表推导式从 nums = [1, 2, 3, 4, 5, 6] 中筛出所有偶数并各自乘以 10，存入 result（应得 [20, 40, 60]）。",
          starter: 'nums = [1, 2, 3, 4, 5, 6]\n# TODO: 一行列表推导式\nresult = \nprint(result)\n',
          solution: 'nums = [1, 2, 3, 4, 5, 6]\nresult = [x * 10 for x in nums if x % 2 == 0]\nprint(result)',
          testCode: 'assert _ns.get("result") == [20, 40, 60], f"result 错误: {_ns.get(\'result\')}"\nassert "[" in __user_code__ and "for" in __user_code__, "请使用列表推导式"'
        }
      },
      {
        id: "w6-2",
        title: "递归函数（Base Case）与 yield 生成器",
        concept: [
          { h: "递归的两大要素", p: "函数调用自己叫递归。必须写两块：① 终止条件 Base Case（不写会无限调用报 RecursionError）；② 缩小问题规模的递归调用。" },
          { h: "yield 生成器", p: "把函数里的 return 换成 yield，调用它不会一次算完所有结果，而是每次 next() 或 for 循环按需吐出一个值，省内存。" }
        ],
        syntax: 'def rec_sum(n):\n    if n <= 0:            # Base Case 出口\n        return 0\n    return n + rec_sum(n - 1)',
        example: 'def rec_sum(n):\n    if n <= 0:\n        return 0\n    return n + rec_sum(n - 1)\n\ndef is_palindrome(s):\n    if len(s) <= 1:\n        return True\n    return s[0] == s[-1] and is_palindrome(s[1:-1])\n\nprint("1..5 递归和:", rec_sum(5))\nprint("level 回文?", is_palindrome("level"))',
        walkthrough: [
          { line: 'if n <= 0: return 0', note: "递归出口，保证最终停下来。" },
          { line: 'is_palindrome(s[1:-1])', note: "Week 6 课堂练习：首尾相等且去掉首尾后仍是回文。" }
        ],
        practice: {
          prompt: "写一个递归函数 power(base, exp) 计算 base 的 exp 次方（exp 为非负整数；Base Case：exp == 0 返回 1），测试 power(2, 5) 应返回 32。",
          starter: 'def power(base, exp):\n    # TODO: 写 Base Case 与递归调用（不要直接用 **）\n    pass\n\nprint(power(2, 5))\n',
          solution: 'def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)\n\nprint(power(2, 5))',
          testCode: 'fn = _ns.get("power")\nassert callable(fn) and fn(2, 5) == 32 and fn(3, 0) == 1 and fn(5, 3) == 125\nassert "**" not in __user_code__, "请用递归而非 ** 实现"'
        }
      }
    ]
  }
];
