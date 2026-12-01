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
            "h": "变量与 4 种基本类型",
            "p": "变量用 = 赋值（如 score = 95），命名区分大小写、不能数字开头，避开 str/list/sum 等内置名。4 种基础类型：int（95）、float（3.14）、str（带引号 \"Ada\"）、bool（True/False），用 type(x) 查看。"
          },
          {
            "h": "print() 的 sep 与 end",
            "p": "print(a, b) 默认用空格连接并在末尾换行。sep 修改中间分隔符（如 sep=\": \"），end 修改结尾字符（如 end=\" \" 可让下一条 print 接在同一行）。"
          }
        ],
        "syntax": "name = \"Ada\"          # str 字符串\nage = 20              # int 整数\ngpa = 3.85            # float 浮点数\nis_pass = True        # bool 布尔值\nprint(name, age, sep=\": \", end=\" | \")\nprint(type(age))",
        "example": "name = \"Ada\"\nscore = 92\nprint(\"姓名:\", name)\nprint(name, score, sep=\" -> \", end=\" | \")\nprint(\"通过:\", True)\nprint(type(name), type(score), type(score / 2))",
        "walkthrough": [
          {
            "line": "name = \"Ada\"; score = 92",
            "note": "带引号的是字符串 str，纯整数是 int。"
          },
          {
            "line": "print(name, score, sep=\" -> \", end=\" | \")",
            "note": "sep 将中间空格换为 \" -> \"，end=\" | \" 取消换行让下一条 print 接在同行。"
          },
          {
            "line": "type(score / 2)",
            "note": "普通除法 / 永远返回浮点数 float（46.0）。"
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
            "h": "7 个算术运算符与优先级",
            "p": "+ - * /（结果恒为 float）、//（整除商）、%（余数）、**（乘方）。优先级：() > ** > * / // % > + -，不确定就加括号。"
          },
          {
            "h": "// 与 % 的高频用途",
            "p": "判断整除用 x % k == 0；时间与单位换算用 // 取完整份数、% 取剩余部分（如 16 天 = 16 // 7 周零 16 % 7 天）。"
          }
        ],
        "syntax": "10 / 2    # 5.0 (普通除法恒为 float)\n10 // 3   # 3   (整除商)\n10 % 3    # 1   (余数)\n2 ** 3    # 8   (乘方)",
        "example": "total_days = 16\nweeks = total_days // 7\nremain = total_days % 7\nprint(total_days, \"天 =\", weeks, \"周零\", remain, \"天\")\nprint(\"优先级测试:\", 2 + 3 * 2 ** 2, \"| 加括号:\", (2 + 3) * 2 ** 2)",
        "walkthrough": [
          {
            "line": "weeks = total_days // 7",
            "note": "16 除以 7 的整数商是 2。"
          },
          {
            "line": "remain = total_days % 7",
            "note": "16 除以 7 余 2，即剩余 2 天。"
          },
          {
            "line": "2 + 3 * 2 ** 2",
            "note": "先算 2**2=4，再算 3*4=12，最后 2+12=14；加括号 (2+3)*4 得 20。"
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
            "h": "input() 恒为 str 与显式转换",
            "p": "input() 读入的一律是字符串 str，直接相加会拼串（\"12\" + \"8\" → \"128\"）。运算前必须用 int() 或 float() 转换；小数串取整需先 float 再 int，即 int(float(\"7.9\"))。"
          },
          {
            "h": "int() vs round() vs abs()",
            "p": "int(7.9) 直接截断小数得 7；round(3.146, 2) 保留 2 位小数得 3.15；abs(-5.2) 求绝对值得 5.2；数字拼进字符串用 str(x)。"
          }
        ],
        "syntax": "price = float(\"19.9\")       # 转浮点数\nqty = int(\"3\")              # 转整数\nwhole = int(float(\"7.9\"))   # 7 (小数串不能直接 int)\nround(3.146, 2)             # 3.15\nabs(-8)                     # 8",
        "example": "raw_a = \"12\"\nraw_b = \"8\"\nprint(\"不转换直接加:\", raw_a + raw_b)\nprint(\"转 int 后相加:\", int(raw_a) + int(raw_b))\nprint(\"int(7.9) =\", int(7.9), \"| round(7.9) =\", round(7.9))\nprint(\"abs(-4.5) =\", abs(-4.5))",
        "walkthrough": [
          {
            "line": "raw_a + raw_b",
            "note": "两个字符串相加执行拼接，输出 \"128\"。"
          },
          {
            "line": "int(raw_a) + int(raw_b)",
            "note": "先转为 int 再相加，才得到数学和 20。"
          },
          {
            "line": "int(7.9) vs round(7.9)",
            "note": "int() 截断小数得 7，round() 舍入得 8。"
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
            "h": "f-string 插值",
            "p": "引号前加 f（如 f\"Avg: {val}\"），即可在 {} 中直接插入变量或表达式，免去手动 str() 和加号拼接。"
          },
          {
            "h": "考试高频格式符",
            "p": "{val:.2f} 固定保留 2 位小数；{rate:.2%} 自动乘 100 并加百分号；{amt:,.2f} 加千分位逗号；{sid:04d} 整数补零到 4 位。"
          }
        ],
        "syntax": "avg = 4.268\nprint(f\"Avg: {avg:.2f}\")      # Avg: 4.27\nroi = 0.256\nprint(f\"ROI: {roi:.1%}\")      # ROI: 25.6%\nprint(f\"ID-{42:04d}\")         # ID-0042",
        "example": "item = \"Coffee\"\nprice = 38.5\ntax_rate = 0.08\ntotal = price * (1 + tax_rate)\nprint(f\"{item} 含税价: {total:.2f} (税率 {tax_rate:.0%})\")\nprint(f\"单号 #{7:04d} | 营收: ${1250000.5:,.2f}\")",
        "walkthrough": [
          {
            "line": "{total:.2f}",
            "note": "固定保留两位小数，输出 41.58。"
          },
          {
            "line": "{tax_rate:.0%}",
            "note": "0.08 自动乘 100 并保留 0 位小数，输出 8%。"
          },
          {
            "line": "{7:04d} / {1250000.5:,.2f}",
            "note": "分别格式化为补零 4 位 0007 与千分位金额 1,250,000.50。"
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
            "h": "字符串的构成与遍历",
            "p": "字符串 str 由一个个字符按顺序排成一串（不可直接改单个字符，改写会报 TypeError）；日后用 for 遍历字符串时，每次会按顺序吐出 1 个字符。"
          },
          {
            "h": "索引与切片 [start:end:step]",
            "p": "正向索引从 0 开始，负索引从末尾 -1 开始。切片永远含头不含尾：s[:3] 取前 3 个，s[-3:] 取后 3 个，s[1:-1] 去首尾，s[::-1] 一键反转（列表也通用）。"
          }
        ],
        "syntax": "s = \"PYTHON\"\ns[0], s[-1]  # 'P', 'N'\ns[1:4]       # \"YTH\"    (含 1,2,3，不含 4)\ns[:3], s[3:] # \"PYT\", \"HON\"\ns[::2]       # \"PTO\"    (步长为 2)\ns[::-1]      # \"NOHTYP\" (步长 -1 反转)",
        "example": "phone = \"9876543219\"\nformatted = f\"({phone[:3]}) {phone[3:6]}-{phone[6:]}\"\nprint(\"电话格式:\", formatted)\nprint(\"倒序:\", \"PYTHON\"[::-1], \"| 隔位取:\", \"ABCDEF\"[::2])",
        "walkthrough": [
          {
            "line": "phone[:3], phone[3:6], phone[6:]",
            "note": "依次切出索引 0~2(\"987\")、3~5(\"654\")、6~末尾(\"3219\")。"
          },
          {
            "line": "\"PYTHON\"[::-1]",
            "note": "步长 -1 直接反转整串，得 \"NOHTYP\"。"
          },
          {
            "line": "\"ABCDEF\"[::2]",
            "note": "步长 2 每隔一个取一次，得 \"ACE\"。"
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
            "h": "清洗、拆分与拼接（记得重新赋值）",
            "p": "字符串方法都返回新字符串、不改原串（必须赋值接住）。常用：.strip() 去首尾空白与 \\n；.split(\",\") 按逗号拆成列表（无参 .split() 按任意空白拆）；\"-\".join(列表) 把字符串列表拼回字符串。"
          },
          {
            "h": "大小写、替换与转义符",
            "p": ".lower()/.upper() 统一大小写，.replace(旧, 新) 替换子串，.count(sub) 计数。常见转义符：\\n 换行、\\t 制表符、\\\\ 反斜杠。"
          }
        ],
        "syntax": "line = \"  Shanghai,42,38\\n\"\nparts = line.strip().split(\",\")  # [\"Shanghai\", \"42\", \"38\"]\n\"-\".join([\"A\", \"B\", \"C\"])         # \"A-B-C\"\n\"Py is py\".lower().replace(\"py\", \"ai\")",
        "example": "raw = \"  Reach   the stars.\\n\"\nwords = raw.strip().split()\nprint(\"首词:\", words[0], \"| 末词:\", words[-1])\nprint(\"连字符大写:\", \"-\".join(words).upper())",
        "walkthrough": [
          {
            "line": "raw.strip().split()",
            "note": "先去首尾空白与 \\n，再用无参 split() 合并多余空格拆成 ['Reach', 'the', 'stars.']。"
          },
          {
            "line": "\"-\".join(words).upper()",
            "note": "先用 \"-\" 拼回字符串，再整体转为大写。"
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
            "h": "列表的构成与遍历",
            "p": "列表 list 用 [] 表示，由有序元素排成一格格（可随时增删改）；日后用 for 遍历列表时，按顺序每次吐出 1 个元素。二维列表用 grid[行][列] 访问。"
          },
          {
            "h": "增删统计与 sort() vs sorted()",
            "p": "常用 .append()/.insert()/.remove()/.pop() 及 len/max/min/sum。关键区别：lst.sort() 原地改原列表且返回 None；sorted(lst, reverse=True) 返回新列表，原列表不变。"
          }
        ],
        "syntax": "nums = [6, 2, 8, 0]\ndesc = sorted(nums, reverse=True)  # [8, 6, 2, 0]，nums 不变\nnums.sort()                        # 原地改为 [0, 2, 6, 8]，返回 None\ngrid = [[\"Ada\", 88], [\"Bob\", 95]]\ngrid[1][1]                         # 95",
        "example": "nums = [6, 2, 8, 0]\nprint(\"最大:\", max(nums), \"个数:\", len(nums), \"总和:\", sum(nums))\ndesc = sorted(nums, reverse=True)\nprint(\"sorted 降序:\", desc, \"| 原列表未变:\", nums)\nnums.sort()\nprint(\"sort() 后原列表:\", nums)\ngrid = [[\"Ada\", 88], [\"Bob\", 95]]\nprint(\"二维取值:\", grid[1][0], grid[1][1])",
        "walkthrough": [
          {
            "line": "sorted(nums, reverse=True)",
            "note": "生成降序新列表 [8, 6, 2, 0]，不改动原列表 nums。"
          },
          {
            "line": "nums.sort()",
            "note": "原地排序，不要写成 y = nums.sort()（会得到 None）。"
          },
          {
            "line": "grid[1][0], grid[1][1]",
            "note": "先取索引 1 对应的子列表 [\"Bob\", 95]，再取其中两项。"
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
            "h": "元组的构成、不可变与遍历",
            "p": "元组 tuple 是用 () 表示的不可修改有序元素包（试图 t[0] = 9 会报 TypeError）；索引、切片与 for 遍历方式同列表，每次按顺序吐出 1 个元素。单元素元组必须加逗号：(42,)。"
          },
          {
            "h": "解包、交换与互转",
            "p": "可直接按位拆包 a, b = (True, 4.5)，也支持一行交换 a, b = b, a。若需修改内容，可先 list(t) 转列表再 tuple() 转回。"
          }
        ],
        "syntax": "record = (\"AI News\", 4.5, True)\ntitle, avg, ready = record   # 元组解包\nsingle = (42,)               # 单元素元组必须加逗号\na, b = b, a                  # 一行交换变量",
        "example": "info = (\"CityU\", \"IS5312\", 2026)\nschool, code, year = info\nprint(f\"{school} - {code} ({year})\")\nsingle = (42,)\nprint(\"单元素类型:\", type(single))\nx, y = \"left\", \"right\"\nx, y = y, x\nprint(\"交换后:\", x, y)",
        "walkthrough": [
          {
            "line": "school, code, year = info",
            "note": "按位置依次解包赋给三个变量。"
          },
          {
            "line": "single = (42,)",
            "note": "只有一个元素时必须加末尾逗号，否则 (42) 只是普通 int。"
          },
          {
            "line": "x, y = y, x",
            "note": "利用元组打包与解包，无需临时变量完成交换。"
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
            "h": "关系、成员与 ASCII 比较",
            "p": "== != > < >= <= 及 in / not in 均返回 True/False，支持链式写法 0 <= x <= 100。字符串按 ASCII 逐位比，大写 'A'-'Z' 小于小写 'a'-'z'。"
          },
          {
            "h": "and / or / not、短路与真值",
            "p": "优先级 not > and > or（NumPy/Pandas 需改用 & | ~）。and 左侧为 False 时短路跳过右侧，可安全防除零；bool() 中 0、\"\"、[]、{}、None 为 False，非空/非零为 True。"
          }
        ],
        "syntax": "score = 85\n60 <= score <= 100                  # True (链式比较)\n\"IS\" in \"IS5312\"                    # True (成员判断)\nbool(\"\"), bool([1, 2])              # False, True\nd = 0; (d != 0) and (10 / d > 1)    # False (短路保护)",
        "example": "ch = \"K\"\nis_upper_single = (len(ch) == 1) and (\"A\" <= ch <= \"Z\")\nprint(\"单个大写字母?\", is_upper_single)\nprint(\"成员与真值:\", \"IS\" in \"IS5312\", bool(\"\"), bool([1]))\nd = 0\nprint(\"短路保护除零:\", (d != 0) and (100 / d > 5))\nprint(\"apple > Banana:\", \"apple\" > \"Banana\")",
        "walkthrough": [
          {
            "line": "(len(ch) == 1) and (\"A\" <= ch <= \"Z\")",
            "note": "同时检查长度为 1 且字符处于大写字母区间。"
          },
          {
            "line": "bool(\"\"), bool([1])",
            "note": "空串为 False，非空列表为 True。"
          },
          {
            "line": "(d != 0) and (100 / d > 5)",
            "note": "左侧 d != 0 为 False 时立刻短路返回 False，不会执行右侧 100 / d。"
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
            "h": "缩进、冒号与分支顺序",
            "p": "if / elif / else 行尾加英文冒号 :，语句块缩进 4 空格。Python 命中首个 True 分支后即跳过其余分支，因此最严格/交集条件必须排第一。"
          },
          {
            "h": "嵌套 if 与三元表达式",
            "p": "多层依赖条件可在 if 内再缩进一层写嵌套 if；简单二选一赋值可一行写作 val = A if 条件 else B。"
          }
        ],
        "syntax": "if n % 6 == 0 and n % 8 == 0:\n    gift = \"Pikacu\"          # 交集放最前\nelif n % 6 == 0:\n    gift = \"Charmandir\"\nelse:\n    gift = \"None\"\nlabel = \"Pass\" if score >= 60 else \"Fail\"",
        "example": "# 1) 交集条件放最前\nn = 48\nif n % 6 == 0 and n % 8 == 0:\n    gift = \"Pikacu\"\nelif n % 6 == 0:\n    gift = \"Charmandir\"\nelse:\n    gift = \"None\"\nprint(\"n = 48 ->\", gift)\n\n# 对比仅能被 6 整除的 n2\nn2 = 12\nif n2 % 6 == 0 and n2 % 8 == 0:\n    gift2 = \"Pikacu\"\nelif n2 % 6 == 0:\n    gift2 = \"Charmandir\"\nelse:\n    gift2 = \"Other\"\nprint(\"n2 = 12 ->\", gift2)\n\n# 2) 嵌套 if 与三元表达式\nis_vip, amount = True, 120\nif is_vip:\n    if amount >= 100:\n        discount = 0.2\n    else:\n        discount = 0.1\nelse:\n    discount = 0.0\nshipping = \"Free\" if amount * (1 - discount) >= 80 else \"Paid\"\nprint(\"折扣:\", discount, \"| 运费:\", shipping)",
        "walkthrough": [
          {
            "line": "if n % 6 == 0 and n % 8 == 0:",
            "note": "48 先命中交集得 Pikacu；若把 %6==0 放前面，48 会被提前误判为 Charmandir。"
          },
          {
            "line": "n2 = 12 -> elif n2 % 6 == 0:",
            "note": "12 不满足交集，顺次落入第二个分支得 Charmandir。"
          },
          {
            "line": "if is_vip: if amount >= 100:",
            "note": "外层判会员、内层缩进 8 空格判满额；最后用三元表达式生成 shipping。"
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
            "h": "适用场景与防死循环两要素",
            "p": "当不确定循环次数、只知道“满足条件就继续”时用 while。防死循环：① 循环内必须更新条件变量（如 i += 1 / i -= 1）；② 哨兵/菜单循环需配可达的 break 出口。"
          },
          {
            "h": "两种常见模式",
            "p": "① 计数/指针移动（如从尾到头反转字符串，或 1 累加到 n）；② 哨兵停止（逐项检查列表，遇到 -1 或 0 等结束标记立即 break）。"
          }
        ],
        "syntax": "total, i = 0, 1\nwhile i <= 5:\n    total += i\n    i += 1             # 必须更新条件变量\n\nwhile idx < len(data):\n    if data[idx] == -1: break\n    idx += 1",
        "example": "# 1) 逆序指针反转字符串\ntext = \"IS5312\"\nrev, i = \"\", len(text) - 1\nwhile i >= 0:\n    rev += text[i]\n    i -= 1\nprint(\"原串:\", text, \"| while反转:\", rev)\n\n# 2) 遇到哨兵值 0 提前停止\nnums = [4, 6, 0, 9]\ns, idx = 0, 0\nwhile idx < len(nums):\n    if nums[idx] == 0:\n        break\n    s += nums[idx]\n    idx += 1\nprint(\"哨兵前累加和:\", s)",
        "walkthrough": [
          {
            "line": "i = len(text) - 1; while i >= 0: ... i -= 1",
            "note": "从末位向左逐字拼接，每轮 i -= 1 直到 i = -1 正常退出。"
          },
          {
            "line": "if nums[idx] == 0: break",
            "note": "遇到哨兵值 0 立刻终止循环，后面的 9 不再累加（4 + 6 = 10）。"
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
            "h": "for x in 容器：每次吐出什么？",
            "p": "for 会按容器的构成逐个取出元素：字符串吐字符、列表/元组吐元素、range 吐整数、文件吐一整行、字典默认吐键（key）。累加器/收集列表必须在循环外初始化。"
          },
          {
            "h": "range()、enumerate() 与 zip()",
            "p": "range(start, stop, step) 含头不含尾，支持负步长；enumerate(seq, 1) 同时吐出 (序号, 元素)；zip(a, b) 把两个列表按位配对吐出 (a项, b项)。"
          }
        ],
        "syntax": "for i in range(1, 11):               # 1..10\n    ...\nlist(range(10, 0, -3))               # [10, 7, 4, 1]\nfor i, name in enumerate(names, 1):  # 1, 'Ada'\n    ...\nfor name, sc in zip(names, scores):  # 'Ada', 92\n    ...",
        "example": "nums = [12, 7, 20, 5, 8]\neven_sum = 0\nfor x in nums:\n    if x % 2 == 0:\n        even_sum += x\nprint(\"偶数和:\", even_sum, \"| 倒序步长:\", list(range(10, 0, -3)))\n\nnames, scores = [\"Ada\", \"Bob\"], [92, 85]\nfor i, name in enumerate(names, 1):\n    print(f\"{i}-{name}\")\nfor name, sc in zip(names, scores):\n    print(f\"{name}:{sc}\")",
        "walkthrough": [
          {
            "line": "even_sum = 0; for x in nums:",
            "note": "循环外初始化累加器，逐个筛偶数相加（12 + 20 + 8 = 40）。"
          },
          {
            "line": "enumerate(names, 1)",
            "note": "start=1 使序号从 1 起算，依次吐出 (1, 'Ada')、(2, 'Bob')。"
          },
          {
            "line": "zip(names, scores)",
            "note": "把两个列表同下标元素配对解包，免去手动写索引。"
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
            "h": "break、continue 与 pass",
            "p": "break 立刻跳出所在循环；continue 跳过本轮剩余代码进入下一轮；pass 为空占位符，不做任何操作以维持语法完整。"
          },
          {
            "h": "嵌套循环与内层 break 作用范围",
            "p": "二维列表由一行行子列表构成：外层 for row in grid 每次吐出 1 行，内层 for val in row 逐个吐出该行元素。注意：内层的 break 只跳出内层循环，外层会继续处理下一行。"
          }
        ],
        "syntax": "for x in [1, -2, 3, 0, 5]:\n    if x < 0: continue    # 跳过负数\n    if x == 0: break      # 遇 0 终止\n\nfor row in grid:\n    for val in row:\n        if val == 0: break  # 仅结束当前这一行",
        "example": "kept = []\nfor x in [4, -1, 7, -3, 0, 9]:\n    if x < 0:\n        continue\n    if x == 0:\n        break\n    kept.append(x)\nprint(\"单层过滤:\", kept)\n\ngrid = [[2, 5, 0, 9], [1, 4, 3]]\nrow_sums = []\nfor row in grid:\n    s = 0\n    for val in row:\n        if val == 0:\n            break  # 只结束当前行，外层继续下一行\n        s += val\n    row_sums.append(s)\nprint(\"每行遇0前之和:\", row_sums)",
        "walkthrough": [
          {
            "line": "if x < 0: continue / if x == 0: break",
            "note": "跳过负数 -1、-3，遇到 0 立即退出循环，后面的 9 不再处理。"
          },
          {
            "line": "for row in grid: s = 0",
            "note": "外层每换一行就重置行小计 s = 0。"
          },
          {
            "line": "if val == 0: break",
            "note": "第 1 行在 0 处停下得 7，外层不受影响继续算出第 2 行得 8。"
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
            "h": "文件的构成与遍历",
            "p": "文本文件由一行行带 \\n 的文字组成，因此 for line in f 默认每次吐出一整行（如 \"Alice\\n\"），先 .strip() 去换行再处理；有表头时先 next(f) 跳过首行。"
          },
          {
            "h": "with open() 与 3 种模式",
            "p": "with open(路径, 模式) as f 离开缩进自动关闭文件。\"r\" 只读、\"w\" 覆盖写（新建或清空）、\"a\" 末尾追加写。"
          },
          {
            "h": "f.write() 注意点",
            "p": "f.write() 不自动换行（分行须手写 \\n），且只收字符串 str（数字先转 str）；整篇一次读用 f.read()。"
          }
        ],
        "syntax": "# 1. 覆盖写 (\"w\") 与追加写 (\"a\")\nwith open(\"notes.txt\", \"w\") as f:\n    f.write(\"第一行\\n\")       # 必须手写 \\n 换行\nwith open(\"notes.txt\", \"a\") as f:\n    f.write(\"第二行\\n\")\n\n# 2. 逐行读 (\"r\") 与跳过表头\nwith open(\"CityAQIData.txt\", \"r\") as f:\n    header = next(f)          # 跳过第 1 行表头\n    for line in f:            # 每次吐出一整行\n        parts = line.strip().split(\",\")",
        "example": "# 1) 用 \"w\" 写入两行，再用 \"a\" 追加一行\nwith open(\"notes.txt\", \"w\") as f:\n    f.write(\"Python\\n\")\n    f.write(\"NumPy\\n\")\nwith open(\"notes.txt\", \"a\") as f:\n    f.write(\"Pandas\\n\")\n\n# 2) 逐行读回并去换行\nitems = []\nwith open(\"notes.txt\", \"r\") as f:\n    for line in f:\n        items.append(line.strip())\nprint(\"写完再读回:\", items)\n\n# 3) 读取课程文件 CityAQIData.txt 并跳过表头\nwith open(\"CityAQIData.txt\", \"r\") as f:\n    header = next(f).strip()\n    first_row = next(f).strip().split(\",\")\nprint(\"首行城市:\", first_row[0], \"| 1月AQI:\", int(first_row[1]))",
        "walkthrough": [
          {
            "line": "with open(\"notes.txt\", \"w\") / \"a\"",
            "note": "\"w\" 新建或清空重写，\"a\" 保留原内容在末尾追加，每行手写 \\n。"
          },
          {
            "line": "for line in f: items.append(line.strip())",
            "note": "文件按行吐出 \"Python\\n\" 等，.strip() 去换行后得 ['Python', 'NumPy', 'Pandas']。"
          },
          {
            "line": "header = next(f)",
            "note": "先消耗掉第一行标题，后续再用 .strip().split(\",\") 拆出各列字段。"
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
            "h": "return vs print、多返回值与默认参数",
            "p": "print 只打印、函数返回 None；要交回结果供后续计算必须写 return。逗号可一次返回多值（自动打成元组）；默认参数（如 bonus=5）写在必选参数后面。"
          },
          {
            "h": "作用域与可变对象传参",
            "p": "函数内新建的是局部变量，修改 int/str 参数不影响外部；但对传入的 list/dict 调用 .append() 或改写元素会直接修改外部原对象——要保护原列表就新建列表返回。"
          }
        ],
        "syntax": "def calc(a, b):\n    return a + b, a - b, a * b    # 多返回值元组\n\ndef with_bonus(x, bonus=5):       # 默认参数放后面\n    return min(x + bonus, 100)",
        "example": "def calc(a, b):\n    return a + b, a - b, a * b\ns, d, p = calc(10, 4)\nprint(\"和/差/积:\", s, d, p)\n\ndef add_item(lst):\n    lst.append(\"new\")       # 直接改动外部列表\nbox = [\"old\"]\nadd_item(box)\nprint(\"原地修改后:\", box)\n\ndef safe_copy(nums, bonus=5):\n    res = []\n    for x in nums:\n        res.append(x + bonus)\n    return res              # 新建列表返回，保护原件\norig = [10, 20]\nprint(\"新建返回:\", safe_copy(orig), \"| 原列表不变:\", orig)",
        "walkthrough": [
          {
            "line": "return a + b, a - b, a * b",
            "note": "返回三元素元组，调用处用 s, d, p = calc(10, 4) 直接解包。"
          },
          {
            "line": "add_item(box)",
            "note": "列表是可变对象，函数内 .append() 会直接改变外部的 box。"
          },
          {
            "line": "safe_copy(orig, bonus=5)",
            "note": "默认参数 bonus=5 可省略；函数内新建 res 返回，外部 orig 保持 [10, 20]。"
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
            "h": "字典的构成与遍历",
            "p": "字典 dict 由一对对「键: 值」组成。for x in d 默认只吐出键（key）；要值用 d.values()，同时拿键值用 for k, v in d.items()；k in d 也只查键。"
          },
          {
            "h": ".get() 计数与按值找最大键",
            "p": "查不到键时 d[k] 会报 KeyError，改用 d.get(k, 0) 安全返回默认值。计数写 counts[w] = counts.get(w, 0) + 1；找值最大的键写 max(d, key=d.get)。"
          }
        ],
        "syntax": "counts = {}\nfor w in [\"cat\", \"dog\", \"cat\"]:\n    counts[w] = counts.get(w, 0) + 1   # {'cat': 2, 'dog': 1}\nfor k, v in counts.items():            # 遍历键值对\n    print(k, v)\ntop_key = max(counts, key=counts.get)  # 值最大的键",
        "example": "sentence = \"banana\"\nfreq = {}\nfor ch in sentence:\n    freq[ch] = freq.get(ch, 0) + 1\nfor k, v in freq.items():\n    print(f\"{k}: {v}次\")\ntop_ch = max(freq, key=freq.get)\nprint(\"最高频:\", top_ch, \"| 次数:\", freq[top_ch])",
        "walkthrough": [
          {
            "line": "freq[ch] = freq.get(ch, 0) + 1",
            "note": "首次遇新键 .get() 返回 0 加 1 存入；重复遇到时原计数加 1。"
          },
          {
            "line": "for k, v in freq.items():",
            "note": ".items() 每次吐出一个 (键, 值) 元组；直接写 for k in freq 只吐键。"
          },
          {
            "line": "max(freq, key=freq.get)",
            "note": "按 value 大小比较各键，直接返回次数最多的键 'a'。"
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
            "h": "集合的构成、创建与遍历",
            "p": "集合 set 是装满不重复元素的无序袋子：非空集合直接用花括号 {1, 2, 3} 定义，也可用 set(列表) 把列表转为集合（空集合必须写 set()，{} 是空字典）。for x in s 每次吐出 1 个去重元素但顺序不保证；不能写 s[0]，要排序请用 sorted(s)。"
          },
          {
            "h": "增删与四大集合运算",
            "p": ".add(x) 添加，.discard(x) 安全删除（不存在不报错）。集合运算：并集 A | B、交集 A & B、差集 A - B、对称差集 A ^ B。"
          }
        ],
        "syntax": "empty_s = set()     # 空集合（{} 是空字典）\nA = {1, 2, 3}; B = {2, 3, 4}\nA | B   # 并集   A & B   # 交集\nA - B   # 差集   A ^ B   # 对称差集\nsorted(A)           # 转为有序列表",
        "example": "cities = [\"HK\", \"SZ\", \"HK\", \"SH\", \"SZ\"]\nunique_cities = set(cities)\nprint(\"去重排序:\", sorted(unique_cities), \"| 个数:\", len(unique_cities))\nA, B = {1, 2, 3}, {2, 3, 4}\nprint(\"并集:\", A | B, \"| 交集:\", A & B, \"| 差集:\", A - B)",
        "walkthrough": [
          {
            "line": "sorted(set(cities))",
            "note": "set() 去重后再用 sorted() 转成按字母排序的新列表 ['HK', 'SH', 'SZ']。"
          },
          {
            "line": "A | B, A & B, A - B",
            "note": "分别计算并集、共有交集与仅属于 A 的差集。"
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
            "h": "Lambda 与 sorted(key=...)",
            "p": "lambda 参数: 表达式 是自动返回结果的单行短函数（不能写 return），常用于 sorted(items, key=lambda x: x[1], reverse=True) 指定排序字段。"
          },
          {
            "h": "推导式与两种 if 位置",
            "p": "列表推导：末尾 if 只筛选（[x*2 for x in nums if x>0]）；前置 if-else 做二选一映射（[\"Pass\" if s>=60 else \"Fail\" for s in scores]）。字典/集合推导同理用 {}。"
          }
        ],
        "syntax": "square = lambda x: x ** 2\nsorted(items, key=lambda x: x[1], reverse=True)\n[w.upper() for w in words if len(w) > 2]         # 末尾 if 筛选\n[\"Pass\" if s >= 60 else \"Fail\" for s in scores]  # 前置 if-else\n{n: n ** 2 for n in range(1, 5)}                 # 字典推导",
        "example": "words = [\"hi\", \"python\", \"ai\", \"data\"]\nlong_upper = [w.upper() for w in words if len(w) > 2]\nlabels = [\"Pass\" if s >= 60 else \"Fail\" for s in [85, 52, 74]]\nitems = [(\"Pen\", 12), (\"Bag\", 120), (\"Book\", 45)]\nby_price = sorted(items, key=lambda x: x[1], reverse=True)\nprint(\"筛选:\", long_upper, \"| 标签:\", labels)\nprint(\"按价降序:\", by_price)",
        "walkthrough": [
          {
            "line": "[w.upper() for w in words if len(w) > 2]",
            "note": "末尾 if 过滤掉长度 <=2 的词，其余转大写得 ['PYTHON', 'DATA']。"
          },
          {
            "line": "[\"Pass\" if s >= 60 else \"Fail\" for s in ...]",
            "note": "带 else 的条件表达式必须放在 for 前面，保留每个元素。"
          },
          {
            "line": "sorted(items, key=lambda x: x[1], reverse=True)",
            "note": "用 lambda 指定按每个元组的索引 1（价格）降序排列。"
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
            "h": "递归两要素：出口 + 缩小规模",
            "p": "函数调用自身必须有 Base Case 出口（否则报 RecursionError）与缩小规模的递归步。如 rec_sum(3) 展开为 3 + (2 + (1 + 0))，触底后逐层回传相加。"
          },
          {
            "h": "生成器（yield）的构成与遍历",
            "p": "用 yield 替代 return 得到的生成器是不提前占内存的“按需序列”：next(g) 每次触发它运行到下一个 yield 并吐出 1 个值，for x in g 或 list(g) 会消耗剩余全部值，用完即止。"
          }
        ],
        "syntax": "def rec_sum(n):\n    if n <= 0: return 0           # Base Case\n    return n + rec_sum(n - 1)\n\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n                   # 按需吐出 1 个值并暂停\n        n += 1\ng = count_up(3); first = next(g); rest = list(g)",
        "example": "def rec_sum(n):\n    if n <= 0:\n        return 0\n    return n + rec_sum(n - 1)\n\ndef is_palindrome(s):\n    if len(s) <= 1:\n        return True\n    return s[0] == s[-1] and is_palindrome(s[1:-1])\n\nprint(\"1..5 递归和:\", rec_sum(5), \"| level 回文?\", is_palindrome(\"level\"))\n\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n\n        n += 1\ng = count_up(4)\nprint(\"next 首值:\", next(g), \"| 剩余:\", list(g))",
        "walkthrough": [
          {
            "line": "if n <= 0: return 0",
            "note": "递归出口 Base Case，保证调用在 n=0 时触底返回。"
          },
          {
            "line": "is_palindrome(s[1:-1])",
            "note": "首尾相等且去掉首尾后仍是回文，每次缩短 2 个字符。"
          },
          {
            "line": "yield n -> next(g), list(g)",
            "note": "next(g) 触发吐出 1 并暂停；list(g) 接着消费完剩余的 [2, 3, 4]。"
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
