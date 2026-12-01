/* IS5312 Systematic Curriculum (WEEKS_PART1) — Concise Mental Models & Exam-Style Practices */
const WEEKS_PART1 = [
  {
    "id": "w1",
    "num": "01",
    "title": "Week 1 · Python 入门与运算",
    "lessons": [
      {
        "id": "w1-1",
        "title": "变量、数据类型与 print 输出",
        "concept": [
          {
            "h": "变量赋值与 4 种基本类型（无需 import）",
            "p": "Python 内置即可使用，无需 import。用 = 把右侧的值存入左侧变量（如 score = 92），命名区分大小写、不能数字开头，避开 str/list/sum 等内置名。4 种基础类型：int（整数 92）、float（小数 3.14）、str（带引号文本 \"Ada\"）、bool（True/False）；内置函数 type(x) 作用于任意值，返回其类型。注意普通除法 / 即使能整除也会返回 float。"
          },
          {
            "h": "print() 的 sep 与 end（仅打印，不返回值）",
            "p": "print(a, b) 把传入的值输出到屏幕（函数本身返回 None），默认用单个空格分隔并在结尾换行。参数 sep 修改项间分隔符（如 sep=\" -> \"），end 修改结尾字符（如 end=\" | \" 可取消换行，让下一条 print 接在同一行）。"
          }
        ],
        "syntax": "# 无需 import，Python 内置语法与函数\nname = \"Ada\"                            # str 字符串（必须带引号）\nage = 20                                # int 整数\ngpa = 3.85                              # float 浮点数\nis_pass = True                          # bool 布尔值（首字母大写）\nprint(name, age, sep=\": \", end=\" | \")   # sep 改分隔符，end 取消默认换行\nprint(type(age), type(age / 2))         # <class 'int'> <class 'float'>",
        "example": "# --- 块 1：定义变量与 print 的 sep / end ---\nname = \"Ada\"                            # 定义字符串变量 name（带引号为 str）\nscore = 92                              # 定义整数变量 score（无小数点为 int）\nprint(\"姓名:\", name)                    # print 默认用空格连接各项，并在末尾换行\nprint(name, score, sep=\" -> \", end=\" | \")  # sep 改中间分隔符，end 取消换行接下一行\nprint(\"通过:\", True)                    # 紧接上一行末尾继续打印布尔值 True\n\n# --- 块 2：用 type() 查看类型（/ 恒为 float） ---\nhalf = score / 2                        # 普通除法 / 即使整除也返回浮点数 46.0\nprint(\"half 的值:\", half)               # 打印计算结果 46.0\nprint(\"各变量类型:\", type(name), type(score), type(half))  # 依次查看 str、int、float",
        "walkthrough": [
          {
            "line": "name = \"Ada\"; score = 92",
            "note": "带引号的是字符串 str，纯数字无小数点是 int。"
          },
          {
            "line": "print(name, score, sep=\" -> \", end=\" | \")",
            "note": "sep 把中间空格换为 \" -> \"，end=\" | \" 取消换行让下一条 print 接在同一行。"
          },
          {
            "line": "half = score / 2; type(half)",
            "note": "普通除法 / 永远返回浮点数 float（46.0），而非整数 46。"
          }
        ],
        "practice": {
          "prompt": "定义变量 course = \"IS5312\" 和 credits = 3，在一行中精确输出：IS5312: 3。",
          "starter": "# Write your complete code below (define variables and print the output)\n",
          "solution": "# Step 1: Define variables\ncourse = \"IS5312\"\ncredits = 3\n\n# Step 2: Print in the required format\nprint(course, credits, sep=\": \")",
          "testCode": "assert _match_str([_out], \"IS5312: 3\", \"打印输出\"), f\"期望打印 'IS5312: 3'，实际输出: {_out.strip()!r}\"\nassert \"course\" in _ns, \"未找到变量 course，请检查拼写\"\nassert _ns[\"course\"] == \"IS5312\", f\"course 应为字符串 'IS5312'，实际为 {_ns['course']!r}\"\nassert \"credits\" in _ns, \"未找到变量 credits，请检查拼写\"\nassert _ns[\"credits\"] == 3 and type(_ns[\"credits\"]) is int, f\"credits 应为整数 3（不要加引号），实际为 {_ns['credits']!r}（类型：{type(_ns['credits']).__name__}）\"",
          "enPrompt": "Create two variables: course = \"IS5312\" and credits = 3. Print them on a single line in the exact format: IS5312: 3.",
          "hint": "可以用 print(course, credits, sep=\": \") 或 f-string 实现。"
        }
      },
      {
        "id": "w1-2",
        "title": "算术运算、优先级与 // %",
        "concept": [
          {
            "h": "7 个算术运算符与优先级（无需 import）",
            "p": "Python 内置算术运算符作用于数值（int/float）并返回计算结果：+ - *、/（普通除法，结果恒为 float）、//（整除，返回整数商）、%（取余，返回余数）、**（乘方）。优先级从高到低：() > ** > * / // % > + -，拿不准时直接加括号明确顺序。"
          },
          {
            "h": "// 与 % 的高频用途",
            "p": "整除 // 取“完整份数”，取余 % 取“除完剩下的部分”。两大考场场景：① 判断整除或奇偶用 x % k == 0（偶数 x % 2 == 0）；② 时间/单位换算（如 16 天 = 16 // 7 周零 16 % 7 天）。"
          }
        ],
        "syntax": "# 无需 import，直接对数字运算\n10 / 2          # 5.0 (普通除法恒返回 float)\n10 // 3         # 3   (整除商：10 里有 3 个完整的 3)\n10 % 3          # 1   (余数：10 除以 3 余 1)\n2 ** 3          # 8   (乘方：2 的 3 次方)\n12 % 4 == 0     # True (判断 12 能否被 4 整除)",
        "example": "# --- 块 1：用 // 和 % 做天数换算 ---\ntotal_days = 16                         # 总天数（int）\nweeks = total_days // 7                 # // 取完整周数：16 除以 7 的整数商为 2\nremain = total_days % 7                 # % 取剩余天数：16 除以 7 的余数为 2\nprint(total_days, \"天 =\", weeks, \"周零\", remain, \"天\")  # 输出换算结果\nprint(\"16 是偶数吗?\", total_days % 2 == 0)  # 余数为 0 表示能被 2 整除 -> True\n\n# --- 块 2：算术优先级与括号对比 ---\nno_paren = 2 + 3 * 2 ** 2               # 先算 2**2=4，再算 3*4=12，最后 2+12=14\nwith_paren = (2 + 3) * 2 ** 2           # 括号优先：先算 2+3=5，再算 5*4=20\nprint(\"不加括号:\", no_paren, \"| 加括号:\", with_paren)  # 对比两种结果",
        "walkthrough": [
          {
            "line": "weeks = total_days // 7; remain = total_days % 7",
            "note": "16 // 7 得完整周数 2，16 % 7 得剩余天数 2。"
          },
          {
            "line": "total_days % 2 == 0",
            "note": "余数为 0 即能被整除，常用于判断奇偶或倍数。"
          },
          {
            "line": "2 + 3 * 2 ** 2 vs (2 + 3) * 2 ** 2",
            "note": "优先级 ** > * > +，前者得 14，加括号改变顺序后得 20。"
          }
        ],
        "practice": {
          "prompt": "定义 total_minutes = 135，分别计算完整小时数（存入 hours）与剩余分钟数（存入 minutes），最后打印 hours 和 minutes。",
          "starter": "# Write your complete code below (from defining total_minutes to printing output)\n",
          "solution": "# Step 1: Define total minutes\ntotal_minutes = 135\n\n# Step 2: Compute full hours and remaining minutes\nhours = total_minutes // 60\nminutes = total_minutes % 60\n\n# Step 3: Print the results\nprint(hours, minutes)",
          "testCode": "if \"hours\" in _ns and \"minutes\" in _ns:\n    assert _ns[\"hours\"] == 2 and type(_ns[\"hours\"]) is int, f\"hours 应为整数 2（请用整除 //），实际为 {_ns['hours']!r}\"\n    assert _ns[\"minutes\"] == 15 and type(_ns[\"minutes\"]) is int, f\"minutes 应为整数 15（请用取余 %），实际为 {_ns['minutes']!r}\"\nelif \"2\" in _out.split() and \"15\" in _out.split():\n    _notes.append(\"计算和输出结果（2 和 15）正确！若考题指定了变量名 hours / minutes，考试时建议按要求赋值保留步骤分。\")\nelse:\n    assert False, f\"请计算 135 分钟对应的完整小时数 (2) 和剩余分钟数 (15) 并打印，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define total_minutes = 135. Compute the full hours (assign to hours) and remaining minutes (assign to minutes), then print hours and minutes.",
          "hint": "完整小时数用整除 // 60，剩余分钟数用取余 % 60。"
        }
      },
      {
        "id": "w1-3",
        "title": "类型转换、abs/round 与 input()",
        "concept": [
          {
            "h": "input() 恒返回 str 与显式类型转换（无需 import）",
            "p": "内置函数 input() 无论用户输入数字还是文字，返回值一律是字符串 str。不转换直接相加会拼串（\"12\" + \"8\" -> \"128\"）。数值运算前必须用 int(s) 或 float(s) 转为数值（返回新值，不改原变量）；含小数点的字符串不能直接 int(\"7.9\")，须先转 float 再转 int，即 int(float(\"7.9\"))。"
          },
          {
            "h": "int() 截断 vs round() 舍入与 abs()",
            "p": "均内置无需 import，作用于数值并返回新数值：int(7.9) 直接舍去小数部分得 7；round(3.146, 2) 按位数舍入得 3.15（不写第 2 参数则取整）；abs(-4.5) 返回绝对值 4.5；数字需拼入字符串时用 str(x) 转换。"
          }
        ],
        "syntax": "# 无需 import，均为 Python 内置函数\nprice = float(\"19.9\")       # 字符串转浮点数 -> 19.9\nqty = int(\"3\")              # 纯整数字符串转 int -> 3\nwhole = int(float(\"7.9\"))   # 小数串先 float 再 int -> 7（直接 int(\"7.9\") 会报错）\nround(3.146, 2)             # 保留 2 位小数 -> 3.15\nabs(-8.5)                   # 求绝对值 -> 8.5",
        "example": "# --- 块 1：字符串拼接 vs 数值类型转换 ---\nraw_a = \"12\"                            # 模拟 input() 读入的数字字符串（类型为 str）\nraw_b = \"8\"                             # 另一个数字字符串（类型为 str）\nprint(\"不转换直接加:\", raw_a + raw_b)    # str + str 执行拼接 -> \"128\"\nprint(\"转 int 后相加:\", int(raw_a) + int(raw_b))  # 转为 int 后执行数学加法 -> 20\nprint(\"小数串取整:\", int(float(\"7.9\"))) # 小数串须先 float() 再 int() -> 7\n\n# --- 块 2：int() 截断、round() 舍入与 abs() ---\nval = 7.9                               # 定义浮点数 7.9\nprint(\"int(7.9) 截断:\", int(val), \"| round(7.9) 舍入:\", round(val))  # 7 vs 8\nprint(\"round 留2位:\", round(3.146, 2))  # 保留两位小数 -> 3.15\nprint(\"abs(-4.5) 绝对值:\", abs(-4.5))   # 负数取绝对值 -> 4.5",
        "walkthrough": [
          {
            "line": "raw_a + raw_b vs int(raw_a) + int(raw_b)",
            "note": "两个 str 相加是拼串 \"128\"，转为 int 后才是数学和 20。"
          },
          {
            "line": "int(float(\"7.9\"))",
            "note": "带小数点的字符串不能直接 int(\"7.9\")，必须先 float() 再 int()。"
          },
          {
            "line": "int(val) vs round(val)",
            "note": "int(7.9) 直接截断小数得 7，round(7.9) 舍入得 8；abs(-4.5) 得 4.5。"
          }
        ],
        "practice": {
          "prompt": "定义两个字符串变量 s1 = \"15.5\" 和 s2 = \"4.25\"，依次转为浮点数相加，并用 round() 保留 1 位小数存入 result，最后打印 result。",
          "starter": "# Write your complete code below (from defining s1, s2 to printing result)\n",
          "solution": "# Step 1: Define the two string variables\ns1 = \"15.5\"\ns2 = \"4.25\"\n\n# Step 2: Convert strings to float\nnum1 = float(s1)\nnum2 = float(s2)\n\n# Step 3: Add and round to 1 decimal place\ntotal = num1 + num2\nresult = round(total, 1)\n\n# Step 4: Print the result\nprint(result)",
          "testCode": "if \"result\" in _ns:\n    assert _ns[\"result\"] == 19.8, f\"result 应为 19.8，实际为 {_ns['result']!r}（类型：{type(_ns['result']).__name__}）\"\nelif any(v == 19.8 for v in _ns.values()) or \"19.8\" in _out:\n    _notes.append(\"你的计算和输出（19.8）完全正确！若考题明确要求存入变量 result，考试时记得赋值保存步骤分。\")\nelse:\n    assert False, f\"期望得到结果 19.8，当前输出为: {_out.strip()!r}（请检查 float 转换与 round(..., 1)）\"",
          "enPrompt": "Define two string variables s1 = \"15.5\" and s2 = \"4.25\". Convert both to float, calculate their sum, round the result to 1 decimal place (assign to result), and print result.",
          "hint": "先分别用 float() 转换，再相加，最后用 round(total, 1) 取 1 位小数。"
        }
      },
      {
        "id": "w1-4",
        "title": "f-string 格式化与小数保留",
        "concept": [
          {
            "h": "f-string 字符串插值（无需 import）",
            "p": "Python 内置语法，无需 import。在引号前加 f（如 f\"Avg: {val}\"），花括号 {} 内可直接放变量或表达式，Python 会自动转为文本并返回一个新的 str（不会改变原数值变量本身），免去繁琐的 str() 和 + 拼接。"
          },
          {
            "h": "考试高频格式说明符（冒号后写规则）",
            "p": "在 {} 内加冒号指定输出样式：{val:.2f} 固定保留 2 位小数；{rate:.2%} 自动乘 100 并加百分号；{amt:,.2f} 加千分位逗号并保留 2 位小数；{sid:04d} 整数左侧补零至 4 位。"
          }
        ],
        "syntax": "# 无需 import，Python 3 内置 f-string 语法\navg = 4.268\nprint(f\"Avg: {avg:.2f}\")          # 保留 2 位小数 -> Avg: 4.27\nroi = 0.256\nprint(f\"ROI: {roi:.1%}\")          # 乘 100 转百分比 -> ROI: 25.6%\nprint(f\"ID-{42:04d}\")             # 补零到 4 位 -> ID-0042\nprint(f\"Sales: ${12500.5:,.2f}\")  # 千分位 + 2 位小数 -> Sales: $12,500.50",
        "example": "# --- 块 1：保留小数 (:.2f) 与百分比 (:.0%) ---\nitem = \"Coffee\"                         # 商品名称（str）\nprice = 38.5                            # 未税单价（float）\ntax_rate = 0.08                         # 税率 8%（float）\ntotal = price * (1 + tax_rate)          # 计算含税总价 -> 41.58\nprint(f\"{item} 含税价: {total:.2f} (税率 {tax_rate:.0%})\")  # :.2f 留两位，:.0% 转 8%\n\n# --- 块 2：整数补零 (:04d) 与千分位 (:,.2f) ---\norder_no = 7                            # 订单编号（int）\nrevenue = 1250000.5                     # 营收金额（float）\nprint(f\"单号 #{order_no:04d} | 营收: ${revenue:,.2f}\")  # 格式化为 #0007 与 $1,250,000.50",
        "walkthrough": [
          {
            "line": "{total:.2f} 与 {tax_rate:.0%}",
            "note": "total 固定输出两位小数 41.58，0.08 自动乘 100 并保留 0 位小数输出 8%。"
          },
          {
            "line": "{order_no:04d}",
            "note": "整数 7 不足 4 位时在左侧补零，格式化为 0007。"
          },
          {
            "line": "{revenue:,.2f}",
            "note": "自动添加千分位逗号并补齐两位小数，输出 1,250,000.50。"
          }
        ],
        "practice": {
          "prompt": "定义 earnings = 120000 和 cost = 80000，计算 roi = (earnings - cost) / cost，并用 f-string 精确打印：ROI: 50.00%",
          "starter": "# Write your complete code below (define earnings & cost, compute roi, and print)\n",
          "solution": "# Step 1: Define earnings and cost\nearnings = 120000\ncost = 80000\n\n# Step 2: Calculate ROI\nprofit = earnings - cost\nroi = profit / cost\n\n# Step 3: Format and print as percentage\noutput = f\"ROI: {roi:.2%}\"\nprint(output)",
          "testCode": "assert _match_str([_out], \"ROI: 50.00%\", \"打印输出\"), f\"期望打印 'ROI: 50.00%'，实际输出: {_out.strip()!r}\"\nif \"roi\" not in _ns:\n    _notes.append(\"输出格式正确！建议把中间计算结果也存入变量 roi，方便考场拿步骤分。\")",
          "enPrompt": "Define earnings = 120000 and cost = 80000. Compute roi = (earnings - cost) / cost, then use an f-string to print the exact line: ROI: 50.00%",
          "hint": "百分比保留两位小数可使用 f\"{roi:.2%}\"。"
        }
      }
    ]
  },
  {
    "id": "w2",
    "num": "02",
    "title": "Week 2 · 字符串、列表与元组",
    "lessons": [
      {
        "id": "w2-1",
        "title": "索引与切片（含头不含尾）",
        "demo": "slice",
        "concept": [
          {
            "h": "字符串的构成、不可变性与遍历（无需 import）",
            "p": "Python 内置类型，无需 import。字符串 str 由一个个字符按顺序排列而成，且不可原地修改单个字符（写 s[0] = \"A\" 会报 TypeError，需拼接生成新串）；用 for ch in s 遍历时，按顺序每次吐出 1 个字符。"
          },
          {
            "h": "索引与切片 [start:stop:step]（含头不含尾）",
            "p": "作用于 str（以及列表、元组），返回切出的新子串/新列表（不改动原对象）。正向索引从 0 开始，负索引从末尾 -1 开始；切片永远含头不含尾（不包含 stop 位置）：s[:3] 取前 3 个，s[-3:] 取后 3 个，s[1:-1] 去首尾，s[::2] 隔位取，s[::-1] 一键反转。"
          }
        ],
        "syntax": "# 无需 import，适用于 str / list / tuple\ns = \"PYTHON\"\ns[0], s[-1]   # 'P', 'N'      (首字符与末字符)\ns[1:4]        # \"YTH\"         (取索引 1,2,3，不含 4)\ns[:3], s[3:]  # \"PYT\", \"HON\"  (前 3 个与第 4 个到末尾)\ns[::2]        # \"PTO\"         (步长为 2，隔位取)\ns[::-1]       # \"NOHTYP\"      (步长为 -1，反转整串)",
        "example": "# --- 块 1：正负索引与含头不含尾切片 ---\nphone = \"9876543219\"                    # 定义 10 位数字字符串（索引 0 到 9）\nprint(\"首尾字符:\", phone[0], phone[-1])  # 正向 0 取首字符 '9'，负向 -1 取末字符 '9'\narea = phone[:3]                        # 切出索引 0,1,2（不含 3）-> \"987\"\nmid = phone[3:6]                        # 切出索引 3,4,5（不含 6）-> \"654\"\nlast = phone[6:]                        # 从索引 6 切到末尾 -> \"3219\"\nformatted = f\"({area}) {mid}-{last}\"    # 用 f-string 拼出标准电话格式\nprint(\"电话格式:\", formatted)           # 输出: (987) 654-3219\n\n# --- 块 2：步长隔位取与一键反转 ---\nword = \"PYTHON\"                         # 定义示例字符串\nprint(\"反转整串:\", word[::-1])          # 步长 -1 从右往左取 -> \"NOHTYP\"\nprint(\"隔位取值:\", \"ABCDEF\"[::2])       # 步长 2 依次取索引 0,2,4 -> \"ACE\"\nprint(\"去首尾:\", word[1:-1])            # 索引 1 到倒数第 2 位（不含 -1）-> \"YTHO\"",
        "walkthrough": [
          {
            "line": "phone[:3], phone[3:6], phone[6:]",
            "note": "含头不含尾地依次切出索引 0~2(\"987\")、3~5(\"654\")、6~末尾(\"3219\")。"
          },
          {
            "line": "word[::-1]",
            "note": "步长为 -1 直接反转整串，返回新字符串 \"NOHTYP\"，原串 word 不变。"
          },
          {
            "line": "\"ABCDEF\"[::2] 与 word[1:-1]",
            "note": "步长 2 每隔一个取一次得 \"ACE\"；[1:-1] 去掉首尾两字符得 \"YTHO\"。"
          }
        ],
        "practice": {
          "prompt": "定义 digits = \"8521234567\"，用切片构造变量 result = \"(852) 123-4567\"，再将 digits 反转存入 rev，最后打印 result 和 rev。",
          "starter": "# Write your complete code below (define digits, slice into result & rev, and print)\n",
          "solution": "# Step 1: Define the digit string\ndigits = \"8521234567\"\n\n# Step 2: Slice into three parts\narea = digits[:3]\nmid = digits[3:6]\nlast = digits[6:]\n\n# Step 3: Build formatted phone string and reversed string\nresult = f\"({area}) {mid}-{last}\"\nrev = digits[::-1]\n\n# Step 4: Print both result and rev\nprint(result)\nprint(rev)",
          "testCode": "_phone_cands = [_ns.get(\"result\"), _out] + [v for v in _ns.values() if isinstance(v, str)]\n_rev_cands = [_ns.get(\"rev\"), _out] + [v for v in _ns.values() if isinstance(v, str)]\nassert _match_str(_phone_cands, \"(852) 123-4567\", \"电话号码格式\"), f\"未得到格式化号码 '(852) 123-4567'，当前 result={_ns.get('result')!r}，输出={_out.strip()!r}\"\nassert _match_str(_rev_cands, \"7654321258\", \"反转字符串\"), f\"未得到反转字符串 '7654321258'（提示：用 digits[::-1]），当前 rev={_ns.get('rev')!r}\"\nif \"result\" not in _ns or \"rev\" not in _ns:\n    _notes.append(\"切片和反转结果都正确！考试时如题干指定了变量名 result / rev，记得按要求命名。\")",
          "enPrompt": "Define digits = \"8521234567\". Use string slicing to build result = \"(852) 123-4567\", reverse digits into rev, and print both result and rev.",
          "hint": "分三段切片 digits[:3]、digits[3:6]、digits[6:]，反转用 digits[::-1]。"
        }
      },
      {
        "id": "w2-2",
        "title": "字符串常用方法与转义符",
        "concept": [
          {
            "h": "清洗、拆分与拼接（不改原串，需赋值接住）",
            "p": "均内置无需 import。所有字符串方法作用于 str 时都返回新结果、绝不修改原串，必须用变量接住。常用：s.strip() 去首尾空白与 \\n 返回新 str；s.split(\",\") 按逗号拆成 list（无参 .split() 按任意连续空白拆）；\"-\".join(列表) 作用于分隔符，把字符串 list 拼回新 str（列表元素必须全是 str）。"
          },
          {
            "h": "大小写、替换、计数与转义符",
            "p": "s.lower() / s.upper() 统一大小写，s.replace(旧, 新) 替换子串，s.count(sub) 返回子串出现次数（int）。常见转义符：\\n 换行、\\t 制表符、\\\\ 反斜杠本身。"
          }
        ],
        "syntax": "# 无需 import，字符串方法均返回新值，不改原串\nline = \"  Shanghai,42,38\\n\"\nparts = line.strip().split(\",\")         # 先去首尾空白与 \\n，再按逗号拆成列表\njoined = \"-\".join([\"A\", \"B\", \"C\"])      # 用 \"-\" 把字符串列表拼回 \"A-B-C\"\nclean = \"Py is py\".lower().replace(\"py\", \"ai\")  # 统一小写后替换 -> \"ai is ai\"",
        "example": "# --- 块 1：.strip() 去空白与 .split() 拆分 ---\nraw = \"  Reach   the stars.\\n\"          # 带首尾空格、中间多空格与末尾换行符的字符串\ncleaned = raw.strip()                   # 去掉首尾空白与 \\n（原变量 raw 不变）\nwords = cleaned.split()                 # 无参 split() 按任意连续空白拆成词列表\nprint(\"拆分列表:\", words)               # 输出: ['Reach', 'the', 'stars.']\nprint(\"首词:\", words[0], \"| 末词:\", words[-1])  # 列表索引取第 1 个与最后 1 个词\n\n# --- 块 2：.join() 拼接与 .upper() / .replace() ---\njoined = \"-\".join(words)                # 用 \"-\" 把字符串列表拼回新字符串\nloud = joined.upper()                   # 全部转为大写（返回新字符串）\nreplaced = loud.replace(\"STARS.\", \"SKY!\")  # 替换子串生成新字符串\nprint(\"拼接大写:\", loud)                # 输出: REACH-THE-STARS.\nprint(\"替换结果:\", replaced)            # 输出: REACH-THE-SKY!",
        "walkthrough": [
          {
            "line": "raw.strip() -> cleaned.split()",
            "note": "先去首尾空白与 \\n，再用无参 split() 自动合并中间多余空格，拆成 ['Reach', 'the', 'stars.']。"
          },
          {
            "line": "\"-\".join(words)",
            "note": "分隔符 \"-\" 调用 .join()，把列表中的字符串元素连接成 \"Reach-the-stars.\"。"
          },
          {
            "line": "joined.upper() 与 .replace(...)",
            "note": "每次调用都返回新字符串，原变量内容保持不变。"
          }
        ],
        "practice": {
          "prompt": "定义 line = \"  HK,SZ,SH  \\n\"，先去掉首尾空白与换行，再按逗号拆分为列表 cities，最后用 \" / \" 拼接存入 joined 并打印。",
          "starter": "# Write your complete code below (from defining line to printing joined)\n",
          "solution": "# Step 1: Define the raw string\nline = \"  HK,SZ,SH  \\n\"\n\n# Step 2: Remove leading/trailing whitespace and newline\ncleaned = line.strip()\n\n# Step 3: Split by comma into a list\ncities = cleaned.split(\",\")\n\n# Step 4: Join with \" / \" and print\njoined = \" / \".join(cities)\nprint(joined)",
          "testCode": "_ok_c = (\"cities\" in _ns and _ns[\"cities\"] == [\"HK\", \"SZ\", \"SH\"]) or any(v == [\"HK\", \"SZ\", \"SH\"] for v in _ns.values())\n_j_cands = [_ns.get(\"joined\"), _out] + [v for v in _ns.values() if isinstance(v, str)]\nassert _match_str(_j_cands, \"HK / SZ / SH\", \"拼接结果\"), f\"期望拼接结果 'HK / SZ / SH'，当前 joined={_ns.get('joined')!r}，输出={_out.strip()!r}\"\nassert _ok_c, f\"请先用 .strip().split(',') 拆出列表 ['HK', 'SZ', 'SH']，当前 cities={_ns.get('cities')!r}\"\nif \"cities\" not in _ns or \"joined\" not in _ns:\n    _notes.append(\"拆分与拼接结果都正确！考试时建议按题目要求命名为 cities 和 joined。\")",
          "enPrompt": "Define line = \"  HK,SZ,SH  \\n\". Remove leading/trailing whitespace and newline, split by \",\" into a list cities, join cities with \" / \" into joined, and print joined.",
          "hint": "先用 .strip() 清理空白，再用 .split(\",\") 拆分，最后用 \" / \".join(cities) 拼接。"
        }
      },
      {
        "id": "w2-3",
        "title": "列表操作与 sort() vs sorted()",
        "concept": [
          {
            "h": "列表的构成、可变性与遍历（无需 import）",
            "p": "Python 内置容器，无需 import。列表 list 用 [] 表示，元素有序且可原地增删改（如 nums[0] = 9）；for x in nums 按顺序每次吐出 1 个元素。二维列表（列表里套列表）用 grid[行][列] 取值。内置函数 len/max/min/sum 作用于列表返回对应统计数值。"
          },
          {
            "h": "增删方法与 sort() vs sorted() 核心区别",
            "p": "列表方法 .append(x) / .insert(i, x) / .remove(x) / .pop() 都会直接修改原列表。核心易错点：L.sort() 原地排序修改原列表且返回 None（绝不要写 y = L.sort()）；内置函数 sorted(L, reverse=True) 不改原列表，返回排好序的新列表。"
          }
        ],
        "syntax": "# 无需 import，Python 内置 list 与 sorted()\nnums = [6, 2, 8, 0]\ndesc = sorted(nums, reverse=True)   # 返回降序新列表 [8, 6, 2, 0]，nums 不变\nnums.sort()                         # 原地把 nums 改为 [0, 2, 6, 8]，返回值为 None\nnums.append(10)                     # 原地在末尾追加元素 10\ngrid = [[\"Ada\", 88], [\"Bob\", 95]]   # 二维列表（2 行 2 列）\ngrid[1][1]                          # 第 2 行第 2 列 -> 95",
        "example": "# --- 块 1：列表基础统计 (len / max / sum) ---\nnums = [6, 2, 8, 0]                     # 定义一个整数列表\nprint(\"原列表:\", nums)                  # 输出初始列表\nprint(\"最大:\", max(nums), \"| 个数:\", len(nums), \"| 总和:\", sum(nums))  # 内置聚合统计\n\n# --- 块 2：sorted() 新列表 vs .sort() 原地排序 ---\ndesc = sorted(nums, reverse=True)       # sorted() 返回降序新列表，不改动 nums\nprint(\"sorted 降序:\", desc, \"| 原列表未变:\", nums)  # 验证 nums 仍是 [6, 2, 8, 0]\nret = nums.sort()                       # .sort() 原地修改 nums，自身返回 None\nprint(\".sort() 返回值:\", ret, \"| 原列表已变为:\", nums)  # 验证返回 None 且 nums 已被改\n\n# --- 块 3：二维列表按 [行][列] 取值 ---\ngrid = [[\"Ada\", 88], [\"Bob\", 95]]       # 二维列表：每个子列表代表一行记录\nrow1 = grid[1]                          # 取出索引 1 的整行 -> ['Bob', 95]\nprint(\"第 2 行:\", row1, \"| 姓名与分数:\", grid[1][0], grid[1][1])  # 按 [行][列] 精确定位",
        "walkthrough": [
          {
            "line": "desc = sorted(nums, reverse=True)",
            "note": "生成降序新列表 [8, 6, 2, 0]，原列表 nums 保持不变。"
          },
          {
            "line": "ret = nums.sort()",
            "note": ".sort() 原地改写 nums 且返回 None，因此不要写 y = nums.sort()。"
          },
          {
            "line": "grid[1][0], grid[1][1]",
            "note": "先取索引 1 对应的子列表 [\"Bob\", 95]，再分别取索引 0 与 1。"
          }
        ],
        "practice": {
          "prompt": "定义列表 scores = [72, 95, 84, 60]，用 sorted() 生成降序新列表 top_down（保持原 scores 不变），计算平均分存入 avg，最后打印 top_down 和 avg。",
          "starter": "# Write your complete code below (define scores, sort into top_down, compute avg, and print)\n",
          "solution": "# Step 1: Define the scores list\nscores = [72, 95, 84, 60]\n\n# Step 2: Create a descending sorted copy without modifying scores\ntop_down = sorted(scores, reverse=True)\n\n# Step 3: Calculate the average score\ntotal = sum(scores)\ncount = len(scores)\navg = total / count\n\n# Step 4: Print the results\nprint(top_down, avg)",
          "testCode": "if \"scores\" in _ns:\n    assert _ns[\"scores\"] == [72, 95, 84, 60], \"原列表 scores 不能被原地修改，请使用 sorted() 而非 .sort()\"\n_ok_td = (\"top_down\" in _ns and _ns[\"top_down\"] == [95, 84, 72, 60]) or any(v == [95, 84, 72, 60] for v in _ns.values()) or \"[95, 84, 72, 60]\" in _out\n_ok_avg = (\"avg\" in _ns and abs(float(_ns[\"avg\"]) - 77.75) < 1e-6) or \"77.75\" in _out or any(isinstance(v, (int, float)) and abs(v - 77.75) < 1e-6 for v in _ns.values())\nassert _ok_td, f\"降序列表应为 [95, 84, 72, 60]，当前 top_down={_ns.get('top_down')!r}\"\nassert _ok_avg, f\"平均分应为 77.75，当前 avg={_ns.get('avg')!r}\"\nif \"top_down\" not in _ns or \"avg\" not in _ns:\n    _notes.append(\"排序和平均分计算正确！考试时若指定了变量名 top_down / avg，记得按题干命名。\")",
          "enPrompt": "Define list scores = [72, 95, 84, 60]. Create a new list top_down sorted in descending order using sorted() (keep scores unchanged), compute the average into avg, and print top_down and avg.",
          "hint": "降序排序需传 reverse=True；平均分用总和除以长度。"
        }
      },
      {
        "id": "w2-4",
        "title": "元组 Tuple 不可变与解包",
        "concept": [
          {
            "h": "元组的构成、不可变性与单元素陷阱（无需 import）",
            "p": "Python 内置容器，无需 import。元组 tuple 用 () 表示，是有序但不可修改的元素包（试图 t[0] = 9 会报 TypeError）；索引、切片与 for 遍历方式同列表（每次吐出 1 个元素）。关键语法：单元素元组必须在末尾加逗号 (42,)，否则 (42) 只是普通整数 int。"
          },
          {
            "h": "元组解包、一行交换与 list 互转",
            "p": "解包把元组按位置依次赋给左侧多个变量（如 a, b = (True, 4.5)，左右个数必须一致）；Python 常用一行交换 a, b = b, a 底层正是元组打包与解包。若需修改元组内容，先 list(t) 转成新列表改动后，再 tuple(...) 转回元组。"
          }
        ],
        "syntax": "# 无需 import，Python 内置 tuple\nrecord = (\"AI News\", 4.5, True)     # 定义 3 元素元组\ntitle, avg, ready = record          # 按位置解包给 3 个变量\nsingle = (42,)                      # 单元素元组必须加末尾逗号！\na, b = b, a                         # 利用元组解包一行交换变量\nt_list = list(record)               # 需要修改时先转为列表",
        "example": "# --- 块 1：元组解包与单元素元组逗号 ---\ninfo = (\"CityU\", \"IS5312\", 2026)        # 定义包含 3 个元素的元组\nschool, code, year = info               # 按位置一次解包赋给三个变量\nprint(f\"{school} - {code} ({year})\")    # 打印解包后的三个变量\nsingle = (42,)                          # 单元素元组必须加逗号，否则 (42) 是 int\nnot_tuple = (42)                        # 没加逗号只是带括号的普通整数\nprint(\"带逗号类型:\", type(single), \"| 不带逗号类型:\", type(not_tuple))  # 对比 tuple 与 int\n\n# --- 块 2：利用元组解包一行交换变量 ---\nx, y = \"left\", \"right\"                  # 同时给 x 和 y 赋值\nx, y = y, x                             # 右侧先打包成 (\"right\", \"left\")，再解包赋给 x, y\nprint(\"交换后:\", x, y)                  # 输出: right left",
        "walkthrough": [
          {
            "line": "school, code, year = info",
            "note": "按位置依次解包赋给三个变量，变量数量须与元组长度相同。"
          },
          {
            "line": "single = (42,) vs not_tuple = (42)",
            "note": "只有一个元素时必须加末尾逗号才是 tuple，不加逗号只是普通 int。"
          },
          {
            "line": "x, y = y, x",
            "note": "利用元组自动打包与解包，无需借助临时变量即可完成交换。"
          }
        ],
        "practice": {
          "prompt": "定义元组 res = (True, 4.3333)，将其解包为 ready 和 avg_score 两个变量，并精确打印：Ready: True, Avg: 4.33",
          "starter": "# Write your complete code below (define res, unpack into ready & avg_score, and print)\n",
          "solution": "# Step 1: Define the tuple\nres = (True, 4.3333)\n\n# Step 2: Unpack into two variables\nready, avg_score = res\n\n# Step 3: Print in the required format\nprint(f\"Ready: {ready}, Avg: {avg_score:.2f}\")",
          "testCode": "assert _match_str([_out], \"Ready: True, Avg: 4.33\", \"打印输出\"), f\"期望打印 'Ready: True, Avg: 4.33'，实际输出: {_out.strip()!r}\"\nif \"ready\" not in _ns or \"avg_score\" not in _ns:\n    _notes.append(\"输出格式正确！建议先解包成 ready, avg_score = res，代码可读性更高。\")",
          "enPrompt": "Define tuple res = (True, 4.3333). Unpack it into two variables ready and avg_score, and print the exact line: Ready: True, Avg: 4.33",
          "hint": "元组解包写法为 ready, avg_score = res，输出保留两位小数用 :.2f。"
        }
      }
    ]
  },
  {
    "id": "w3",
    "num": "03",
    "title": "Week 3 · 条件判断与逻辑",
    "lessons": [
      {
        "id": "w3-1",
        "title": "关系运算符与逻辑运算符",
        "concept": [
          {
            "h": "关系运算、成员判断与 ASCII 比较（无需 import）",
            "p": "Python 内置运算符，无需 import。关系运算符（== != > < >= <=）与成员运算符（in / not in）作用于数值、字符串或容器，恒返回布尔值 True 或 False。注意：判断相等用双等号 ==（单等号 = 是赋值）；支持数学式链式比较 0 <= x <= 100。字符串按 ASCII 码逐位比较，大写 'A'-'Z'（65-90）小于小写 'a'-'z'（97-122）。"
          },
          {
            "h": "and / or / not、短路求值与真值判断",
            "p": "逻辑运算符作用于布尔条件，优先级 not > and > or（后续 NumPy/Pandas 数组条件需改用 & | ~）。短路机制：and 左侧为 False 时直接返回 False 并跳过右侧（可安全防除零）；or 左侧为 True 时直接返回 True。内置函数 bool(x) 中 0、0.0、\"\"、[]、{}、set()、None 为 False，其余非空/非零值均为 True。"
          }
        ],
        "syntax": "# 无需 import，Python 内置比较与逻辑运算符\nscore = 85\n60 <= score <= 100                  # True  (链式区间比较)\n\"IS\" in \"IS5312\"                    # True  (成员判断，检查子串是否在其中)\nbool(\"\"), bool([1, 2])              # False, True (空容器/0 为 False，非空为 True)\nd = 0\n(d != 0) and (10 / d > 1)           # False (左侧 False 触发短路，不执行 10/d)",
        "example": "# --- 块 1：链式比较、成员判断与真值 bool() ---\nch = \"K\"                                # 待检查的单字符字符串\nis_upper_single = (len(ch) == 1) and (\"A\" <= ch <= \"Z\")  # 长度是 1 且在大写 A~Z 区间\nprint(\"单个大写字母?\", is_upper_single) # 输出: True\nprint(\"子串成员:\", \"IS\" in \"IS5312\")    # 检查 \"IS\" 是否出现在 \"IS5312\" 中 -> True\nprint(\"真值对比:\", bool(\"\"), bool(0), bool([1]))  # 空串与 0 为 False，非空列表为 True\n\n# --- 块 2：and 短路求值保护除零 ---\nd = 0                                   # 模拟可能为 0 的分母\nsafe_res = (d != 0) and (100 / d > 5)   # 左侧 d != 0 为 False，右侧 100/d 根本不会执行\nprint(\"短路保护结果:\", safe_res)        # 安全输出 False，不会报 ZeroDivisionError\n\n# --- 块 3：字符串按 ASCII 大小比较 ---\nprint(\"apple > Banana?\", \"apple\" > \"Banana\")  # 小写 'a'(97) > 大写 'B'(66) -> True",
        "walkthrough": [
          {
            "line": "(len(ch) == 1) and (\"A\" <= ch <= \"Z\")",
            "note": "同时满足长度为 1 且字符落在 ASCII 大写区间才返回 True。"
          },
          {
            "line": "(d != 0) and (100 / d > 5)",
            "note": "and 短路特性：左侧 d != 0 为 False 时立刻停止，跳过右侧 100 / d 避免除零错误。"
          },
          {
            "line": "\"apple\" > \"Banana\"",
            "note": "字符串从首字符开始按 ASCII 码比较，小写字母 'a' 排在大写字母 'B' 之后，故为 True。"
          }
        ],
        "practice": {
          "prompt": "定义变量 n = 24，编写布尔判断赋给变量 ok：当 n 同时能被 6 和 8 整除且 n > 0 时为 True，最后打印 ok。",
          "starter": "# Write your complete code below (define n, evaluate ok, and print)\n",
          "solution": "# Step 1: Define n\nn = 24\n\n# Step 2: Check each condition clearly\ndiv_by_6 = (n % 6 == 0)\ndiv_by_8 = (n % 8 == 0)\nis_positive = (n > 0)\n\n# Step 3: Combine conditions and print\nok = div_by_6 and div_by_8 and is_positive\nprint(ok)",
          "testCode": "assert \"%\" in __user_code__, \"请使用取余运算符 % 判断整除\"\nif \"ok\" in _ns:\n    assert _ns[\"ok\"] is True, f\"ok 应为布尔值 True，实际为 {_ns['ok']!r}\"\nelif \"True\" in _out or any(v is True for v in _ns.values()):\n    _notes.append(\"逻辑判断正确（结果为 True）！若考题指定变量名 ok，考试时记得赋值。\")\nelse:\n    assert False, f\"期望判断结果为 True，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define n = 24. Create a boolean variable ok that is True if and only if n is divisible by both 6 and 8, and n > 0. Print ok.",
          "hint": "用取余运算 % 判断整除，再用 and 连接各条件。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "A reporting script has denom = 0 and total = 100. Evaluate a boolean flag safe_high that is True only when denom is non-zero AND total / denom > 10 — your expression must evaluate safely to False without crashing on division by zero. Also evaluate two truthiness flags: has_data (whether [1, 2] is considered truthy) and is_empty (whether \"\" is considered empty/falsy). Print safe_high, has_data, and is_empty.",
            "prompt": "报表程序当前有 denom = 0 和 total = 100。请计算布尔标志 safe_high：仅当 denom 不为 0 且 total / denom > 10 时为 True，并确保当 denom 为 0 时安全返回 False 而不触发除零报错；同时判断列表 [1, 2] 是否为真存入 has_data、空字符串 \"\" 是否为空（应得 True）存入 is_empty，最后打印三者。",
            "starter": "# Write your complete code below\n",
            "hint": "利用 and 的短路求值特性，把 (denom != 0) 写在左侧即可避免除零报错；真值判断可用 bool([1, 2]) 与 not bool(\"\")。",
            "solution": "# Step 1: Define variables\ndenom = 0\ntotal = 100\n\n# Step 2: Short-circuit check to avoid ZeroDivisionError\nsafe_high = (denom != 0) and (total / denom > 10)\n\n# Step 3: Truthiness checks and print\nhas_data = bool([1, 2])\nis_empty = not bool(\"\")\nprint(safe_high, has_data, is_empty)",
            "testCode": "assert \"denom\" in __user_code__ and \"total\" in __user_code__, \"请基于变量 denom 和 total 编写安全判断表达式\"\nif all(k in _ns for k in (\"safe_high\", \"has_data\", \"is_empty\")):\n    assert _ns[\"safe_high\"] is False, f\"safe_high 应为 False，实际为 {_ns['safe_high']!r}\"\n    assert _ns[\"has_data\"] is True, f\"has_data 应为 True，实际为 {_ns['has_data']!r}\"\n    assert _ns[\"is_empty\"] is True, f\"is_empty 应为 True，实际为 {_ns['is_empty']!r}\"\nelif _out.strip() == \"False True True\":\n    _notes.append(\"短路求值与真值测试结果正确！建议按题目命名为 safe_high、has_data、is_empty。\")\nelse:\n    assert False, f\"期望输出 False True True，当前输出为: {_out.strip()!r}\""
          }
        ]
      },
      {
        "id": "w3-2",
        "title": "if / elif / else 与条件顺序",
        "concept": [
          {
            "h": "if / elif / else 自上而下短路规则（无需 import）",
            "p": "Python 内置流程控制，无需 import。if / elif / else 行尾必须加英文冒号 :，下属语句块缩进 4 个空格。执行时自上而下依次检测条件，一旦命中第一个为 True 的分支就执行该分支并跳过其余所有 elif/else，因此最严格/交集条件必须排在最前面（若各条件彼此独立需都判断，才并列写多个 if）。"
          },
          {
            "h": "嵌套 if 与三元表达式",
            "p": "当内层判断依赖外层条件成立时，可在 if 体内再缩进一层写嵌套 if；若是简单的“二选一赋值”，可一行写作 val = 结果A if 条件 else 结果B，直接返回对应结果并赋给变量。"
          }
        ],
        "syntax": "# 无需 import，Python 内置条件分支语法\nif n % 6 == 0 and n % 8 == 0:   # 最严格/交集条件必须排第一\n    gift = \"Pikacu\"\nelif n % 6 == 0:                # 仅在上面不满足时才检查\n    gift = \"Charmandir\"\nelse:                           # 以上都不满足时的兜底分支\n    gift = \"None\"\n\nlabel = \"Pass\" if score >= 60 else \"Fail\"  # 三元表达式：二选一赋值",
        "example": "# --- 块 1：交集条件放最前（自上而下短路） ---\nn = 48                                  # 48 同时能被 6 和 8 整除\nif n % 6 == 0 and n % 8 == 0:           # 交集条件排第一，优先匹配\n    gift = \"Pikacu\"                     # 命中此分支后，直接跳过后面所有 elif/else\nelif n % 6 == 0:                        # 仅能被 6 整除的分支\n    gift = \"Charmandir\"\nelse:                                   # 其他情况\n    gift = \"None\"\nprint(\"n = 48 ->\", gift)                # 输出: Pikacu\n\nn2 = 12                                 # 12 只能被 6 整除、不能被 8 整除\nif n2 % 6 == 0 and n2 % 8 == 0:         # 第 1 个条件为 False，继续往下查\n    gift2 = \"Pikacu\"\nelif n2 % 6 == 0:                       # 第 2 个条件为 True，命中\n    gift2 = \"Charmandir\"\nelse:\n    gift2 = \"Other\"\nprint(\"n2 = 12 ->\", gift2)              # 输出: Charmandir\n\n# --- 块 2：嵌套 if 与三元表达式 ---\nis_vip, amount = True, 120              # 是否会员与消费金额\nif is_vip:                              # 外层先判断是否为会员\n    if amount >= 100:                   # 内层（缩进 8 空格）再判断是否满 100\n        discount = 0.2                  # 会员满 100 享 20% 折扣\n    else:\n        discount = 0.1                  # 会员未满 100 享 10% 折扣\nelse:\n    discount = 0.0                      # 非会员无折扣\nfinal_amt = amount * (1 - discount)     # 计算折后金额 -> 96.0\nshipping = \"Free\" if final_amt >= 80 else \"Paid\"  # 三元表达式决定是否免运费\nprint(\"折扣:\", discount, \"| 折后:\", final_amt, \"| 运费:\", shipping)",
        "walkthrough": [
          {
            "line": "if n % 6 == 0 and n % 8 == 0:",
            "note": "48 先命中交集分支得 Pikacu；若把 %6==0 放前面，48 会被提前截胡误判为 Charmandir。"
          },
          {
            "line": "n2 = 12 -> elif n2 % 6 == 0:",
            "note": "12 不满足交集，顺次落入第二个 elif 分支得 Charmandir。"
          },
          {
            "line": "if is_vip: if amount >= 100: ... shipping = \"Free\" if ... else \"Paid\"",
            "note": "外层判会员、内层缩进 8 空格判满额；最后用三元表达式二选一决定 shipping。"
          }
        ],
        "practice": {
          "prompt": "定义分数 score = 83，使用 if / elif / else 给 grade 赋值：>=90 为 \"A\"，>=80 为 \"B\"，>=70 为 \"C\"，其余为 \"F\"，最后打印 grade。",
          "starter": "# Write your complete code below (define score, determine grade with if/elif/else, and print)\n",
          "solution": "# Step 1: Define score\nscore = 83\n\n# Step 2: Determine grade with if / elif / else\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\n\n# Step 3: Print grade\nprint(grade)",
          "testCode": "assert \"elif\" in __user_code__, \"请使用 if / elif / else 多分支结构\"\nif \"grade\" in _ns:\n    assert _ns[\"grade\"] == \"B\", f\"score=83 时 grade 应为 'B'，实际为 {_ns['grade']!r}\"\nelif _out.strip() == \"B\" or any(v == \"B\" for v in _ns.values()):\n    _notes.append(\"分支判断正确（结果为 B）！若考题指定变量名 grade，考试时记得赋值。\")\nelse:\n    assert False, f\"score=83 时结果应为 'B'，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define score = 83. Use if / elif / else to assign grade: >= 90 -> \"A\", >= 80 -> \"B\", >= 70 -> \"C\", otherwise -> \"F\". Print grade.",
          "hint": "注意从高分往低分判断，避免低分条件提前截胡。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "An online store calculates checkout pricing for a customer with is_member = True and order amount = 180. Pricing policy: members get a 20% discount (0.2) if amount >= 150, otherwise a 10% discount (0.1); non-members get 0.0 discount. Compute discount and final_price = amount * (1 - discount). Shipping policy: orders with final_price >= 100 get shipping = \"Free\", otherwise \"Paid\". Print final_price and shipping.",
            "prompt": "某电商平台结算规则如下（当前订单 is_member = True，消费额 amount = 180）：会员满 150 享 20% 折扣（0.2），否则享 10% 折扣（0.1）；非会员无折扣（0.0）。请计算折扣率 discount 与折后应付金额 final_price = amount * (1 - discount)，再根据规则确定运费标签 shipping（折后满 100 为 \"Free\"，否则为 \"Paid\"），最后打印 final_price 和 shipping。",
            "starter": "# Write your complete code below\n",
            "hint": "可用嵌套 if 先判断 is_member 再判断 amount >= 150；运费标签可用普通 if/else 或三元表达式 \"Free\" if final_price >= 100 else \"Paid\"。",
            "solution": "# Step 1: Define inputs\nis_member = True\namount = 180\n\n# Step 2: Determine discount using nested if\nif is_member:\n    if amount >= 150:\n        discount = 0.2\n    else:\n        discount = 0.1\nelse:\n    discount = 0.0\n\n# Step 3: Compute final_price and shipping with ternary expression\nfinal_price = amount * (1 - discount)\nshipping = \"Free\" if final_price >= 100 else \"Paid\"\n\n# Step 4: Print results\nprint(final_price, shipping)",
            "testCode": "_ok_p = (\"final_price\" in _ns and abs(float(_ns[\"final_price\"]) - 144.0) < 1e-6) or \"144.0\" in _out or any(isinstance(v, (int, float)) and abs(v - 144.0) < 1e-6 for v in _ns.values())\n_ok_s = (_ns.get(\"shipping\") == \"Free\") or \"Free\" in _out\nassert _ok_p, f\"final_price 应为 144.0，当前为 {_ns.get('final_price')!r}\"\nassert _ok_s, f\"shipping 应为 'Free'，当前为 {_ns.get('shipping')!r}\"\nif not all(k in _ns for k in (\"discount\", \"final_price\", \"shipping\")):\n    _notes.append(\"折后价（144.0）与运费（Free）计算正确！建议按题目命名 discount、final_price、shipping。\")"
          }
        ]
      },
      {
        "id": "w3-3",
        "title": "while 循环与防死循环",
        "concept": [
          {
            "h": "while 循环执行机制与防死循环两要素（无需 import）",
            "p": "Python 内置循环语法，无需 import。当不确定循环次数、只知道“只要条件为 True 就重复执行”时使用 while 条件:。防死循环的两大关键：① 循环体内必须更新条件变量（如 i += 1 或 i -= 1），确保条件最终能变为 False；② 哨兵/菜单循环中必须提供可达的 break 退出条件。"
          },
          {
            "h": "两种高频写法模式",
            "p": "① 计数/指针移动：先在循环外初始化计数器和结果变量（如 i = len(text) - 1），每轮处理当前项并推进指针；② 哨兵停止（Sentinel Loop）：逐项读取数据，遇到约定的结束标记（如 0 或 -1）立刻 break 跳出，后续数据不再处理。"
          }
        ],
        "syntax": "# 无需 import，Python 内置 while 循环\ntotal, i = 0, 1                 # 循环外初始化累加器与计数器\nwhile i <= 5:                   # 每轮开始前检查条件，True 才进入\n    total += i                  # 累加当前值\n    i += 1                      # 必须更新条件变量，否则死循环！\n\nidx = 0\nwhile idx < len(data):          # 哨兵模式：用下标逐项检查\n    if data[idx] == -1: break   # 遇到结束标记 -1 立刻跳出循环\n    idx += 1                    # 推进下标到下一项",
        "example": "# --- 块 1：逆序指针 while 反转字符串 ---\ntext = \"IS5312\"                         # 待反转的原始字符串\nrev = \"\"                                # 循环外初始化空字符串，用来拼接结果\ni = len(text) - 1                       # 指针从最后一个字符的下标（5）出发\nwhile i >= 0:                           # 只要下标还没越过开头 0 就继续\n    rev += text[i]                      # 取出当前位置的字符拼到 rev 末尾\n    i -= 1                              # 必须向左移动指针，避免死循环\nprint(\"原串:\", text, \"| while 反转:\", rev)  # 输出: 2135SI\n\n# --- 块 2：哨兵值触发 break 提前结束 ---\nnums = [4, 6, 0, 9]                     # 0 为哨兵值，遇到它立即停止统计\ns = 0                                   # 循环外初始化累加器\nidx = 0                                 # 下标从 0 开始\nwhile idx < len(nums):                  # 防止下标越界\n    if nums[idx] == 0:                  # 检测到哨兵值 0\n        break                           # 立即终止整个 while 循环（后面的 9 不再算）\n    s += nums[idx]                      # 累加当前有效数值\n    idx += 1                            # 推进下标到下一项\nprint(\"哨兵 0 之前的累加和:\", s)        # 输出: 10 (4 + 6)",
        "walkthrough": [
          {
            "line": "i = len(text) - 1; while i >= 0: ... i -= 1",
            "note": "从末位下标向左逐字拼接，每轮 i -= 1 直到 i 变为 -1 时自然退出循环。"
          },
          {
            "line": "if nums[idx] == 0: break",
            "note": "遇到哨兵值 0 立刻终止循环，后面的 9 不再参与累加（4 + 6 = 10）。"
          },
          {
            "line": "idx += 1",
            "note": "每处理完一项必须更新 idx，否则条件始终为 True 会造成死循环。"
          }
        ],
        "practice": {
          "prompt": "使用 while 循环将整数 1 到 10（含 10）累加到变量 total（应得 55），最后打印 total。",
          "starter": "# Write your complete code below (initialize variables, run while loop, and print total)\n",
          "solution": "# Step 1: Initialize accumulator and counter\ntotal = 0\ni = 1\n\n# Step 2: Accumulate 1 to 10 using a while loop\nwhile i <= 10:\n    total = total + i\n    i = i + 1\n\n# Step 3: Print total\nprint(total)",
          "testCode": "assert \"while\" in __user_code__, \"请使用 while 循环实现\"\nif \"total\" in _ns:\n    assert _ns[\"total\"] == 55, f\"total 应为 55，实际为 {_ns['total']!r}\"\nelif \"55\" in _out.split() or any(v == 55 for v in _ns.values()):\n    _notes.append(\"while 累加结果正确（55）！若考题指定变量名 total，考试时记得按要求命名。\")\nelse:\n    assert False, f\"1 到 10 累加结果应为 55，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Use a while loop to sum all integers from 1 to 10 (inclusive) into a variable named total (expected: 55), and print total.",
          "hint": "先初始化 total = 0 和计数变量 i = 1，循环体内别忘了更新 i = i + 1。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "A temperature sensor logs readings = [18, 22, 25, -1, 30, 40], where -1 marks a sensor malfunction and all readings from -1 onward must be ignored. Process the readings in order from the start, computing the sum of valid readings before the malfunction (valid_sum) and how many valid readings were recorded (valid_cnt). Print valid_sum and valid_cnt.",
            "prompt": "温度传感器按顺序记录了一组读数 readings = [18, 22, 25, -1, 30, 40]，其中 -1 代表传感器故障信号，其本身及之后的读数均需忽略。请从头依次处理数据，计算故障前的有效读数总和存入 valid_sum、有效读数条数存入 valid_cnt，并打印两者。",
            "starter": "# Write your complete code below\n",
            "hint": "可用 while idx < len(readings): 逐项读取，遇到 readings[idx] == -1 时用 break 立刻结束循环，别忘在循环末尾更新 idx += 1。",
            "solution": "# Step 1: Define readings and initialize counters\nreadings = [18, 22, 25, -1, 30, 40]\nvalid_sum = 0\nvalid_cnt = 0\nidx = 0\n\n# Step 2: Loop until sentinel -1 is reached\nwhile idx < len(readings):\n    if readings[idx] == -1:\n        break\n    valid_sum += readings[idx]\n    valid_cnt += 1\n    idx += 1\n\n# Step 3: Print sum and count\nprint(valid_sum, valid_cnt)",
            "testCode": "if \"valid_sum\" in _ns and \"valid_cnt\" in _ns:\n    assert _ns[\"valid_sum\"] == 65, f\"valid_sum 应为 65（18+22+25），实际为 {_ns['valid_sum']!r}\"\n    assert _ns[\"valid_cnt\"] == 3, f\"valid_cnt 应为 3，实际为 {_ns['valid_cnt']!r}\"\nelif \"65\" in _out.split() and \"3\" in _out.split():\n    _notes.append(\"哨兵循环统计正确（总和 65，个数 3）！建议按题目命名为 valid_sum 和 valid_cnt。\")\nelse:\n    assert False, f\"期望 valid_sum=65、valid_cnt=3，当前输出为: {_out.strip()!r}\""
          }
        ]
      }
    ]
  },
  {
    "id": "w4",
    "num": "04",
    "title": "Week 4 · for 循环与文件读写",
    "lessons": [
      {
        "id": "w4-1",
        "title": "for 循环、range() 与累加器",
        "concept": [
          {
            "h": "for x in 容器：每次吐出什么？（无需 import）",
            "p": "Python 内置循环语法，无需 import。for x in 容器: 会按顺序自动把容器里的元素逐个交给循环变量 x：字符串吐出单个字符、列表/元组吐出单个元素、range 吐出整数、文件吐出一整行、字典默认只吐出键（key）。统计总和或收集结果时，累加器（如 total = 0）或空列表（res = []）必须放在循环外面初始化。"
          },
          {
            "h": "内置迭代工具：range()、enumerate() 与 zip()",
            "p": "三者均为 Python 内置函数，无需 import：range(start, stop, step) 生成含头不含尾的整数序列（支持负步长倒数）；enumerate(seq, 1) 作用于序列，每次吐出 (序号, 元素) 元组；zip(a, b) 作用于多个序列，按位置一一配对吐出 (a项, b项) 元组。"
          }
        ],
        "syntax": "# 无需 import，均为 Python 内置语法与函数\nfor i in range(1, 11):               # 依次吐出整数 1..10（不含 11）\n    ...\nlist(range(10, 0, -3))               # 负步长倒数 -> [10, 7, 4, 1]\nfor i, name in enumerate(names, 1):  # start=1 使序号从 1 起算：(1, 'Ada')...\n    ...\nfor name, sc in zip(names, scores):  # 两个列表按位配对解包：('Ada', 92)...\n    ...",
        "example": "# --- 块 1：for 累加偶数与 range() 倒序步长 ---\nnums = [12, 7, 20, 5, 8]                # 待统计的整数列表\neven_sum = 0                            # 累加器必须在循环外初始化为 0\nfor x in nums:                          # 每次从 nums 取出 1 个整数交给 x\n    if x % 2 == 0:                      # 余数为 0 说明 x 是偶数\n        even_sum += x                   # 把偶数累加进 even_sum\nprint(\"偶数总和:\", even_sum)            # 12 + 20 + 8 = 40\nprint(\"倒序步长:\", list(range(10, 0, -3)))  # 从 10 每次减 3 到 >0 -> [10, 7, 4, 1]\n\n# --- 块 2：enumerate() 带序号与 zip() 并行配对 ---\nnames = [\"Ada\", \"Bob\"]                  # 学生姓名列表\nscores = [92, 85]                       # 与姓名一一对应的成绩列表\nfor i, name in enumerate(names, 1):     # 序号从 1 开始，依次解包 (1,'Ada'), (2,'Bob')\n    print(f\"编号 {i}: {name}\")          # 打印带编号姓名\nfor name, sc in zip(names, scores):     # 把两个列表按同下标配对并解包\n    print(f\"{name} -> {sc} 分\")         # 直接拿到配对后的姓名与分数",
        "walkthrough": [
          {
            "line": "even_sum = 0; for x in nums:",
            "note": "循环外初始化累加器，每次取出列表里的一个整数 x，筛偶数相加得 40。"
          },
          {
            "line": "enumerate(names, 1)",
            "note": "start=1 让序号从 1 起算，每次吐出 (序号, 姓名) 并自动解包给 i, name。"
          },
          {
            "line": "zip(names, scores)",
            "note": "把两个等长列表的同位置元素配对吐出，省去手动用下标 i 取值。"
          }
        ],
        "practice": {
          "prompt": "使用 for 循环遍历 1 到 20（含 20），计算其中所有能被 3 整除的整数之和存入 ans，并打印 ans。",
          "starter": "# Write your complete code below (initialize ans, loop 1..20, and print ans)\n",
          "solution": "# Step 1: Initialize accumulator\nans = 0\n\n# Step 2: Loop from 1 to 20 inclusive\nfor i in range(1, 21):\n    if i % 3 == 0:\n        ans = ans + i\n\n# Step 3: Print ans\nprint(ans)",
          "testCode": "assert \"for\" in __user_code__, \"请使用 for 循环实现\"\nif \"ans\" in _ns:\n    assert _ns[\"ans\"] == 63, f\"3+6+9+12+15+18 应为 63，实际为 {_ns['ans']!r}\"\nelif \"63\" in _out.split() or any(v == 63 for v in _ns.values()):\n    _notes.append(\"累加结果正确（63）！若考题指定变量名 ans，考试时记得按要求命名。\")\nelse:\n    assert False, f\"1~20 中 3 的倍数之和应为 63，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Use a for loop over integers from 1 to 20 (inclusive) to compute the sum of all numbers divisible by 3. Store the sum in ans and print ans.",
          "hint": "range(1, 21) 包含 1 到 20；在循环中用 if i % 3 == 0 判断。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "You are given two aligned lists: names = [\"Ada\", \"Bob\", \"Cara\"] and scores = [92, 78, 85]. Create two summary lists: (1) pairs containing \"Name:Score\" strings (e.g., \"Ada:92\") for students scoring at least 80; (2) indexed containing 1-based numbered roster entries (e.g., \"1-Ada\", \"2-Bob\", \"3-Cara\") for all students. Print pairs and indexed.",
            "prompt": "现有两个按位置一一对应的列表：names = [\"Ada\", \"Bob\", \"Cara\"] 和 scores = [92, 78, 85]。请生成两个汇总列表：① pairs，收录所有成绩不低于 80 分的学生，格式为 \"姓名:分数\"（如 \"Ada:92\"）；② indexed，为全部学生生成从 1 开始编号的名册，格式为 \"序号-姓名\"（如 \"1-Ada\"）。最后打印 pairs 和 indexed。",
            "starter": "# Write your complete code below\n",
            "hint": "并行配对可用 for n, s in zip(names, scores):，带起始序号遍历可用 for i, n in enumerate(names, 1):。",
            "solution": "# Step 1: Define parallel lists\nnames = [\"Ada\", \"Bob\", \"Cara\"]\nscores = [92, 78, 85]\n\n# Step 2: Pair and filter with zip()\npairs = []\nfor n, s in zip(names, scores):\n    if s >= 80:\n        pairs.append(f\"{n}:{s}\")\n\n# Step 3: Build numbered labels with enumerate()\nindexed = []\nfor i, n in enumerate(names, 1):\n    indexed.append(f\"{i}-{n}\")\n\n# Step 4: Print both lists\nprint(pairs)\nprint(indexed)",
            "testCode": "_exp_p = [\"Ada:92\", \"Cara:85\"]\n_exp_i = [\"1-Ada\", \"2-Bob\", \"3-Cara\"]\n_ok_p = (_ns.get(\"pairs\") == _exp_p) or any(v == _exp_p for v in _ns.values())\n_ok_i = (_ns.get(\"indexed\") == _exp_i) or any(v == _exp_i for v in _ns.values())\nassert _ok_p, f\"pairs 应为 {_exp_p}，当前为 {_ns.get('pairs')!r}\"\nassert _ok_i, f\"indexed 应为 {_exp_i}，当前为 {_ns.get('indexed')!r}\"\nif \"pairs\" not in _ns or \"indexed\" not in _ns:\n    _notes.append(\"zip 与 enumerate 遍历结果正确！建议按题目命名为 pairs 和 indexed。\")"
          }
        ]
      },
      {
        "id": "w4-2",
        "title": "break、continue、pass 与嵌套循环",
        "concept": [
          {
            "h": "break、continue 与 pass 的区别（无需 import）",
            "p": "Python 内置流程控制关键字，无需 import。作用于所在循环体：break 立刻终止整个当前循环，后续轮次全部不再执行；continue 仅跳过本轮循环剩余语句，直接开始下一轮；pass 是空占位语句，什么都不做，仅用来在暂不写代码的分支里保持缩进语法完整。"
          },
          {
            "h": "二维嵌套循环与内层 break 的作用范围",
            "p": "遍历二维列表时，外层 for row in grid 每次吐出 1 个子列表（一整行），内层 for val in row 再逐个吐出该行里的元素。关键规则：内层的 break 只会跳出内层循环（结束当前这一行），外层循环不会中断，会继续处理下一行。"
          }
        ],
        "syntax": "# 无需 import，Python 内置循环控制关键字\nfor x in [1, -2, 3, 0, 5]:\n    if x < 0: continue      # 跳过本轮（不处理负数），继续看下一项\n    if x == 0: break        # 立刻终止循环（0 及后面的 5 都不再处理）\n\nfor row in grid:            # 外层：逐行取出子列表\n    for val in row:         # 内层：逐个取出该行元素\n        if val == 0: break  # 仅结束当前这一行，外层继续下一行",
        "example": "# --- 块 1：单层循环的 continue 跳过与 break 终止 ---\nkept = []                               # 用来收集保留下来的正数\nfor x in [4, -1, 7, -3, 0, 9]:          # 逐个检查列表中的每个数字\n    if x < 0:                           # 遇到负数\n        continue                        # 跳过本轮后面的 append，直接进入下一个数\n    if x == 0:                          # 遇到停止标记 0\n        break                           # 立刻终止循环，后面的 9 不再处理\n    kept.append(x)                      # 只有非负且非 0 的数才加入结果列表\nprint(\"单层过滤结果:\", kept)            # 输出: [4, 7]\n\n# --- 块 2：二维列表嵌套循环（内层 break 只停当前行） ---\ngrid = [[2, 5, 0, 9], [1, 4, 3]]        # 二维列表：共 2 行\nrow_sums = []                           # 保存每一行“遇到 0 之前”的累加和\nfor row in grid:                        # 外层每次吐出一整行子列表\n    s = 0                               # 每开始新的一行，行小计必须归零\n    for val in row:                     # 内层逐个取出当前行的数值\n        if val == 0:                    # 遇到 0 触发内层 break\n            break                       # 只跳出内层循环，第 2 行仍会正常执行\n        s += val                        # 累加当前行有效值\n    row_sums.append(s)                  # 把当前行的小计存入结果列表\nprint(\"每行遇 0 前之和:\", row_sums)     # 第 1 行 2+5=7，第 2 行 1+4+3=8 -> [7, 8]",
        "walkthrough": [
          {
            "line": "if x < 0: continue / if x == 0: break",
            "note": "跳过负数 -1、-3，遇到 0 立即退出循环，后面的 9 不再处理，得 [4, 7]。"
          },
          {
            "line": "for row in grid: s = 0",
            "note": "外层每切换到新一行时，行小计 s 必须在内层循环前重置为 0。"
          },
          {
            "line": "if val == 0: break",
            "note": "第 1 行在 0 处停下得 7，外层循环继续正常计算第 2 行得 8。"
          }
        ],
        "practice": {
          "prompt": "定义列表 nums = [5, -2, 8, -1, 10, 99, 3]，遍历列表：用 continue 跳过负数，遇到 99 时用 break 立即停止，将保留的正数依次加入列表 result 并打印。",
          "starter": "# Write your complete code below (define nums & result, loop with continue/break, and print)\n",
          "solution": "# Step 1: Define input list and output list\nnums = [5, -2, 8, -1, 10, 99, 3]\nresult = []\n\n# Step 2: Filter with continue and stop with break\nfor x in nums:\n    if x < 0:\n        continue\n    if x == 99:\n        break\n    result.append(x)\n\n# Step 3: Print result\nprint(result)",
          "testCode": "if \"result\" in _ns:\n    assert _ns[\"result\"] == [5, 8, 10], f\"result 应为 [5, 8, 10]，实际为 {_ns['result']!r}\"\nelif any(v == [5, 8, 10] for v in _ns.values()) or \"[5, 8, 10]\" in _out:\n    _notes.append(\"过滤结果正确（[5, 8, 10]）！若考题指定变量名 result，考试时记得按要求命名。\")\nelse:\n    assert False, f\"期望得到 [5, 8, 10]，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define list nums = [5, -2, 8, -1, 10, 99, 3]. Iterate through nums: skip negative numbers using continue, stop immediately when encountering 99 using break, append the remaining positive numbers to result, and print result.",
          "hint": "先建空列表 result = []，在 for 循环里依次判断 x < 0 和 x == 99。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "Three batches of transaction counts are stored in rows = [[3, 7, 0, 9], [5, 0, 4], [2, 8, 6]]. In each batch, a value of 0 indicates a shift cut-off, so any numbers after 0 in that same batch are excluded (while subsequent batches are still processed normally). Compute each batch's valid total into list partial_sums ([10, 5, 16]) and print partial_sums.",
            "prompt": "三组交易批次数据存放在二维列表 rows = [[3, 7, 0, 9], [5, 0, 4], [2, 8, 6]] 中。每组中一旦出现 0 表示该批次班次结束，该组中 0 及之后的数据不再计入（但下一组仍需正常统计）。请计算每组的有效合计数存入列表 partial_sums（应得 [10, 5, 16]）并打印。",
            "starter": "# Write your complete code below\n",
            "hint": "外层遍历每个批次 row，内层遍历数值 val，遇到 val == 0 时用 break 仅跳出内层循环，外层会继续处理下一组。",
            "solution": "# Step 1: Define input rows and output list\nrows = [[3, 7, 0, 9], [5, 0, 4], [2, 8, 6]]\npartial_sums = []\n\n# Step 2: Sum each row until 0 using inner break\nfor row in rows:\n    s = 0\n    for val in row:\n        if val == 0:\n            break\n        s += val\n    partial_sums.append(s)\n\n# Step 3: Print partial_sums\nprint(partial_sums)",
            "testCode": "_exp = [10, 5, 16]\n_ok = (_ns.get(\"partial_sums\") == _exp) or any(v == _exp for v in _ns.values()) or \"[10, 5, 16]\" in _out\nassert _ok, f\"partial_sums 应为 {_exp}，当前为 {_ns.get('partial_sums')!r}\"\nif \"partial_sums\" not in _ns:\n    _notes.append(\"内层 break 结果正确（[10, 5, 16]）！建议按题目命名为 partial_sums。\")"
          }
        ]
      },
      {
        "id": "w4-3",
        "title": "with open() 读写文本文件",
        "concept": [
          {
            "h": "with open() 自动关闭与 3 种读写模式（无需 import）",
            "p": "open() 是 Python 内置函数，无需 import。写法 with open(路径, 模式) as f: 会返回文件对象 f，离开 with 缩进块后自动关闭文件（无需手动 f.close()）。模式：\"r\" 只读（文件须存在）、\"w\" 覆盖写（不存在则新建，存在则先清空原内容）、\"a\" 追加写（保留原内容，在末尾接着写）。"
          },
          {
            "h": "逐行遍历文件、.strip() 去换行与 next(f) 跳表头",
            "p": "文本文件由一行行带末尾 \\n 的字符串组成，因此 for line in f: 每次吐出一整行 str（如 \"Python\\n\"）。处理前务必用 line.strip() 去掉首尾空白与 \\n；若首行是列标题（表头），先写 header = next(f) 消耗掉第一行再进入 for 循环。"
          },
          {
            "h": "f.write() 写入要点",
            "p": "f.write(s) 作用于已打开的可写文件对象 f，只接收字符串 str（数字须先用 str() 或 f-string 转换），且不会自动换行——想分行必须自己在末尾手写 \\n；一次性读取整篇文本可用 f.read()。"
          }
        ],
        "syntax": "# 无需 import，open() 是 Python 内置函数\n# 1. 覆盖写 (\"w\") 与末尾追加写 (\"a\")\nwith open(\"notes.txt\", \"w\") as f:\n    f.write(\"第一行\\n\")             # f.write 只收 str，换行须手写 \\n\nwith open(\"notes.txt\", \"a\") as f:\n    f.write(\"第二行\\n\")             # \"a\" 在文件末尾追加，不清空原内容\n\n# 2. 逐行读 (\"r\") 与跳过表头\nwith open(\"CityAQIData.txt\", \"r\") as f:\n    header = next(f)                # 先跳过第 1 行表头\n    for line in f:                  # 每次吐出带 \\n 的一整行 str\n        parts = line.strip().split(\",\")  # 去换行后再按逗号拆成字段列表",
        "example": "# --- 块 1：用 \"w\" 覆盖写与 \"a\" 追加写 ---\nwith open(\"notes.txt\", \"w\") as f:       # \"w\" 模式新建/清空文件，离开 with 自动关闭\n    f.write(\"Python\\n\")                 # 写入第 1 行（必须手动加 \\n 换行）\n    f.write(\"NumPy\\n\")                  # 写入第 2 行\nwith open(\"notes.txt\", \"a\") as f:       # \"a\" 模式保留原内容，在末尾追加\n    f.write(\"Pandas\\n\")                 # 追加第 3 行\nprint(\"已写入并追加完成: notes.txt\")    # 提示写入完成\n\n# --- 块 2：用 \"r\" 逐行读回并 .strip() 去换行 ---\nitems = []                              # 用来保存清洗后的每一行文字\nwith open(\"notes.txt\", \"r\") as f:       # \"r\" 模式只读打开刚写好的文件\n    for line in f:                      # 每次吐出一整行（末尾带 \"\\n\"）\n        items.append(line.strip())      # .strip() 去掉末尾 \"\\n\" 再存入列表\nprint(\"写完再读回:\", items)             # 输出: ['Python', 'NumPy', 'Pandas']\n\n# --- 块 3：读取 CityAQIData.txt 并用 next(f) 跳过表头 ---\nwith open(\"CityAQIData.txt\", \"r\") as f: # 打开课程内置数据文件\n    header = next(f).strip()            # 用 next(f) 读走并跳过第 1 行表头\n    first_row = next(f).strip().split(\",\")  # 读第 1 条数据行，去换行后按逗号拆成列表\nprint(\"表头前3列:\", header.split(\",\")[:3])  # 查看表头前 3 列名称\nprint(\"首行城市:\", first_row[0], \"| 1月AQI:\", int(first_row[1]))  # 数值列记得转 int",
        "walkthrough": [
          {
            "line": "with open(\"notes.txt\", \"w\") / \"a\"",
            "note": "\"w\" 新建或清空重写，\"a\" 在末尾追加，每行末尾必须手写 \\n 换行，离开 with 自动关闭文件。"
          },
          {
            "line": "for line in f: items.append(line.strip())",
            "note": "文件按行吐出 \"Python\\n\" 等带换行的字符串，.strip() 清理后得 ['Python', 'NumPy', 'Pandas']。"
          },
          {
            "line": "header = next(f).strip()",
            "note": "先消耗掉第 1 行标题，再对后续数据行 .strip().split(\",\") 拆分字段并转 int。"
          }
        ],
        "practice": {
          "prompt": "先用 with open(\"demo_out.txt\", \"w\") 写入两行文字（\"Alice\" 和 \"Bob\"），再用 \"r\" 模式逐行读回，去掉换行符后存入列表 lines 并打印。",
          "starter": "# Write your complete code below (write demo_out.txt, read it back into lines, and print)\n",
          "solution": "# Step 1: Write two lines to demo_out.txt\nwith open(\"demo_out.txt\", \"w\") as f:\n    f.write(\"Alice\\n\")\n    f.write(\"Bob\\n\")\n\n# Step 2: Read lines back and strip newline characters\nlines = []\nwith open(\"demo_out.txt\", \"r\") as f:\n    for line in f:\n        clean_line = line.strip()\n        lines.append(clean_line)\n\n# Step 3: Print the list\nprint(lines)",
          "testCode": "if \"lines\" in _ns:\n    assert _ns[\"lines\"] == [\"Alice\", \"Bob\"], f\"lines 应为 ['Alice', 'Bob']，实际为 {_ns['lines']!r}（记得用 .strip() 去换行）\"\nelif any(v == [\"Alice\", \"Bob\"] for v in _ns.values()) or \"['Alice', 'Bob']\" in _out:\n    _notes.append(\"文件读写结果正确（['Alice', 'Bob']）！若考题指定变量名 lines，考试时记得按要求命名。\")\nelse:\n    assert False, f\"期望读取结果 ['Alice', 'Bob']，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Write two lines (\"Alice\" and \"Bob\") to \"demo_out.txt\" using with open(..., \"w\"). Then read the file back using \"r\" mode, strip newlines from each line, store them in a list named lines, and print lines.",
          "hint": "写入时每行末尾加 \\n；读取后对每行调用 .strip() 再 append 到 lines。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "The built-in dataset file \"CityAQIData.txt\" stores monthly air quality indices (Jan–Dec) for several cities, with a comma-separated header row on line 1. Read this file, collect all city names (column 1) into a list named cities, and compute the sum of January AQI values (column 2, as integers) across all cities into jan_total. Print cities and jan_total.",
            "prompt": "课程内置文件 \"CityAQIData.txt\" 记录了多个城市 1–12 月的空气质量指数（首行为列标题，逗号分隔）。请读取该数据文件，把所有城市名（第 1 列）整理到列表 cities，并计算所有城市 1 月份（Jan，第 2 列）AQI 的总和存入 jan_total，最后打印两者。",
            "starter": "# Write your complete code below\n",
            "hint": "用 with open(\"CityAQIData.txt\", \"r\") as f: 打开文件，先用 next(f) 跳过第一行表头，再对后续每行 line.strip().split(\",\") 取出 parts[0] 和 int(parts[1])。",
            "solution": "# Step 1: Initialize result containers\ncities = []\njan_total = 0\n\n# Step 2: Open CityAQIData.txt and skip header\nwith open(\"CityAQIData.txt\", \"r\") as f:\n    header = next(f)\n    for line in f:\n        clean = line.strip()\n        if clean:\n            parts = clean.split(\",\")\n            cities.append(parts[0])\n            jan_total += int(parts[1])\n\n# Step 3: Print results\nprint(cities)\nprint(jan_total)",
            "testCode": "_exp_c = [\"Shanghai\", \"Beijing\", \"ShenZhen\", \"HongKong\"]\n_ok_c = (_ns.get(\"cities\") == _exp_c) or any(v == _exp_c for v in _ns.values())\n_ok_j = (_ns.get(\"jan_total\") == 345) or any(type(v) is int and v == 345 for v in _ns.values()) or \"345\" in _out.split()\nassert _ok_c, f\"cities 应为 {_exp_c}，当前为 {_ns.get('cities')!r}\"\nassert _ok_j, f\"jan_total 应为 345（90+120+55+80），当前为 {_ns.get('jan_total')!r}\"\nif \"cities\" not in _ns or \"jan_total\" not in _ns:\n    _notes.append(\"表格文本读取与统计正确！建议按题目命名为 cities 和 jan_total。\")"
          }
        ]
      }
    ]
  },
  {
    "id": "w5",
    "num": "05",
    "title": "Week 5 · 函数、集合与字典",
    "lessons": [
      {
        "id": "w5-1",
        "title": "def 函数、return 与作用域/传址",
        "concept": [
          {
            "h": "def 函数定义、return vs print 与默认参数（无需 import）",
            "p": "Python 内置语法，无需 import。用 def 函数名(参数): 封装可复用逻辑，调用时传入实参并返回结果。关键区分：print() 只把文字印在屏幕上，函数若不写 return 则默认返回 None；要让外部变量接住结果继续运算必须写 return（执行到 return 会立即结束函数）。逗号可一次返回多值（自动打包成元组）；默认参数（如 bonus=5）必须写在必选参数后面。"
          },
          {
            "h": "局部变量作用域与可变对象传参",
            "p": "函数内部赋值的变量默认是局部变量（外部访问不到），在函数内重新给 int/str 参数赋值也不会改动外部变量。但 list 和 dict 属于可变对象：把列表传进函数后，直接调用 .append() 或改写元素 lst[i] = ... 会同步改动外部原列表——若要保护原列表不被修改，需在函数内新建空列表收集结果后再 return。"
          }
        ],
        "syntax": "# 无需 import，Python 内置函数定义语法\ndef calc(a, b):                   # 定义接收 2 个参数的函数\n    return a + b, a - b, a * b    # 返回多值（自动打包为元组），调用处可解包\n\ndef with_bonus(x, bonus=5):       # 默认参数 bonus=5 必须写在必选参数 x 后面\n    return min(x + bonus, 100)    # 必须写 return 才能把结果交回给调用方",
        "example": "# --- 块 1：多返回值函数与元组解包 ---\ndef calc(a, b):                         # 定义接收两个数字的函数\n    return a + b, a - b, a * b          # 用逗号一次返回 3 个结果（自动打包为元组）\n\ns, d, p = calc(10, 4)                   # 调用函数并直接把返回的三元素元组解包\nprint(\"和/差/积:\", s, d, p)             # 输出: 14 6 40\n\n# --- 块 2：可变列表传入函数被原地修改 ---\ndef add_item(lst):                      # 接收外部传入的列表引用\n    lst.append(\"new\")                   # 原地修改列表（未写 return，函数返回 None）\n\nbox = [\"old\"]                           # 定义外部列表\nadd_item(box)                           # 传入 box，函数内的 .append() 会直接改它\nprint(\"原地修改后 box:\", box)           # box 已变为 ['old', 'new']\n\n# --- 块 3：默认参数与新建列表保护原件 ---\ndef safe_copy(nums, bonus=5):           # bonus=5 为默认参数，调用时可不传\n    res = []                            # 新建空列表，避免改动传入的原列表 nums\n    for x in nums:                      # 逐个读取原列表元素\n        res.append(x + bonus)           # 把加分后的新值放入新列表 res\n    return res                          # 返回新列表给调用方\n\norig = [10, 20]                         # 定义原始列表\nupdated = safe_copy(orig)               # 省略 bonus 时自动按 5 计算\nprint(\"新建返回:\", updated, \"| 原列表不变:\", orig)  # orig 保持 [10, 20]",
        "walkthrough": [
          {
            "line": "return a + b, a - b, a * b",
            "note": "返回三元素元组，调用处用 s, d, p = calc(10, 4) 直接解包接收。"
          },
          {
            "line": "add_item(box)",
            "note": "列表是可变对象，函数内直接 .append() 会修改外部原列表 box。"
          },
          {
            "line": "safe_copy(orig) -> res = []",
            "note": "默认参数 bonus=5 可省略；函数内新建 res 返回，外部 orig 保持 [10, 20] 不变。"
          }
        ],
        "practice": {
          "prompt": "定义函数 stats(nums)，接收数字列表并返回元组 (最大值, 最小值, 平均值)，然后调用 stats([4, 8, 6]) 并打印结果。",
          "starter": "# Write your complete code below (define stats(nums) and test with [4, 8, 6])\n",
          "solution": "# Step 1: Define the function stats(nums)\ndef stats(nums):\n    max_val = max(nums)\n    min_val = min(nums)\n    avg_val = sum(nums) / len(nums)\n    return max_val, min_val, avg_val\n\n# Step 2: Test the function and print output\nres = stats([4, 8, 6])\nprint(res)",
          "testCode": "fn = _ns.get(\"stats\")\nassert callable(fn), \"未找到函数 stats(nums)，请检查 def stats(nums): 拼写\"\nr1 = fn([4, 8, 6])\nassert r1 == (8, 4, 6.0), f\"stats([4, 8, 6]) 应返回 (8, 4, 6.0)，实际返回了 {r1!r}\"\nr2 = fn([10, 20])\nassert r2 == (20, 10, 15.0), f\"stats([10, 20]) 应返回 (20, 10, 15.0)，实际返回了 {r2!r}\"",
          "enPrompt": "Define a function stats(nums) that takes a list of numbers and returns a tuple (maximum, minimum, average). Call stats([4, 8, 6]) and print the returned tuple.",
          "hint": "函数内可先分别求出 max_val、min_val、avg_val，再用 return max_val, min_val, avg_val 返回。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "A grading helper needs a function add_bonus(scores, bonus=5) that adds bonus points to each score in scores (capping every adjusted score at 100) and returns the adjusted scores as a new list — critically, the original list passed by the caller must remain completely unchanged. Test your function on orig = [80, 97, 65], store the result in updated, and print both orig and updated.",
            "prompt": "成绩加分工具需要一个函数 add_bonus(scores, bonus=5)：将列表中每个分数加上 bonus（单科封顶 100 分），并返回调整后的新列表，同时严格保证调用方传入的原列表不被修改。请用 orig = [80, 97, 65] 测试并将返回值存入 updated，最后打印 orig 和 updated。",
            "starter": "# Write your complete code below\n",
            "hint": "在函数内新建空列表 res = []，遍历 scores 将 min(s + bonus, 100) 追加进 res 后 return res，避免直接改写 scores[i]。",
            "solution": "# Step 1: Define add_bonus returning a new list without mutating scores\ndef add_bonus(scores, bonus=5):\n    res = []\n    for s in scores:\n        res.append(min(s + bonus, 100))\n    return res\n\n# Step 2: Test and confirm orig is unchanged\norig = [80, 97, 65]\nupdated = add_bonus(orig)\nprint(orig)\nprint(updated)",
            "testCode": "fn = _ns.get(\"add_bonus\")\nassert callable(fn), \"未找到函数 add_bonus(scores, bonus=5)，请检查函数名\"\n_probe = [80, 97, 65]\n_r1 = fn(_probe)\nassert _r1 == [85, 100, 70], f\"add_bonus([80, 97, 65]) 应返回 [85, 100, 70]，实际返回 {_r1!r}\"\nassert _probe == [80, 97, 65], \"原列表被函数修改了！请在函数内新建列表返回，不要原地改动输入列表\"\nassert fn([90, 95], bonus=10) == [100, 100], \"请确认 bonus 参数生效且上限为 100\"\nif \"orig\" in _ns:\n    assert _ns[\"orig\"] == [80, 97, 65], \"外部列表 orig 不应被修改\"\nif \"updated\" not in _ns:\n    _notes.append(\"函数编写正确且保护了原列表！建议按题目将结果存入 updated。\")"
          }
        ]
      },
      {
        "id": "w5-2",
        "title": "字典计数神器 .get() 与遍历",
        "demo": "dict",
        "concept": [
          {
            "h": "字典的构成与 3 种遍历方式（无需 import）",
            "p": "Python 内置容器，无需 import。字典 dict 用 {键: 值} 存储键值对（键唯一且不可变，空字典写 {}）。遍历规则：for k in d: 默认只吐出键（key）；d.values() 吐出所有值；for k, v in d.items(): 每次吐出一个 (键, 值) 元组；成员判断 k in d 也只检查键是否存在。"
          },
          {
            "h": ".get(k, 0) 安全计数与 max(d, key=d.get)",
            "p": "直接用 d[k] 读取不存在的键会报 KeyError；改用 d.get(k, 0) 作用于字典，键存在返回对应值、不存在安全返回默认值 0。高频计数写法：counts[w] = counts.get(w, 0) + 1。按值找最大键用 max(d, key=d.get)，它会按各键对应的 value 比较大小，返回最大 value 对应的键（注意返回的是键，不是值）。"
          }
        ],
        "syntax": "# 无需 import，Python 内置 dict 与 max()\ncounts = {}                            # 初始化空字典\nfor w in [\"cat\", \"dog\", \"cat\"]:\n    counts[w] = counts.get(w, 0) + 1   # 键不存在时 .get() 返回 0，再加 1 存入\nfor k, v in counts.items():            # .items() 同时吐出 (键, 值)\n    print(k, v)\ntop_key = max(counts, key=counts.get)  # 按 value 比较大小，返回次数最多的键",
        "example": "# --- 块 1：用 .get(k, 0) + 1 统计字符频次 ---\nsentence = \"banana\"                     # 待统计的字符串\nfreq = {}                               # 初始化空字典，用来存放 {字符: 次数}\nfor ch in sentence:                     # 遍历字符串，每次吐出 1 个字符 ch\n    freq[ch] = freq.get(ch, 0) + 1      # 首次出现取 0+1=1，再次出现原次数 +1\nprint(\"频次字典:\", freq)                # 输出: {'b': 1, 'a': 3, 'n': 2}\n\n# --- 块 2：.items() 遍历与 max(..., key=freq.get) 找最大键 ---\nfor k, v in freq.items():               # .items() 每次吐出 (键, 值) 元组并解包\n    print(f\"字符 {k}: 出现 {v} 次\")     # 逐项打印每个字符及其次数\ntop_ch = max(freq, key=freq.get)        # 按各键对应的值比大小，返回最高频的键 'a'\nprint(\"最高频字符:\", top_ch, \"| 出现次数:\", freq[top_ch])  # 通过 freq[top_ch] 取回次数 3",
        "walkthrough": [
          {
            "line": "freq[ch] = freq.get(ch, 0) + 1",
            "note": "首次遇到新键时 .get() 安全返回 0 再加 1 存入，不会触发 KeyError；重复遇到时原计数加 1。"
          },
          {
            "line": "for k, v in freq.items():",
            "note": ".items() 每次吐出 (键, 值) 元组；若只写 for k in freq 则只会吐出键。"
          },
          {
            "line": "top_ch = max(freq, key=freq.get)",
            "note": "以每个键对应的 value 作为比较依据，直接返回次数最多的键 'a'。"
          }
        ],
        "practice": {
          "prompt": "定义列表 words = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"]，统计每个单词的出现次数存入字典 counts 并打印。",
          "starter": "# Write your complete code below (define words, count into dictionary counts, and print)\n",
          "solution": "# Step 1: Define the word list and empty dictionary\nwords = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"]\ncounts = {}\n\n# Step 2: Count each word's frequency\nfor w in words:\n    old_cnt = counts.get(w, 0)\n    counts[w] = old_cnt + 1\n\n# Step 3: Print the frequency dictionary\nprint(counts)",
          "testCode": "_exp = {\"py\": 3, \"ai\": 2, \"data\": 1}\nif \"counts\" in _ns:\n    assert _ns[\"counts\"] == _exp, f\"counts 应为 {_exp}，实际为 {_ns['counts']!r}\"\nelif any(v == _exp for v in _ns.values()):\n    _notes.append(\"字典计数结果完全正确！若考题指定变量名 counts，考试时记得按要求命名。\")\nelse:\n    assert False, f\"期望统计结果 {_exp}，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define words = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"]. Count the frequency of each word into a dictionary named counts and print counts.",
          "hint": "初始化空字典 counts = {}，遍历时用 counts.get(w, 0) + 1 累加计数。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "Ballots from a club election are recorded in votes = [\"B\", \"A\", \"C\", \"A\", \"B\", \"A\", \"C\", \"A\"]. Compute the vote count for each candidate into a dictionary tally, identify the winning candidate with the most votes (winner) and their total votes (top_votes), and print tally, winner, and top_votes.",
            "prompt": "社团选举收到一批选票记录：votes = [\"B\", \"A\", \"C\", \"A\", \"B\", \"A\", \"C\", \"A\"]。请统计每位候选人的得票数存入字典 tally，找出得票最多的获胜者存入 winner 及其票数存入 top_votes，最后打印三者。",
            "starter": "# Write your complete code below\n",
            "hint": "计数可用 tally[v] = tally.get(v, 0) + 1；找最高票候选人可用 max(tally, key=tally.get) 或遍历 tally.items() 比较。",
            "solution": "# Step 1: Define votes and count into tally\nvotes = [\"B\", \"A\", \"C\", \"A\", \"B\", \"A\", \"C\", \"A\"]\ntally = {}\nfor v in votes:\n    tally[v] = tally.get(v, 0) + 1\n\n# Step 2: Find the candidate with the maximum votes\nwinner = max(tally, key=tally.get)\ntop_votes = tally[winner]\n\n# Step 3: Print results\nprint(tally)\nprint(winner, top_votes)",
            "testCode": "_exp_t = {\"B\": 2, \"A\": 4, \"C\": 2}\n_ok_t = (_ns.get(\"tally\") == _exp_t) or any(v == _exp_t for v in _ns.values())\n_ok_w = (_ns.get(\"winner\") == \"A\") or any(v == \"A\" for v in _ns.values()) or \"A\" in _out.split()\n_ok_v = (_ns.get(\"top_votes\") == 4) or any(type(v) is int and v == 4 for v in _ns.values()) or \"4\" in _out.split()\nassert _ok_t, f\"tally 应为 {_exp_t}，当前为 {_ns.get('tally')!r}\"\nassert _ok_w and _ok_v, f\"winner 应为 'A'、top_votes 应为 4，当前 winner={_ns.get('winner')!r}, top_votes={_ns.get('top_votes')!r}\"\nif not all(k in _ns for k in (\"tally\", \"winner\", \"top_votes\")):\n    _notes.append(\"计票与最高票查找正确！建议按题目命名为 tally、winner、top_votes。\")"
          }
        ]
      },
      {
        "id": "w5-3",
        "title": "集合 Set 去重与集合运算",
        "concept": [
          {
            "h": "集合的构成、空集合陷阱与去重（无需 import）",
            "p": "Python 内置容器，无需 import。集合 set 是装满不重复元素的无序容器：非空集合用花括号 {1, 2, 3} 或 set(列表) 创建（可一键去重）；核心易错点：空集合必须写 set()，因为 {} 创建的是空字典 dict！集合无序，不能写 s[0] 索引（会报 TypeError），for x in s 每次吐出 1 个去重元素但顺序不固定，需要有序结果时用 sorted(s) 返回排序后的新列表。"
          },
          {
            "h": "增删方法与四大集合运算",
            "p": "s.add(x) 原地添加元素，s.discard(x) 原地安全删除（元素不存在也不报错，而 .remove(x) 不存在会报 KeyError）。集合运算符作用于两个集合并返回新集合：并集 A | B、交集 A & B、差集 A - B（仅在 A 不在 B）、对称差集 A ^ B（各自独有）。"
          }
        ],
        "syntax": "# 无需 import，Python 内置 set\nempty_s = set()         # 空集合必须写 set()（{} 是空字典！）\nA = {1, 2, 3}           # 非空集合直接用花括号\nB = {2, 3, 4}\nA | B                   # 并集 -> {1, 2, 3, 4}\nA & B                   # 交集 -> {2, 3}\nA - B                   # 差集（仅属 A）-> {1}\nA ^ B                   # 对称差集 -> {1, 4}\nsorted(A)               # 将集合转为升序新列表 -> [1, 2, 3]",
        "example": "# --- 块 1：set() 列表去重与 sorted() 排序 ---\ncities = [\"HK\", \"SZ\", \"HK\", \"SH\", \"SZ\"] # 含有重复项的城市列表\nunique_cities = set(cities)             # 转为集合自动去重 -> {'HK', 'SH', 'SZ'}（顺序不固定）\nordered = sorted(unique_cities)         # 集合不能索引，用 sorted() 转为按字母排序的新列表\nprint(\"去重后排序:\", ordered, \"| 去重个数:\", len(unique_cities))  # 输出列表与个数 3\nprint(\"空集合类型:\", type(set()), \"| {} 类型:\", type({}))  # 对比 set() 与 {} 的区别\n\n# --- 块 2：集合的并集、交集、差集与对称差集 ---\nA, B = {1, 2, 3}, {2, 3, 4}             # 定义两个整数集合\nprint(\"并集 A | B:\", A | B)             # 两个集合的全部元素 -> {1, 2, 3, 4}\nprint(\"交集 A & B:\", A & B)             # 两个集合的共有元素 -> {2, 3}\nprint(\"差集 A - B:\", A - B)             # 仅在 A 中出现的元素 -> {1}\nprint(\"对称差 A ^ B:\", A ^ B)           # 只在其中一方出现的元素 -> {1, 4}",
        "walkthrough": [
          {
            "line": "unique_cities = set(cities); sorted(unique_cities)",
            "note": "set() 去除重复元素，再用 sorted() 生成按字母排序的新列表 ['HK', 'SH', 'SZ']。"
          },
          {
            "line": "type(set()) vs type({})",
            "note": "空集合必须用 set() 创建，空花括号 {} 的类型是 dict（空字典）。"
          },
          {
            "line": "A | B, A & B, A - B, A ^ B",
            "note": "作用于两个集合并返回新集合，原集合 A 和 B 均保持不变。"
          }
        ],
        "practice": {
          "prompt": "定义两个集合 s1 = {10, 20, 30, 40} 和 s2 = {30, 40, 50}，求两者的交集存入 common、仅属于 s1 的差集存入 only_s1，最后打印。",
          "starter": "# Write your complete code below (define sets s1 & s2, compute common & only_s1, and print)\n",
          "solution": "# Step 1: Define the two sets with curly braces\ns1 = {10, 20, 30, 40}\ns2 = {30, 40, 50}\n\n# Step 2: Compute intersection and difference\ncommon = s1 & s2\nonly_s1 = s1 - s2\n\n# Step 3: Print the results\nprint(common, only_s1)",
          "testCode": "_ok_c = (\"common\" in _ns and _ns[\"common\"] == {30, 40}) or any(v == {30, 40} for v in _ns.values())\n_ok_o = (\"only_s1\" in _ns and _ns[\"only_s1\"] == {10, 20}) or (\"only_l1\" in _ns and _ns[\"only_l1\"] == {10, 20}) or any(v == {10, 20} for v in _ns.values())\nassert _ok_c, f\"交集应为 {{30, 40}}，当前 common={_ns.get('common')!r}\"\nassert _ok_o, f\"仅属于 s1 的差集应为 {{10, 20}}，当前 only_s1={_ns.get('only_s1', _ns.get('only_l1'))!r}\"\nif \"common\" not in _ns or (\"only_s1\" not in _ns and \"only_l1\" not in _ns):\n    _notes.append(\"集合交集与差集结果正确！考试时建议按题干命名为 common 和 only_s1。\")",
          "enPrompt": "Define two sets s1 = {10, 20, 30, 40} and s2 = {30, 40, 50}. Find their intersection (assign to common) and elements only in s1 (assign to only_s1). Print common and only_s1.",
          "hint": "非空集合直接用花括号 { } 定义；交集用 &，差集用 -。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "A text analysis pipeline receives text = \"data science and data mining build data insight\". Build an alphabetically sorted list of all distinct words (no duplicates) stored in unique_sorted, and record how many distinct words exist in unique_cnt. Print unique_sorted and unique_cnt.",
            "prompt": "文本分析任务收到一段英文文本：text = \"data science and data mining build data insight\"。请提取其中所有不重复的单词，按字母顺序整理成列表存入 unique_sorted，并记录不重复单词的总数存入 unique_cnt，最后打印两者。",
            "starter": "# Write your complete code below\n",
            "hint": "先用 text.split() 拆成单词列表，再用 set(...) 去重，最后 sorted(...) 生成按字母排序的列表并用 len() 计数。",
            "solution": "# Step 1: Define text and split into words\ntext = \"data science and data mining build data insight\"\nwords = text.split()\n\n# Step 2: Deduplicate with set and sort alphabetically\nunique_set = set(words)\nunique_sorted = sorted(unique_set)\nunique_cnt = len(unique_sorted)\n\n# Step 3: Print results\nprint(unique_sorted)\nprint(unique_cnt)",
            "testCode": "_exp_u = [\"and\", \"build\", \"data\", \"insight\", \"mining\", \"science\"]\n_ok_u = (_ns.get(\"unique_sorted\") == _exp_u) or any(v == _exp_u for v in _ns.values())\n_ok_c = (_ns.get(\"unique_cnt\") == 6) or any(type(v) is int and v == 6 for v in _ns.values()) or \"6\" in _out.split()\nassert _ok_u, f\"unique_sorted 应为 {_exp_u}，当前为 {_ns.get('unique_sorted')!r}\"\nassert _ok_c, f\"unique_cnt 应为 6，当前为 {_ns.get('unique_cnt')!r}\"\nif \"unique_sorted\" not in _ns or \"unique_cnt\" not in _ns:\n    _notes.append(\"去重与排序结果正确！建议按题目命名为 unique_sorted 和 unique_cnt。\")"
          }
        ]
      }
    ]
  },
  {
    "id": "w6",
    "num": "06",
    "title": "Week 6 · Lambda、递归与推导式",
    "lessons": [
      {
        "id": "w6-1",
        "title": "Lambda 匿名函数与列表/字典推导式",
        "concept": [
          {
            "h": "Lambda 匿名函数：单行 def（无需 import）",
            "p": "Python 内置语法，无需 import。lambda 就是把只有一行 return 的 def 压缩成一行，写法：lambda 参数: 表达式。冒号左边是输入参数，冒号右边直接就是返回值（不需要也绝不能写 return）。例如 def f(x): return x * 2 等价于 lambda x: x * 2，返回一个可调用函数对象。"
          },
          {
            "h": "sorted(..., key=lambda x: x[1]) 中 x 由谁传入？",
            "p": "写 sorted(items, key=lambda x: x[1]) 时不需要提前定义 x。sorted() 会在内部遍历列表 items，自动把每一项元素（例如元组 (\"Pen\", 12)）依次传给参数 x，再用冒号右边算出的 x[1]（12）作为排序依据，最终返回排好序的新列表。参数名 x 可任意命名（如 item），关键是看列表元素本身是元组、数字还是字典。"
          },
          {
            "h": "列表 / 字典推导式与两种 if 写法",
            "p": "推导式作用于可迭代对象并直接返回新列表/新字典：① 末尾 if 只做筛选（[x*2 for x in nums if x > 0]，不满足则丢弃）；② 前置 if-else 做二选一映射（[\"Pass\" if s >= 60 else \"Fail\" for s in scores]，保留每个元素）；③ 字典推导用 {k: v for ...}。"
          }
        ],
        "syntax": "# 无需 import，Python 内置 lambda 与推导式语法\n# 1. def 与 lambda 完全等价对比：\ndef square(x): return x ** 2       # 普通 def 写法\nsquare = lambda x: x ** 2          # 等价 lambda 写法（冒号右即返回值，不可写 return）\n\n# 2. 配合 sorted：sorted 自动把 items 中每个元素喂给 x，按 x[1]（价格）降序\nsorted(items, key=lambda x: x[1], reverse=True)\n\n# 3. 列表 / 字典推导式：\n[w.upper() for w in words if len(w) > 2]         # 末尾 if：只筛选保留\n[\"Pass\" if s >= 60 else \"Fail\" for s in scores]  # 前置 if-else：每项二选一\n{n: n ** 2 for n in range(1, 5)}                 # 字典推导式 -> {1:1, 2:4, 3:9, 4:16}",
        "example": "# --- 块 1：列表推导式（末尾 if 筛选 vs 前置 if-else 映射） ---\nwords = [\"hi\", \"python\", \"ai\", \"data\"]  # 原始字符串列表\nlong_upper = [w.upper() for w in words if len(w) > 2]  # 末尾 if 仅保留长度 >2 的词并转大写\nscores = [85, 52, 74]                   # 学生分数列表\nlabels = [\"Pass\" if s >= 60 else \"Fail\" for s in scores]  # 前置 if-else 为每个分数打标签\nsquares = {n: n ** 2 for n in range(1, 4)}  # 字典推导式生成 {数字: 平方}\nprint(\"筛选转大写:\", long_upper)        # 输出: ['PYTHON', 'DATA']\nprint(\"及格标签:\", labels)              # 输出: ['Pass', 'Fail', 'Pass']\nprint(\"平方字典:\", squares)             # 输出: {1: 1, 2: 4, 3: 9}\n\n# --- 块 2：lambda 单行函数与 sorted(key=lambda ...) ---\ndouble = lambda x: x * 2                # 单行匿名函数，等价于 def double(x): return x * 2\nprint(\"lambda 直接调用:\", double(7))    # 输出: 14\nitems = [(\"Pen\", 12), (\"Bag\", 120), (\"Book\", 45)]  # (商品名, 价格) 元组列表\nby_price = sorted(items, key=lambda x: x[1], reverse=True)  # sorted 自动把每个元组喂给 x，按 x[1] 降序\nprint(\"按价格降序:\", by_price)          # 输出: [('Bag', 120), ('Book', 45), ('Pen', 12)]",
        "walkthrough": [
          {
            "line": "[w.upper() for w in words if len(w) > 2]",
            "note": "末尾 if 过滤掉长度 <= 2 的词，仅保留满足条件的项并转大写，得 ['PYTHON', 'DATA']。"
          },
          {
            "line": "[\"Pass\" if s >= 60 else \"Fail\" for s in scores]",
            "note": "带 else 的条件表达式必须放在 for 前面，为列表中每一项生成对应标签。"
          },
          {
            "line": "sorted(items, key=lambda x: x[1], reverse=True)",
            "note": "sorted() 自动把每个商品元组传给 x，按元组索引 1（价格）从高到低返回新列表。"
          }
        ],
        "practice": {
          "prompt": "定义列表 nums = [1, 2, 3, 4, 5, 6]，使用列表推导式筛出所有偶数并各自乘以 10 存入 result（应得 [20, 40, 60]），最后打印 result。",
          "starter": "# Write your complete code below (define nums, build result via list comprehension, and print)\n",
          "solution": "# Step 1: Define the input list\nnums = [1, 2, 3, 4, 5, 6]\n\n# Step 2: Filter even numbers and multiply by 10 using list comprehension\nresult = [x * 10 for x in nums if x % 2 == 0]\n\n# Step 3: Print result\nprint(result)",
          "testCode": "assert \"[\" in __user_code__ and \"for\" in __user_code__, \"请使用列表推导式实现\"\nif \"result\" in _ns:\n    assert _ns[\"result\"] == [20, 40, 60], f\"result 应为 [20, 40, 60]，实际为 {_ns['result']!r}\"\nelif any(v == [20, 40, 60] for v in _ns.values()) or \"[20, 40, 60]\" in _out:\n    _notes.append(\"列表推导式结果正确（[20, 40, 60]）！若考题指定变量名 result，考试时记得赋值。\")\nelse:\n    assert False, f\"期望结果 [20, 40, 60]，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define list nums = [1, 2, 3, 4, 5, 6]. Use a list comprehension to select all even numbers and multiply each by 10. Store the list in result (expected: [20, 40, 60]) and print result.",
          "hint": "列表推导式基本格式：[表达式 for 变量 in 列表 if 条件]。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "A shop catalog lists products as (name, price) tuples: items = [(\"Book\", 45), (\"Pen\", 12), (\"Bag\", 120), (\"Mug\", 35)]. Produce a new list by_price ranked from most expensive to cheapest (keeping items intact). Also create a one-argument callable tax_calc(p) that returns the price with 10% tax added, rounded to 2 decimal places, compute bag_taxed = tax_calc(120), and print by_price and bag_taxed.",
            "prompt": "商店目录用 (商品名, 价格) 元组记录了商品信息：items = [(\"Book\", 45), (\"Pen\", 12), (\"Bag\", 120), (\"Mug\", 35)]。请生成按价格从高到低排列的新列表存入 by_price（不改动原列表）；再定义一个单参数函数 tax_calc(p) 计算含 10% 税的价格并保留 2 位小数，调用计算 bag_taxed = tax_calc(120)，最后打印 by_price 和 bag_taxed。",
            "starter": "# Write your complete code below\n",
            "hint": "排序可用 sorted(items, key=lambda x: x[1], reverse=True)；单行函数可用 tax_calc = lambda p: round(p * 1.1, 2)（或 def）。",
            "solution": "# Step 1: Define item tuples\nitems = [(\"Book\", 45), (\"Pen\", 12), (\"Bag\", 120), (\"Mug\", 35)]\n\n# Step 2: Sort by price descending using lambda key\nby_price = sorted(items, key=lambda x: x[1], reverse=True)\n\n# Step 3: Define lambda tax_calc and evaluate\ntax_calc = lambda p: round(p * 1.1, 2)\nbag_taxed = tax_calc(120)\n\n# Step 4: Print results\nprint(by_price)\nprint(bag_taxed)",
            "testCode": "_exp_bp = [(\"Bag\", 120), (\"Book\", 45), (\"Mug\", 35), (\"Pen\", 12)]\n_ok_bp = (_ns.get(\"by_price\") == _exp_bp) or any(v == _exp_bp for v in _ns.values())\nassert _ok_bp, f\"by_price 应为 {_exp_bp}，当前为 {_ns.get('by_price')!r}\"\nif \"items\" in _ns:\n    assert _ns[\"items\"] == [(\"Book\", 45), (\"Pen\", 12), (\"Bag\", 120), (\"Mug\", 35)], \"请保持原列表 items 不被原地修改\"\nfn = _ns.get(\"tax_calc\")\nassert callable(fn), \"未找到函数 tax_calc\"\nassert fn(120) == 132.0 and fn(50) == 55.0, f\"tax_calc(120) 应为 132.0，实际为 {fn(120)!r}\"\n_ok_bt = (_ns.get(\"bag_taxed\") == 132.0) or \"132.0\" in _out\nassert _ok_bt, f\"bag_taxed 应为 132.0，当前为 {_ns.get('bag_taxed')!r}\"\nif \"by_price\" not in _ns or \"bag_taxed\" not in _ns:\n    _notes.append(\"排序与含税价计算正确！建议按题目命名为 by_price 和 bag_taxed。\")"
          }
        ]
      },
      {
        "id": "w6-2",
        "title": "递归函数（Base Case）与 yield 生成器",
        "concept": [
          {
            "h": "递归函数两要素：Base Case 出口 + 缩小规模（无需 import）",
            "p": "Python 内置函数调用机制，无需 import。递归是指函数内部调用自身，必须同时具备两要素：① Base Case（基准出口，如 if n <= 0: return 0），缺少出口会无限调用并报 RecursionError；② 递归步（缩小问题规模向出口逼近，如 n - 1 或 s[1:-1]）。例如 rec_sum(3) 展开为 3 + (2 + (1 + 0))，触底后逐层回传结果。"
          },
          {
            "h": "yield 生成器与 next() / list() 按需消费",
            "p": "Python 内置关键字，无需 import。函数体用 yield 替代 return 后，调用该函数不会立即执行主体，而是返回一个生成器对象 g（不提前把全部元素存进内存）。每次调用 next(g) 会运行到下一个 yield、吐出 1 个值并暂停保存状态；for x in g 或 list(g) 会连续消耗剩余全部值，耗尽后再取会停止（一次性序列，不可回头重遍历）。"
          }
        ],
        "syntax": "# 无需 import，Python 内置递归与 yield 生成器\ndef rec_sum(n):\n    if n <= 0: return 0           # Base Case：终止出口，防止无限递归\n    return n + rec_sum(n - 1)     # 递归步：规模减 1，向出口逼近\n\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n                   # 按需吐出 1 个值并暂停，下次从这里继续\n        n += 1\n\ng = count_up(3)                   # 创建生成器对象（此时尚未产出数值）\nfirst = next(g)                   # 触发第 1 次产出 -> 1\nrest = list(g)                    # 消耗剩余全部值 -> [2, 3]",
        "example": "# --- 块 1：递归函数（Base Case 出口与缩小规模） ---\ndef rec_sum(n):                         # 递归计算 1 + 2 + ... + n\n    if n <= 0:                          # Base Case：n <= 0 时触底返回 0\n        return 0\n    return n + rec_sum(n - 1)           # 递归步：当前 n 加上前 n-1 项之和\n\ndef is_palindrome(s):                   # 递归判断字符串是否左右对称（回文）\n    if len(s) <= 1:                     # Base Case：长度 0 或 1 必然是回文\n        return True\n    return s[0] == s[-1] and is_palindrome(s[1:-1])  # 首尾相等且去首尾后仍是回文\n\nprint(\"1..5 递归和:\", rec_sum(5))       # 5+4+3+2+1+0 = 15\nprint(\"level 是回文吗?\", is_palindrome(\"level\"), \"| python 呢?\", is_palindrome(\"python\"))\n\n# --- 块 2：yield 生成器与 next() / list() 消费 ---\ndef count_up(limit):                    # 带 yield 的生成器函数，按需产出 1..limit\n    n = 1                               # 起始值设为 1\n    while n <= limit:                   # 未超上限时持续按需产出\n        yield n                         # 吐出当前 n 并暂停，等待下次 next()\n        n += 1                          # 恢复运行后自增 1\n\ng = count_up(4)                         # 创建生成器对象（不提前生成整张列表）\nfirst = next(g)                         # 手动取出第 1 个值 -> 1（生成器停在 n=1 处）\nrest = list(g)                          # 收集剩余未消耗的全部值 -> [2, 3, 4]\nprint(\"next 首值:\", first, \"| 剩余全部:\", rest)  # 验证按需消费\nprint(\"耗尽后再转 list:\", list(g))      # 生成器只能消费一次，耗尽后为空列表 []",
        "walkthrough": [
          {
            "line": "if n <= 0: return 0",
            "note": "递归出口 Base Case，确保 rec_sum(5) 在 n=0 处触底并逐层回传相加得 15。"
          },
          {
            "line": "s[0] == s[-1] and is_palindrome(s[1:-1])",
            "note": "每次比较首尾字符并切掉首尾缩小 2 个字符，直至长度 <= 1 触发出口。"
          },
          {
            "line": "first = next(g); rest = list(g); list(g)",
            "note": "next(g) 吐出 1 并暂停；list(g) 接着消耗剩余的 [2, 3, 4]；再次 list(g) 已耗尽得 []。"
          }
        ],
        "practice": {
          "prompt": "编写递归函数 power(base, exp) 计算 base 的 exp 次方（exp 为非负整数，不要用 **；Base Case：exp == 0 时返回 1），测试并打印 power(2, 5)。",
          "starter": "# Write your complete code below (define recursive power(base, exp) and print power(2, 5))\n",
          "solution": "# Step 1: Define recursive function power(base, exp)\ndef power(base, exp):\n    if exp == 0:\n        return 1\n    sub_result = power(base, exp - 1)\n    return base * sub_result\n\n# Step 2: Test with power(2, 5) and print\nans = power(2, 5)\nprint(ans)",
          "testCode": "fn = _ns.get(\"power\")\nassert callable(fn), \"未找到函数 power(base, exp)，请检查函数名拼写\"\nassert \"**\" not in __user_code__, \"请用递归实现，不要直接使用 ** 运算符\"\nassert fn(2, 5) == 32, f\"power(2, 5) 应返回 32，实际返回 {fn(2, 5)!r}\"\nassert fn(3, 0) == 1, f\"power(3, 0) 应返回 1（Base Case），实际返回 {fn(3, 0)!r}\"\nassert fn(5, 3) == 125, f\"power(5, 3) 应返回 125，实际返回 {fn(5, 3)!r}\"",
          "enPrompt": "Write a recursive function power(base, exp) to compute base raised to exp (non-negative integer; do not use **). Base case: when exp == 0, return 1. Call power(2, 5) and print the result.",
          "hint": "先写停止条件 if exp == 0: return 1，再返回 base * power(base, exp - 1)。"
        },
        "extraPractices": [
          {
            "label": "场景实战",
            "enPrompt": "To process a sequence of even IDs lazily without building the whole list upfront, define a generator function even_gen(limit) that produces even integers 0, 2, 4, ... up to and including limit on demand. Create g = even_gen(6), fetch only the very first value into first, collect all remaining values into a list rest, and print first and rest.",
            "prompt": "为避免一次性在内存中构造完整序列，请编写一个按需产出数据的生成器函数 even_gen(limit)，依次生成 0, 2, 4, ... 直至不超过 limit 的所有偶数。创建生成器 g = even_gen(6)，先单独取出第 1 个值存入 first，再将其余未消耗的值全部收集为列表存入 rest，最后打印 first 和 rest。",
            "starter": "# Write your complete code below\n",
            "hint": "在函数体中使用 yield n 逐个产出偶数；取出首个值用 first = next(g)，收集剩余值用 rest = list(g)。",
            "solution": "# Step 1: Define generator function even_gen(limit)\ndef even_gen(limit):\n    n = 0\n    while n <= limit:\n        yield n\n        n += 2\n\n# Step 2: Create generator, consume first item with next(), rest with list()\ng = even_gen(6)\nfirst = next(g)\nrest = list(g)\n\n# Step 3: Print first and rest\nprint(first, rest)",
            "testCode": "import types\nfn = _ns.get(\"even_gen\")\nassert callable(fn), \"未找到生成器函数 even_gen(limit)\"\n_g = fn(8)\nassert isinstance(_g, types.GeneratorType), \"even_gen(limit) 应返回生成器对象（请使用 yield 而非 return 列表）\"\nassert list(_g) == [0, 2, 4, 6, 8], f\"list(even_gen(8)) 应为 [0, 2, 4, 6, 8]\"\nassert _ns.get(\"first\") == 0 or \"0\" in _out.split(), f\"first 应为 0，当前为 {_ns.get('first')!r}\"\n_ok_r = (_ns.get(\"rest\") == [2, 4, 6]) or any(v == [2, 4, 6] for v in _ns.values())\nassert _ok_r, f\"rest 应为 [2, 4, 6]，当前为 {_ns.get('rest')!r}\"\nif \"first\" not in _ns or \"rest\" not in _ns:\n    _notes.append(\"生成器实现正确！建议按题目命名为 first 和 rest。\")"
          }
        ]
      }
    ]
  }
];
