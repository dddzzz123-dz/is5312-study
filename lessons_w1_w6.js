/* IS5312 Systematic Curriculum (WEEKS_PART1) — Bilingual Prompts & Step-by-Step Solutions */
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
            "h": "什么是变量？",
            "p": "变量就是给数据贴一个名字标签（例如 score = 95）。等号 = 在 Python 里意思是“把右边的值放进左边的名字里”，不是数学里的相等。"
          },
          {
            "h": "4 种最基本数据类型",
            "p": "整数 int（95）、小数 float（3.14）、字符串 str（必须带引号 \"Ada\"）、布尔值 bool（True / False，首字母必须大写）。用 type(x) 可以查看类型。"
          },
          {
            "h": "print() 的 sep 与 end 参数",
            "p": "print(a, b) 默认在多个值之间插一个空格。sep 是 separator（分隔符）的缩写，例如 print(\"IS5312\", 3, sep=\": \") 会把中间的空格换成 \": \"，输出 IS5312: 3；end=\"\" 则取消末尾自动换行。"
          }
        ],
        "syntax": "name = \"Ada\"          # str 字符串\nage = 20              # int 整数\ngpa = 3.85            # float 小数\nis_pass = True        # bool 布尔值\nprint(name, age, sep=\": \")",
        "example": "name = \"Ada\"\nscore = 92\nprint(\"姓名:\", name)\nprint(name, score, sep=\" -> \")\nprint(type(name), type(score), type(score / 2))",
        "walkthrough": [
          {
            "line": "name = \"Ada\"",
            "note": "把文字 \"Ada\" 存进变量 name，加引号所以类型是 str。"
          },
          {
            "line": "score = 92",
            "note": "把整数 92 存进 score，类型是 int。"
          },
          {
            "line": "print(name, score, sep=\" -> \")",
            "note": "用 \" -> \" 替代默认空格连接输出：Ada -> 92。"
          },
          {
            "line": "type(score / 2)",
            "note": "普通除法 / 永远返回小数 float（46.0）。"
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
            "h": "7 个算术运算符",
            "p": "+ 加、- 减、* 乘、/ 普通除法（结果恒为 float）、// 整除（向下取整数商）、% 取余数、** 乘方。"
          },
          {
            "h": "运算优先级（从高到低）",
            "p": "圆括号 () > 乘方 ** > 乘除整除余数 (* / // %) > 加减 (+ -)。拿不准就加括号！"
          },
          {
            "h": "整除与取余的实战价值",
            "p": "判断 x 能否被 k 整除：x % k == 0；换算时间/硬币找零（如 16 天是几周零几天）：16 // 7 得 2 周，16 % 7 得 2 天。"
          }
        ],
        "syntax": "10 / 3   # 3.3333...\n10 // 3  # 3  (整除商)\n10 % 3   # 1  (余数)\n2 ** 3   # 8  (乘方)",
        "example": "total_days = 16\nweeks = total_days // 7\nremain = total_days % 7\nprint(f\"{total_days}天 = {weeks}周零{remain}天\")\nprint(\"优先级测试:\", 2 + 3 * 2 ** 2)",
        "walkthrough": [
          {
            "line": "weeks = total_days // 7",
            "note": "16 除以 7 的整数商是 2。"
          },
          {
            "line": "remain = total_days % 7",
            "note": "16 除以 7 余 2，所以剩余 2 天。"
          },
          {
            "line": "2 + 3 * 2 ** 2",
            "note": "先算 2**2=4，再算 3*4=12，最后 2+12=14。"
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
            "h": "input() 的头号陷阱",
            "p": "input() 读进来的永远是字符串 str！哪怕用户输入 10，它也是 \"10\"，直接相加会变成字符串拼接 \"1020\"。做数学运算前必须转 int() 或 float()。"
          },
          {
            "h": "int() vs round() vs abs()",
            "p": "int(7.9) 直接截断小数得 7（不四舍五入）；round(3.146, 2) 四舍五入保留 2 位得 3.15；abs(-5.2) 求绝对值得 5.2。"
          }
        ],
        "syntax": "price = float(\"19.9\")   # 转小数\nqty = int(\"3\")          # 转整数\nround(3.146, 2)         # 3.15\nabs(-8)                 # 8",
        "example": "raw_a = \"12\"\nraw_b = \"8\"\nprint(\"不转换直接加:\", raw_a + raw_b)\nprint(\"转 int 后相加:\", int(raw_a) + int(raw_b))\nprint(\"int(7.9) =\", int(7.9), \"| round(7.9) =\", round(7.9))\nprint(\"abs(-4.5) =\", abs(-4.5))",
        "walkthrough": [
          {
            "line": "raw_a + raw_b",
            "note": "两个字符串相加是直接拼起来，输出 \"128\"。"
          },
          {
            "line": "int(raw_a) + int(raw_b)",
            "note": "先转成整数再加，才得到 20。"
          },
          {
            "line": "int(7.9) vs round(7.9)",
            "note": "int() 砍掉小数得 7，round() 四舍五入得 8。"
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
            "h": "为什么用 f-string？",
            "p": "在引号前面写一个 f，就能直接在字符串里用 {变量} 插入数据，不用写一堆加号和 str()。"
          },
          {
            "h": "考试最高频格式写法",
            "p": "{val:.2f} 保留 2 位小数（如 4.50）；{rate:.1%} 自动乘 100 并加百分号（如 0.256 → 25.6%）；{name:<10} 左对齐占 10 格。"
          }
        ],
        "syntax": "avg = 4.268\nprint(f\"Avg: {avg:.2f}\")     # Avg: 4.27\nroi = 0.256\nprint(f\"ROI: {roi:.1%}\")     # ROI: 25.6%",
        "example": "item = \"Coffee\"\nprice = 38.5\ntax_rate = 0.08\ntotal = price * (1 + tax_rate)\nprint(f\"{item} 含税价: {total:.2f} (税率 {tax_rate:.0%})\")",
        "walkthrough": [
          {
            "line": "f\"{item} 含税价: {total:.2f}\"",
            "note": "大括号里写 :.2f 会把 41.580000 固定格式化成两位小数 41.58。"
          },
          {
            "line": "{tax_rate:.0%}",
            "note": "0.08 乘 100 并保留 0 位小数，输出 8%。"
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
            "h": "索引从 0 开始，负索引从 -1 开始",
            "p": "s[0] 是第 1 个字符，s[-1] 是最后 1 个字符。越界（如长度 6 却写 s[6]）会报 IndexError。"
          },
          {
            "h": "切片 [start:end:step]",
            "p": "永远包含 start、不包含 end！省略 start 默认从 0 开始（s[:3]），省略 end 默认到结尾（s[3:]）。"
          },
          {
            "h": "步长与一键反转",
            "p": "s[::2] 每隔一个取一次；s[::-1] 步长为 -1，直接把整个字符串或列表倒序反转！"
          }
        ],
        "syntax": "s = \"PYTHON\"\ns[1:4]   # \"YTH\" (索引 1,2,3，不含 4)\ns[:3]    # \"PYT\" (省略 start，从 0 到 2)\ns[3:]    # \"HON\" (省略 end，从 3 到结尾)\ns[-1]    # \"N\"   (倒数第 1 个)\ns[::-1]  # \"NOHTYP\" (步长 -1 反转)",
        "example": "phone = \"9876543219\"\nformatted = f\"({phone[:3]}) {phone[3:6]}-{phone[6:]}\"\nprint(\"电话格式:\", formatted)\nprint(\"倒序:\", \"PYTHON\"[::-1])\nprint(\"隔位取:\", \"ABCDEF\"[::2])",
        "walkthrough": [
          {
            "line": "phone = \"9876543219\"",
            "note": "先定义待切片的字符串变量 phone（共 10 位，索引 0~9）。"
          },
          {
            "line": "phone[:3]",
            "note": "省略 start，取索引 0,1,2 → \"987\"。"
          },
          {
            "line": "phone[3:6]",
            "note": "取索引 3,4,5 → \"654\"（不含 6）。"
          },
          {
            "line": "phone[6:]",
            "note": "省略 end，从索引 6 一直取到结尾 → \"3219\"。"
          },
          {
            "line": "\"PYTHON\"[::-1]",
            "note": "步长 -1 反转字符串，这是 Exercise 6 与 Week 2 核心写法。"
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
            "h": "常用字符串清洗方法",
            "p": ".strip() 去掉首尾空格和换行符 \\n；.split(\",\") 按逗号拆成列表；.lower()/.upper() 统一大小写；.replace(旧, 新) 替换文字。"
          },
          {
            "h": "用 .join() 把列表拼回字符串",
            "p": "写法是 \"分隔符\".join(列表)，例如 \"-\".join([\"2026\", \"12\", \"04\"]) → \"2026-12-04\"。"
          },
          {
            "h": "常见转义字符",
            "p": "\\n 表示换行，\\t 表示制表符（对齐列），\\\\ 表示真正的反斜杠。"
          }
        ],
        "syntax": "line = \"  Shanghai,42,38\\n\"\nparts = line.strip().split(\",\")  # [\"Shanghai\", \"42\", \"38\"]\n\"-\".join([\"A\", \"B\", \"C\"])        # \"A-B-C\"",
        "example": "raw = \"  Reach the stars.\\n\"\nclean = raw.strip()\nwords = clean.split()\nprint(\"第一词:\", words[0], \"| 末词:\", words[-1])\nprint(\"拼成连字符:\", \"-\".join(words))",
        "walkthrough": [
          {
            "line": "raw.strip()",
            "note": "清掉前导空格和末尾换行符 \\n。"
          },
          {
            "line": "clean.split()",
            "note": "不传参数默认按空白拆分成单词列表。"
          },
          {
            "line": "words[0], words[-1]",
            "note": "轻松取出第一个词和最后一个词（Exercise 9 原题）。"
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
            "h": "列表常用增删与统计",
            "p": "lst.append(x) 末尾添加；lst.remove(x) 按值删除；len(lst) 长度；max/min/sum 求极值与总和。"
          },
          {
            "h": "sort() 与 sorted() 的核心区别（必考！）",
            "p": "lst.sort() 直接修改原列表且返回 None（绝不能写 y = lst.sort()！）；sorted(lst) 返回排好序的新列表，原列表保持不变。"
          },
          {
            "h": "嵌套列表（二维列表）",
            "p": "grid = [[\"Apple\", \"USA\"], [\"Sony\", \"Japan\"]] 用两层方括号 grid[行][列] 访问。"
          }
        ],
        "syntax": "nums = [6, 2, 8, 0]\nnew_nums = sorted(nums, reverse=True)  # [8, 6, 2, 0]，nums 不变\nnums.sort()                            # 原地改为 [0, 2, 6, 8]，无返回值",
        "example": "nums = [6, 2, 8, 0]\nprint(\"最大:\", max(nums), \"个数:\", len(nums), \"总和:\", sum(nums))\ndesc = sorted(nums, reverse=True)\nprint(\"sorted 降序:\", desc, \"| 原列表未变:\", nums)\nnums.sort()\nprint(\"sort() 后原列表:\", nums)",
        "walkthrough": [
          {
            "line": "sorted(nums, reverse=True)",
            "note": "返回新降序列表 [8, 6, 2, 0]，原列表 nums 不受影响。"
          },
          {
            "line": "nums.sort()",
            "note": "直接修改 nums 本身，不要把它赋值给别的变量。"
          }
        ],
        "practice": {
          "prompt": "定义 scores = [72, 95, 84, 60]，用 sorted() 生成降序新列表 top_down（保持原 scores 不变），计算平均分存入 avg，最后打印 top_down 和 avg。",
          "starter": "# Write your complete code below (define scores, sort into top_down, compute avg, and print)\n",
          "solution": "# Step 1: Define the scores list\nscores = [72, 95, 84, 60]\n\n# Step 2: Create a descending sorted copy without modifying scores\ntop_down = sorted(scores, reverse=True)\n\n# Step 3: Calculate the average score\ntotal = sum(scores)\ncount = len(scores)\navg = total / count\n\n# Step 4: Print the results\nprint(top_down, avg)",
          "testCode": "if \"scores\" in _ns:\n    assert _ns[\"scores\"] == [72, 95, 84, 60], \"原列表 scores 不能被原地修改，请使用 sorted() 而非 .sort()\"\n_ok_td = (\"top_down\" in _ns and _ns[\"top_down\"] == [95, 84, 72, 60]) or any(v == [95, 84, 72, 60] for v in _ns.values()) or \"[95, 84, 72, 60]\" in _out\n_ok_avg = (\"avg\" in _ns and abs(float(_ns[\"avg\"]) - 77.75) < 1e-6) or \"77.75\" in _out or any(isinstance(v, (int, float)) and abs(v - 77.75) < 1e-6 for v in _ns.values())\nassert _ok_td, f\"降序列表应为 [95, 84, 72, 60]，当前 top_down={_ns.get('top_down')!r}\"\nassert _ok_avg, f\"平均分应为 77.75，当前 avg={_ns.get('avg')!r}\"\nif \"top_down\" not in _ns or \"avg\" not in _ns:\n    _notes.append(\"排序和平均分计算正确！考试时若指定了变量名 top_down / avg，记得按题干命名。\")",
          "enPrompt": "Define scores = [72, 95, 84, 60]. Create a new list top_down sorted in descending order using sorted() (keep scores unchanged), compute the average into avg, and print top_down and avg.",
          "hint": "降序排序需传 reverse=True；平均分用总和除以长度。"
        }
      },
      {
        "id": "w2-4",
        "title": "元组 Tuple 不可变与解包",
        "concept": [
          {
            "h": "元组和列表的区别",
            "p": "列表用方括号 []，可以增删改；元组用圆括号 ()，一旦创建不能修改里面的元素（试图 t[0] = 9 会报 TypeError）。"
          },
          {
            "h": "元组解包（Unpacking）",
            "p": "可以把元组里的多个值一次拆给多个变量：a, b = (True, 4.5)。这在函数返回多个值（如期末 Q1）时非常常用！"
          }
        ],
        "syntax": "record = (\"AI News\", 4.5, True)\ntitle, avg, ready = record   # 一次解包三个变量",
        "example": "info = (\"CityU\", \"IS5312\", 2026)\nschool, code, year = info\nprint(f\"{school} - {code} ({year})\")\n# 单元素元组必须带逗号：\nsingle = (42,)\nprint(type(single))",
        "walkthrough": [
          {
            "line": "school, code, year = info",
            "note": "按顺序一一拆包赋值给三个变量。"
          },
          {
            "line": "single = (42,)",
            "note": "只有一个元素的元组必须加逗号，否则 (42) 只是普通整数。"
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
            "h": "6 个关系运算符",
            "p": "== 等于、!= 不等于、>、<、>=、<=，运算结果永远是布尔值 True 或 False。支持链式写法如 0 <= x <= 100。"
          },
          {
            "h": "3 个逻辑运算符（纯 Python）",
            "p": "and（且，全真才真）、or（或，一真即真）、not（取反）。注意：在 NumPy/Pandas 数组里要换成 & | ~！"
          },
          {
            "h": "字符串比较与 ASCII",
            "p": "字符串按字典序逐字符比 ASCII 码：大写 'A'-'Z' (65-90) 小于 小写 'a'-'z' (97-122)，所以 \"apple\" > \"Banana\" 为 True。"
          }
        ],
        "syntax": "score = 85\n60 <= score <= 100           # True\n(score % 5 == 0) and (score > 80)  # True\n\"A\" in \"ABC\"                 # True (成员判断)",
        "example": "ch = \"K\"\nis_upper_single = (len(ch) == 1) and (\"A\" <= ch <= \"Z\")\nprint(\"单个大写字母?\", is_upper_single)\nprint(\"apple > Banana:\", \"apple\" > \"Banana\")\nprint(\"ord('A') =\", ord(\"A\"), \"| ord('a') =\", ord(\"a\"))",
        "walkthrough": [
          {
            "line": "len(ch) == 1 and \"A\" <= ch <= \"Z\"",
            "note": "Exercise 10 原题的核心校验逻辑。"
          },
          {
            "line": "\"apple\" > \"Banana\"",
            "note": "比较首字母 'a'(97) > 'B'(66)，结果为 True。"
          }
        ],
        "practice": {
          "prompt": "定义变量 n = 24，编写布尔判断赋给变量 ok：当 n 同时能被 6 和 8 整除且 n > 0 时为 True，最后打印 ok。",
          "starter": "# Write your complete code below (define n, evaluate ok, and print)\n",
          "solution": "# Step 1: Define n\nn = 24\n\n# Step 2: Check each condition clearly\ndiv_by_6 = (n % 6 == 0)\ndiv_by_8 = (n % 8 == 0)\nis_positive = (n > 0)\n\n# Step 3: Combine conditions and print\nok = div_by_6 and div_by_8 and is_positive\nprint(ok)",
          "testCode": "assert \"%\" in __user_code__, \"请使用取余运算符 % 判断整除\"\nif \"ok\" in _ns:\n    assert _ns[\"ok\"] is True, f\"ok 应为布尔值 True，实际为 {_ns['ok']!r}\"\nelif \"True\" in _out or any(v is True for v in _ns.values()):\n    _notes.append(\"逻辑判断正确（结果为 True）！若考题指定变量名 ok，考试时记得赋值。\")\nelse:\n    assert False, f\"期望判断结果为 True，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define n = 24. Create a boolean variable ok that is True if and only if n is divisible by both 6 and 8, and n > 0. Print ok.",
          "hint": "用取余运算 % 判断整除，再用 and 连接各条件。"
        }
      },
      {
        "id": "w3-2",
        "title": "if / elif / else 与条件顺序",
        "concept": [
          {
            "h": "缩进与冒号规范",
            "p": "if / elif / else 行尾必须有英文冒号 :，下一行统一缩进 4 个空格。"
          },
          {
            "h": "为什么顺序极其重要？",
            "p": "Python 从上往下检查，一旦命中第一个 True 的分支，后面的 elif 和 else 全部跳过！所以【最严格 / 多条件交集】必须写在最前面。"
          }
        ],
        "syntax": "if n % 6 == 0 and n % 8 == 0:\n    gift = \"Pikacu\"      # 交集必须放第一！\nelif n % 6 == 0:\n    gift = \"Charmandir\"\nelif n % 8 == 0:\n    gift = \"Bulbasar\"\nelse:\n    gift = \"None\"",
        "example": "for n in [48, 12, 16, 7]:\n    if n % 6 == 0 and n % 8 == 0:\n        gift = \"Pikacu\"\n    elif n % 6 == 0:\n        gift = \"Charmandir\"\n    elif n % 8 == 0:\n        gift = \"Bulbasar\"\n    else:\n        gift = \"None\"\n    print(n, \"->\", gift)",
        "walkthrough": [
          {
            "line": "if n % 6 == 0 and n % 8 == 0:",
            "note": "48 在这里直接命中 Pikacu；若把 %6==0 放第一行，48 会被误判成 Charmandir！"
          },
          {
            "line": "else: gift = \"None\"",
            "note": "其余不满足任何条件的统一兜底。"
          }
        ],
        "practice": {
          "prompt": "定义分数 score = 83，使用 if / elif / else 给 grade 赋值：>=90 为 \"A\"，>=80 为 \"B\"，>=70 为 \"C\"，其余为 \"F\"，最后打印 grade。",
          "starter": "# Write your complete code below (define score, determine grade with if/elif/else, and print)\n",
          "solution": "# Step 1: Define score\nscore = 83\n\n# Step 2: Determine grade with if / elif / else\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\n\n# Step 3: Print grade\nprint(grade)",
          "testCode": "assert \"elif\" in __user_code__, \"请使用 if / elif / else 多分支结构\"\nif \"grade\" in _ns:\n    assert _ns[\"grade\"] == \"B\", f\"score=83 时 grade 应为 'B'，实际为 {_ns['grade']!r}\"\nelif _out.strip() == \"B\" or any(v == \"B\" for v in _ns.values()):\n    _notes.append(\"分支判断正确（结果为 B）！若考题指定变量名 grade，考试时记得赋值。\")\nelse:\n    assert False, f\"score=83 时结果应为 'B'，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define score = 83. Use if / elif / else to assign grade: >= 90 -> \"A\", >= 80 -> \"B\", >= 70 -> \"C\", otherwise -> \"F\". Print grade.",
          "hint": "注意从高分往低分判断，避免低分条件提前截胡。"
        }
      },
      {
        "id": "w3-3",
        "title": "while 循环与防死循环",
        "concept": [
          {
            "h": "什么时候用 while？",
            "p": "不知道要循环多少次、只知道“满足某条件就继续”（比如菜单循环、逆序遍历指针）时用 while。"
          },
          {
            "h": "防死循环两要素",
            "p": "① 循环体内必须改变条件变量（如 i -= 1），让条件最终变 False；② 菜单类 while True 必须配有 break 出口。"
          }
        ],
        "syntax": "text = \"hello\"\nrev, i = \"\", len(text) - 1\nwhile i >= 0:\n    rev += text[i]\n    i -= 1   # 绝不能忘！否则死循环",
        "example": "text = \"IS5312\"\nrev = \"\"\ni = len(text) - 1\nwhile i >= 0:\n    rev += text[i]\n    i -= 1\nprint(\"原串:\", text, \"| while反转:\", rev)",
        "walkthrough": [
          {
            "line": "i = len(text) - 1",
            "note": "从最后一个字符的索引开始。"
          },
          {
            "line": "while i >= 0:",
            "note": "只要还没走到第 0 个之前就继续。"
          },
          {
            "line": "i -= 1",
            "note": "每轮往左移一位，最终 i=-1 正常退出（Exercise 12 原题）。"
          }
        ],
        "practice": {
          "prompt": "使用 while 循环将整数 1 到 10（含 10）累加到变量 total（应得 55），最后打印 total。",
          "starter": "# Write your complete code below (initialize variables, run while loop, and print total)\n",
          "solution": "# Step 1: Initialize accumulator and counter\ntotal = 0\ni = 1\n\n# Step 2: Accumulate 1 to 10 using a while loop\nwhile i <= 10:\n    total = total + i\n    i = i + 1\n\n# Step 3: Print total\nprint(total)",
          "testCode": "assert \"while\" in __user_code__, \"请使用 while 循环实现\"\nif \"total\" in _ns:\n    assert _ns[\"total\"] == 55, f\"total 应为 55，实际为 {_ns['total']!r}\"\nelif \"55\" in _out.split() or any(v == 55 for v in _ns.values()):\n    _notes.append(\"while 累加结果正确（55）！若考题指定变量名 total，考试时记得按要求命名。\")\nelse:\n    assert False, f\"1 到 10 累加结果应为 55，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Use a while loop to sum all integers from 1 to 10 (inclusive) into a variable named total (expected: 55), and print total.",
          "hint": "先初始化 total = 0 和计数变量 i = 1，循环体内别忘了更新 i = i + 1。"
        }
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
            "h": "for 遍历万物",
            "p": "for x in 序列: 可以直接遍历 range()、字符串、列表、元组、文件行。"
          },
          {
            "h": "range(start, stop, step)",
            "p": "和切片一样【含头不含尾】！range(5) 是 0,1,2,3,4；range(1, 6) 是 1,2,3,4,5；range(0, 10, 2) 是 0,2,4,6,8。"
          },
          {
            "h": "random.randint vs np.random.randint",
            "p": "标准库 random.randint(1, 10) 包含 10；而 NumPy 的 np.random.randint(1, 10) 不包含 10（要含 10 必须写 11）！"
          }
        ],
        "syntax": "total = 0\nfor i in range(1, 11):   # 1..10\n    if i % 2 == 0:\n        total += i",
        "example": "nums = [12, 7, 20, 5, 8]\neven_sum = 0\nfor x in nums:\n    if x % 2 == 0:\n        even_sum += x\nprint(\"偶数和:\", even_sum)\nprint(\"range(1,10,2):\", list(range(1, 10, 2)))",
        "walkthrough": [
          {
            "line": "even_sum = 0",
            "note": "累加器必须在循环外面初始化为 0。"
          },
          {
            "line": "if x % 2 == 0: even_sum += x",
            "note": "筛选偶数累加（12 + 20 + 8 = 40）。"
          }
        ],
        "practice": {
          "prompt": "使用 for 循环遍历 1 到 20（含 20），计算其中所有能被 3 整除的整数之和存入 ans，并打印 ans。",
          "starter": "# Write your complete code below (initialize ans, loop 1..20, and print ans)\n",
          "solution": "# Step 1: Initialize accumulator\nans = 0\n\n# Step 2: Loop from 1 to 20 inclusive\nfor i in range(1, 21):\n    if i % 3 == 0:\n        ans = ans + i\n\n# Step 3: Print ans\nprint(ans)",
          "testCode": "assert \"for\" in __user_code__, \"请使用 for 循环实现\"\nif \"ans\" in _ns:\n    assert _ns[\"ans\"] == 63, f\"3+6+9+12+15+18 应为 63，实际为 {_ns['ans']!r}\"\nelif \"63\" in _out.split() or any(v == 63 for v in _ns.values()):\n    _notes.append(\"累加结果正确（63）！若考题指定变量名 ans，考试时记得按要求命名。\")\nelse:\n    assert False, f\"1~20 中 3 的倍数之和应为 63，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Use a for loop over integers from 1 to 20 (inclusive) to compute the sum of all numbers divisible by 3. Store the sum in ans and print ans.",
          "hint": "range(1, 21) 包含 1 到 20；在循环中用 if i % 3 == 0 判断。"
        }
      },
      {
        "id": "w4-2",
        "title": "break、continue、pass 与嵌套循环",
        "concept": [
          {
            "h": "三个控制语句对比",
            "p": "break：立刻终止并跳出整个循环；continue：跳过本轮剩下代码，直接开始下一轮；pass：空占位符，啥都不做防止语法报错。"
          },
          {
            "h": "嵌套循环",
            "p": "外层每走 1 次，内层完整走完一轮（例如打印乘法表、遍历二维表格行和列）。"
          }
        ],
        "syntax": "for x in [1, -2, 3, 0, 5]:\n    if x < 0:\n        continue  # 跳过负数\n    if x == 0:\n        break     # 遇到 0 立刻停\n    print(x)",
        "example": "kept = []\nfor x in [4, -1, 7, -3, 0, 9]:\n    if x < 0:\n        continue\n    if x == 0:\n        break\n    kept.append(x)\nprint(\"保留结果:\", kept)",
        "walkthrough": [
          {
            "line": "if x < 0: continue",
            "note": "跳过 -1 和 -3，不执行 append。"
          },
          {
            "line": "if x == 0: break",
            "note": "碰到 0 立刻退出循环，后面的 9 不再处理。"
          }
        ],
        "practice": {
          "prompt": "定义 nums = [5, -2, 8, -1, 10, 99, 3]，遍历列表：用 continue 跳过负数，遇到 99 时用 break 立即停止，将保留的正数依次加入列表 result 并打印。",
          "starter": "# Write your complete code below (define nums & result, loop with continue/break, and print)\n",
          "solution": "# Step 1: Define input list and output list\nnums = [5, -2, 8, -1, 10, 99, 3]\nresult = []\n\n# Step 2: Filter with continue and stop with break\nfor x in nums:\n    if x < 0:\n        continue\n    if x == 99:\n        break\n    result.append(x)\n\n# Step 3: Print result\nprint(result)",
          "testCode": "if \"result\" in _ns:\n    assert _ns[\"result\"] == [5, 8, 10], f\"result 应为 [5, 8, 10]，实际为 {_ns['result']!r}\"\nelif any(v == [5, 8, 10] for v in _ns.values()) or \"[5, 8, 10]\" in _out:\n    _notes.append(\"过滤结果正确（[5, 8, 10]）！若考题指定变量名 result，考试时记得按要求命名。\")\nelse:\n    assert False, f\"期望得到 [5, 8, 10]，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define nums = [5, -2, 8, -1, 10, 99, 3]. Iterate through nums: skip negative numbers using continue, stop immediately when encountering 99 using break, append the remaining positive numbers to result, and print result.",
          "hint": "先建空列表 result = []，在 for 循环里依次判断 x < 0 和 x == 99。"
        }
      },
      {
        "id": "w4-3",
        "title": "with open() 读写文本文件",
        "concept": [
          {
            "h": "为什么推荐 with open()？",
            "p": "用 with open(文件名, 模式) as f: 离开缩进块会自动关闭文件，不怕忘记 f.close()。"
          },
          {
            "h": "3 种打开模式",
            "p": "\"r\" 只读（默认）；\"w\" 覆盖写（新建或清空原文件！）；\"a\" 追加写（保留原内容在末尾接着写）。"
          },
          {
            "h": "逐行读取标准套路",
            "p": "for line in f: 每次读一行，末尾自带换行符 \\n，先 line.strip() 再 .split()。"
          }
        ],
        "syntax": "with open(\"names.txt\", \"r\") as f:\n    for line in f:\n        print(line.strip())",
        "example": "# 这里读取内置的课程真实文件 names.txt！\nwith open(\"names.txt\", \"r\") as f:\n    text = f.read().strip()\nnames = [x.strip() for x in text.split(\";\") if x.strip()]\nprint(\"总名字数:\", len(names), \"| 前5个:\", names[:5])",
        "walkthrough": [
          {
            "line": "open(\"names.txt\", \"r\")",
            "note": "打开内置的 Week 9/Ex 31 真实课程文件 names.txt。"
          },
          {
            "line": "text.split(\";\")",
            "note": "names.txt 用分号分隔名字，拆成列表后统计数量。"
          }
        ],
        "practice": {
          "prompt": "先用 with open(\"demo_out.txt\", \"w\") 写入两行文字（\"Alice\" 和 \"Bob\"），再用 \"r\" 模式逐行读回，去掉换行符后存入列表 lines 并打印。",
          "starter": "# Write your complete code below (write demo_out.txt, read it back into lines, and print)\n",
          "solution": "# Step 1: Write two lines to demo_out.txt\nwith open(\"demo_out.txt\", \"w\") as f:\n    f.write(\"Alice\\n\")\n    f.write(\"Bob\\n\")\n\n# Step 2: Read lines back and strip newline characters\nlines = []\nwith open(\"demo_out.txt\", \"r\") as f:\n    for line in f:\n        clean_line = line.strip()\n        lines.append(clean_line)\n\n# Step 3: Print the list\nprint(lines)",
          "testCode": "if \"lines\" in _ns:\n    assert _ns[\"lines\"] == [\"Alice\", \"Bob\"], f\"lines 应为 ['Alice', 'Bob']，实际为 {_ns['lines']!r}（记得用 .strip() 去换行）\"\nelif any(v == [\"Alice\", \"Bob\"] for v in _ns.values()) or \"['Alice', 'Bob']\" in _out:\n    _notes.append(\"文件读写结果正确（['Alice', 'Bob']）！若考题指定变量名 lines，考试时记得按要求命名。\")\nelse:\n    assert False, f\"期望读取结果 ['Alice', 'Bob']，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Write two lines (\"Alice\" and \"Bob\") to \"demo_out.txt\" using with open(..., \"w\"). Then read the file back using \"r\" mode, strip newlines from each line, store them in a list named lines, and print lines.",
          "hint": "写入时每行末尾加 \\n；读取后对每行调用 .strip() 再 append 到 lines。"
        }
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
            "h": "return vs print（最重要区别）",
            "p": "print() 只是把结果印在屏幕上，函数交回的值是 None；想让调用者拿去继续运算（如 x = f(5)），必须写 return！"
          },
          {
            "h": "一次返回多个值",
            "p": "return a + b, a - b 会自动打包成元组，调用处用 s, d = calc(10, 4) 直接接住。"
          },
          {
            "h": "传值（不可变）vs 传址（可变）",
            "p": "传 int/str 进函数改参数不影响外面；但传 list/dict 进函数调用 .append() 会直接修改外部原对象！"
          }
        ],
        "syntax": "def calc(a, b):\n    return a + b, a - b, a * b\n\ns, d, p = calc(10, 4)",
        "example": "def calc(a, b):\n    return a + b, a - b, a * b\n\ns, d, p = calc(10, 4)\nprint(\"和/差/积:\", s, d, p)\n\ndef add_item(lst):\n    lst.append(\"new\")\n\nbox = [\"old\"]\nadd_item(box)\nprint(\"外部列表被修改:\", box)",
        "walkthrough": [
          {
            "line": "return a + b, a - b, a * b",
            "note": "Exercise 15 原题：用逗号一次返回三个值。"
          },
          {
            "line": "add_item(box)",
            "note": "列表是可变对象，函数内 append 直接改变了外部 box。"
          }
        ],
        "practice": {
          "prompt": "定义函数 stats(nums)，接收数字列表并返回元组 (最大值, 最小值, 平均值)，然后调用 stats([4, 8, 6]) 并打印结果。",
          "starter": "# Write your complete code below (define stats(nums) and test with [4, 8, 6])\n",
          "solution": "# Step 1: Define the function stats(nums)\ndef stats(nums):\n    max_val = max(nums)\n    min_val = min(nums)\n    avg_val = sum(nums) / len(nums)\n    return max_val, min_val, avg_val\n\n# Step 2: Test the function and print output\nres = stats([4, 8, 6])\nprint(res)",
          "testCode": "fn = _ns.get(\"stats\")\nassert callable(fn), \"未找到函数 stats(nums)，请检查 def stats(nums): 拼写\"\nr1 = fn([4, 8, 6])\nassert r1 == (8, 4, 6.0), f\"stats([4, 8, 6]) 应返回 (8, 4, 6.0)，实际返回了 {r1!r}\"\nr2 = fn([10, 20])\nassert r2 == (20, 10, 15.0), f\"stats([10, 20]) 应返回 (20, 10, 15.0)，实际返回了 {r2!r}\"",
          "enPrompt": "Define a function stats(nums) that takes a list of numbers and returns a tuple (maximum, minimum, average). Call stats([4, 8, 6]) and print the returned tuple.",
          "hint": "函数内可先分别求出 max_val、min_val、avg_val，再用 return max_val, min_val, avg_val 返回。"
        }
      },
      {
        "id": "w5-2",
        "title": "字典计数神器 .get() 与遍历",
        "demo": "dict",
        "concept": [
          {
            "h": "字典 {key: value}",
            "p": "按名字（key）秒查对应的值（value）。查不存在的 key 用 d[k] 会报 KeyError，改用 d.get(k, 默认值) 绝对安全！"
          },
          {
            "h": "词频/字母频次万能模板",
            "p": "counts[w] = counts.get(w, 0) + 1：如果 w 没出现过就当 0，加 1 存回去，一行搞定统计！"
          },
          {
            "h": "遍历键值对",
            "p": "for k, v in d.items(): 同时拿到键和值。"
          }
        ],
        "syntax": "counts = {}\nfor w in [\"cat\", \"dog\", \"cat\"]:\n    counts[w] = counts.get(w, 0) + 1\n# {\"cat\": 2, \"dog\": 1}",
        "example": "sentence = \"banana\"\nfreq = {}\nfor ch in sentence:\n    freq[ch] = freq.get(ch, 0) + 1\nfor k, v in freq.items():\n    print(f\"{k}: {v}次\")",
        "walkthrough": [
          {
            "line": "freq[ch] = freq.get(ch, 0) + 1",
            "note": "首次遇到 'b' 时 get 返回 0 → 变 1；再次遇到 'a' 时 get 返回 1 → 变 2。"
          },
          {
            "line": "for k, v in freq.items():",
            "note": "遍历每个字母和它的出现次数。"
          }
        ],
        "practice": {
          "prompt": "定义列表 words = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"]，统计每个单词的出现次数存入字典 counts 并打印。",
          "starter": "# Write your complete code below (define words, count into dictionary counts, and print)\n",
          "solution": "# Step 1: Define the word list and empty dictionary\nwords = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"]\ncounts = {}\n\n# Step 2: Count each word's frequency\nfor w in words:\n    old_cnt = counts.get(w, 0)\n    counts[w] = old_cnt + 1\n\n# Step 3: Print the frequency dictionary\nprint(counts)",
          "testCode": "_exp = {\"py\": 3, \"ai\": 2, \"data\": 1}\nif \"counts\" in _ns:\n    assert _ns[\"counts\"] == _exp, f\"counts 应为 {_exp}，实际为 {_ns['counts']!r}\"\nelif any(v == _exp for v in _ns.values()):\n    _notes.append(\"字典计数结果完全正确！若考题指定变量名 counts，考试时记得按要求命名。\")\nelse:\n    assert False, f\"期望统计结果 {_exp}，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define words = [\"py\", \"ai\", \"py\", \"data\", \"ai\", \"py\"]. Count the frequency of each word into a dictionary named counts and print counts.",
          "hint": "初始化空字典 counts = {}，遍历时用 counts.get(w, 0) + 1 累加计数。"
        }
      },
      {
        "id": "w5-3",
        "title": "集合 Set 去重与集合运算",
        "concept": [
          {
            "h": "集合的特点",
            "p": "用花括号 {1, 2, 3} 或 set(列表) 创建，自动去除重复元素（注意：建空集合必须写 set()，因为 {} 是空字典！）。"
          },
          {
            "h": "三大集合运算",
            "p": "并集 A | B（合在一起去重）、交集 A & B（共同拥有的）、差集 A - B（A 有而 B 没有的）。"
          }
        ],
        "syntax": "A = {1, 2, 3}\nB = {2, 3, 4}\nA | B   # {1, 2, 3, 4} 并集\nA & B   # {2, 3}       交集\nA - B   # {1}          差集",
        "example": "cities = [\"HK\", \"SZ\", \"HK\", \"SH\", \"SZ\"]\nunique_cities = set(cities)\nprint(\"去重后:\", unique_cities, \"| 个数:\", len(unique_cities))\nA, B = {1, 2, 3}, {2, 3, 4}\nprint(\"交集:\", A & B, \"| 差集:\", A - B)",
        "walkthrough": [
          {
            "line": "set(cities)",
            "note": "瞬间去除重复城市。"
          },
          {
            "line": "A & B, A - B",
            "note": "交集与差集常用于 Exercise 16/19/22。"
          }
        ],
        "practice": {
          "prompt": "定义 l1 = [10, 20, 30, 40] 和 l2 = [30, 40, 50]，转为集合后求两者的交集存入 common、仅属于 l1 的差集存入 only_l1，最后打印。",
          "starter": "# Write your complete code below (define l1 & l2, compute common & only_l1, and print)\n",
          "solution": "# Step 1: Define the two lists\nl1 = [10, 20, 30, 40]\nl2 = [30, 40, 50]\n\n# Step 2: Convert lists to sets\ns1 = set(l1)\ns2 = set(l2)\n\n# Step 3: Compute intersection and difference\ncommon = s1 & s2\nonly_l1 = s1 - s2\n\n# Step 4: Print the results\nprint(common, only_l1)",
          "testCode": "_ok_c = (\"common\" in _ns and _ns[\"common\"] == {30, 40}) or any(v == {30, 40} for v in _ns.values())\n_ok_o = (\"only_l1\" in _ns and _ns[\"only_l1\"] == {10, 20}) or any(v == {10, 20} for v in _ns.values())\nassert _ok_c, f\"交集应为 {{30, 40}}，当前 common={_ns.get('common')!r}\"\nassert _ok_o, f\"仅属于 l1 的差集应为 {{10, 20}}，当前 only_l1={_ns.get('only_l1')!r}\"\nif \"common\" not in _ns or \"only_l1\" not in _ns:\n    _notes.append(\"集合交集与差集结果正确！考试时建议按题干命名为 common 和 only_l1。\")",
          "enPrompt": "Define l1 = [10, 20, 30, 40] and l2 = [30, 40, 50]. Using sets, find their intersection (assign to common) and elements only in l1 (assign to only_l1). Print common and only_l1.",
          "hint": "先用 set() 转成两个集合，交集用 &，差集用 -。"
        }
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
            "h": "Lambda 一行短函数",
            "p": "格式：lambda 参数: 表达式（自动返回结果，不能写 return）。适合只需写一行的小逻辑。"
          },
          {
            "h": "三种推导式（极高频！）",
            "p": "列表推导 [表达式 for x in 序列 if 条件]；集合推导 {x for ...}；字典推导 {k: v for ...}。把 4 行 for+if+append 浓缩成清晰的一行！"
          }
        ],
        "syntax": "square = lambda x: x ** 2\n[w.upper() for w in words if len(w) > 2]   # 列表推导\n{x for x in range(101) if x % 2 == 0}     # 集合推导\n{x: x**2 for x in [1, 2, 3]}              # 字典推导",
        "example": "words = [\"hi\", \"python\", \"ai\", \"data\"]\nlong_upper = [w.upper() for w in words if len(w) > 2]\nsq_map = {n: n ** 2 for n in range(1, 5)}\nprint(\"筛选转大写:\", long_upper)\nprint(\"平方字典:\", sq_map)",
        "walkthrough": [
          {
            "line": "[w.upper() for w in words if len(w) > 2]",
            "note": "Exercise 21 原题：先筛长度>2，再转大写。"
          },
          {
            "line": "{n: n ** 2 for n in range(1, 5)}",
            "note": "生成 {1: 1, 2: 4, 3: 9, 4: 16}。"
          }
        ],
        "practice": {
          "prompt": "定义 nums = [1, 2, 3, 4, 5, 6]，使用列表推导式筛出所有偶数并各自乘以 10 存入 result（应得 [20, 40, 60]），最后打印 result。",
          "starter": "# Write your complete code below (define nums, build result via list comprehension, and print)\n",
          "solution": "# Step 1: Define the input list\nnums = [1, 2, 3, 4, 5, 6]\n\n# Step 2: Filter even numbers and multiply by 10 using list comprehension\nresult = [x * 10 for x in nums if x % 2 == 0]\n\n# Step 3: Print result\nprint(result)",
          "testCode": "assert \"[\" in __user_code__ and \"for\" in __user_code__, \"请使用列表推导式实现\"\nif \"result\" in _ns:\n    assert _ns[\"result\"] == [20, 40, 60], f\"result 应为 [20, 40, 60]，实际为 {_ns['result']!r}\"\nelif any(v == [20, 40, 60] for v in _ns.values()) or \"[20, 40, 60]\" in _out:\n    _notes.append(\"列表推导式结果正确（[20, 40, 60]）！若考题指定变量名 result，考试时记得赋值。\")\nelse:\n    assert False, f\"期望结果 [20, 40, 60]，当前输出为: {_out.strip()!r}\"",
          "enPrompt": "Define nums = [1, 2, 3, 4, 5, 6]. Use a list comprehension to select all even numbers and multiply each by 10. Store the list in result (expected: [20, 40, 60]) and print result.",
          "hint": "列表推导式基本格式：[表达式 for 变量 in 列表 if 条件]。"
        }
      },
      {
        "id": "w6-2",
        "title": "递归函数（Base Case）与 yield 生成器",
        "concept": [
          {
            "h": "递归的两大要素",
            "p": "函数调用自己叫递归。必须写两块：① 终止条件 Base Case（不写会无限调用报 RecursionError）；② 缩小问题规模的递归调用。"
          },
          {
            "h": "yield 生成器",
            "p": "把函数里的 return 换成 yield，调用它不会一次算完所有结果，而是每次 next() 或 for 循环按需吐出一个值，省内存。"
          }
        ],
        "syntax": "def rec_sum(n):\n    if n <= 0:            # Base Case 出口\n        return 0\n    return n + rec_sum(n - 1)",
        "example": "def rec_sum(n):\n    if n <= 0:\n        return 0\n    return n + rec_sum(n - 1)\n\ndef is_palindrome(s):\n    if len(s) <= 1:\n        return True\n    return s[0] == s[-1] and is_palindrome(s[1:-1])\n\nprint(\"1..5 递归和:\", rec_sum(5))\nprint(\"level 回文?\", is_palindrome(\"level\"))",
        "walkthrough": [
          {
            "line": "if n <= 0: return 0",
            "note": "递归出口，保证最终停下来。"
          },
          {
            "line": "is_palindrome(s[1:-1])",
            "note": "Week 6 课堂练习：首尾相等且去掉首尾后仍是回文。"
          }
        ],
        "practice": {
          "prompt": "编写递归函数 power(base, exp) 计算 base 的 exp 次方（exp 为非负整数，不要用 **；Base Case：exp == 0 时返回 1），测试并打印 power(2, 5)。",
          "starter": "# Write your complete code below (define recursive power(base, exp) and print power(2, 5))\n",
          "solution": "# Step 1: Define recursive function power(base, exp)\ndef power(base, exp):\n    if exp == 0:\n        return 1\n    sub_result = power(base, exp - 1)\n    return base * sub_result\n\n# Step 2: Test with power(2, 5) and print\nans = power(2, 5)\nprint(ans)",
          "testCode": "fn = _ns.get(\"power\")\nassert callable(fn), \"未找到函数 power(base, exp)，请检查函数名拼写\"\nassert \"**\" not in __user_code__, \"请用递归实现，不要直接使用 ** 运算符\"\nassert fn(2, 5) == 32, f\"power(2, 5) 应返回 32，实际返回 {fn(2, 5)!r}\"\nassert fn(3, 0) == 1, f\"power(3, 0) 应返回 1（Base Case），实际返回 {fn(3, 0)!r}\"\nassert fn(5, 3) == 125, f\"power(5, 3) 应返回 125，实际返回 {fn(5, 3)!r}\"",
          "enPrompt": "Write a recursive function power(base, exp) to compute base raised to exp (non-negative integer; do not use **). Base case: when exp == 0, return 1. Call power(2, 5) and print the result.",
          "hint": "先写停止条件 if exp == 0: return 1，再返回 base * power(base, exp - 1)。"
        }
      }
    ]
  }
];
