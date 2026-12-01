/* =====================================================================
   In-Browser Real Python Engine (Pyodide WebAssembly — Zero Backend!)
   Supports: Standard Python, input(), NumPy, Pandas, Matplotlib PNGs,
   and pre-mounted IS5312 virtual files (names.txt, GDP.csv, etc.)
   ===================================================================== */

const PyRunner = (() => {
  const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  let pyodide = null;
  let bootPromise = null;
  const loadedPkgs = new Set();

  function loadScript(url) {
    return new Promise((resolve, reject) => {
      if (window.loadPyodide) return resolve();
      const s = document.createElement("script");
      s.src = url;
      s.onload = resolve;
      s.onerror = () => reject(new Error("无法加载 Pyodide（请确认当前浏览器可访问互联网）"));
      document.head.appendChild(s);
    });
  }

  async function ensureBoot(onStatus) {
    if (pyodide) return pyodide;
    if (bootPromise) return bootPromise;

    bootPromise = (async () => {
      onStatus && onStatus("⏳ 首次启动浏览器 Python 内核（约 3–8 秒，之后缓存秒开）...");
      await loadScript(PYODIDE_CDN + "pyodide.js");
      pyodide = await window.loadPyodide({ indexURL: PYODIDE_CDN });

      // Mount IS5312 course files into Pyodide virtual filesystem
      if (typeof VIRTUAL_FILES !== "undefined") {
        try { pyodide.FS.mkdir("examples"); } catch (e) {}
        for (const [path, content] of Object.entries(VIRTUAL_FILES)) {
          pyodide.FS.writeFile(path, content, { encoding: "utf8" });
        }
      }

      // Hook browser prompt() into Python input()
      window.__py_prompt = (msg) => {
        const res = window.prompt(msg || "Python input() 请输入内容：", "");
        return res === null ? "" : String(res);
      };

      await pyodide.runPythonAsync(`
import builtins, js
def _browser_input(prompt=""):
    val = js.__py_prompt(str(prompt))
    if prompt:
        print(f"{prompt}{val}")
    return val
builtins.input = _browser_input
`);
      onStatus && onStatus("🟢 Python 内核已就绪");
      return pyodide;
    })();

    try {
      return await bootPromise;
    } catch (err) {
      bootPromise = null;
      throw err;
    }
  }

  async function ensurePackagesForCode(code, onStatus) {
    const needed = [];
    if (/\b(numpy|np)\b/.test(code) && !loadedPkgs.has("numpy")) needed.push("numpy");
    if (/\b(pandas|pd)\b/.test(code) && !loadedPkgs.has("pandas")) needed.push("pandas");
    if (/\b(matplotlib|plt)\b/.test(code) && !loadedPkgs.has("matplotlib")) needed.push("matplotlib");
    if (/\bsklearn\b/.test(code) && !loadedPkgs.has("scikit-learn")) needed.push("scikit-learn");
    if (!needed.length) return;

    onStatus && onStatus(`📦 首次载入扩展库：${needed.join(", ")}（只需加载一次）...`);
    await pyodide.loadPackage(needed);
    needed.forEach(p => loadedPkgs.add(p));
  }

  function diagnoseChinese(errText) {
    if (/[，。；：“”‘’（）]/.test(errText) || /invalid character/.test(errText)) {
      return "检测到中文全角标点！请检查逗号、括号、引号或冒号是否切回了英文输入法。";
    }
    if (/SyntaxError/.test(errText)) {
      return "语法错误（SyntaxError）：常见原因有漏写冒号 :、括号/引号没配对、或 if 里把 == 写成 =。";
    }
    if (/IndentationError/.test(errText)) {
      return "缩进错误（IndentationError）：冒号 : 下一行必须统一缩进 4 个空格（可按 Tab）。";
    }
    if (/NameError/.test(errText)) {
      return "变量名未定义（NameError）：变量/函数名拼错、大小写不一致，或还没定义就先用了。";
    }
    if (/KeyError/.test(errText)) {
      return "找不到键或列名（KeyError）：检查字典键或 DataFrame 列名是否拼写/大小写有误。";
    }
    if (/IndexError/.test(errText)) {
      return "下标越界（IndexError）：索引从 0 开始，最后一个元素请用 [-1] 或检查长度。";
    }
    if (/ZeroDivisionError/.test(errText)) {
      return "除以 0 错误（ZeroDivisionError）：请检查分母是否为 0。";
    }
    if (/TypeError/.test(errText)) {
      return "类型错误（TypeError）：常见原因如把字符串和数字直接相加（忘了 int()/float()），或 __str__ 没写 return。";
    }
    if (/ValueError.*ambiguous/.test(errText)) {
      return "NumPy/Pandas 多条件筛选不能用 and / or，必须改成 & / | 且每个条件加圆括号！";
    }
    if (/FileNotFoundError/.test(errText)) {
      return "找不到文件（FileNotFoundError）：已内置 names.txt、cake_sales.csv、students_info.csv、GDP.csv，请核对文件名大小写。";
    }
    return "运行报错：请重点看上面红字【最后一行】，它指明了出错行号和原因。";
  }

  async function resetNamespace(nsKey = "default") {
    if (!pyodide) return;
    pyodide.globals.set("__ns_key__", nsKey);
    await pyodide.runPythonAsync(`
if "_jp_namespaces" not in globals():
    _jp_namespaces = {}
_jp_namespaces[__ns_key__] = {}
`);
  }

  async function run(code, onStatus, testCode = "", nsKey = null) {
    const py = await ensureBoot(onStatus);
    await ensurePackagesForCode(code + "\n" + (testCode || ""), onStatus);
    onStatus && onStatus("⚡ 正在执行 Python...");

    py.globals.set("__user_code__", code);
    py.globals.set("__test_code__", testCode || "");
    py.globals.set("__ns_key__", nsKey || "");
    const hasMpl = loadedPkgs.has("matplotlib");
    py.globals.set("__has_mpl__", hasMpl);

    const wrapper = `
import io, sys, traceback, base64, json
_out_buf = io.StringIO()
_err_buf = io.StringIO()
_imgs = []
_old_out, _old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _out_buf, _err_buf

if __has_mpl__:
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    plt.close("all")
    def _capture_show(*args, **kwargs):
        for fnum in plt.get_fignums():
            fig = plt.figure(fnum)
            buf = io.BytesIO()
            fig.savefig(buf, format="png", dpi=120, bbox_inches="tight")
            _imgs.append(base64.b64encode(buf.getvalue()).decode("ascii"))
        plt.close("all")
    plt.show = _capture_show

if "_jp_namespaces" not in globals():
    _jp_namespaces = {}
if __ns_key__:
    if __ns_key__ not in _jp_namespaces:
        _jp_namespaces[__ns_key__] = {}
    _ns = _jp_namespaces[__ns_key__]
else:
    _ns = {}

_ok = True
_err_text = ""
_graded = False
_passed = False
_grade_msg = ""

try:
    exec(__user_code__, _ns)
    if __has_mpl__:
        import matplotlib.pyplot as plt
        if plt.get_fignums():
            for fnum in plt.get_fignums():
                fig = plt.figure(fnum)
                buf = io.BytesIO()
                fig.savefig(buf, format="png", dpi=120, bbox_inches="tight")
                _imgs.append(base64.b64encode(buf.getvalue()).decode("ascii"))
            plt.close("all")
except Exception:
    _ok = False
    _err_text = traceback.format_exc()
finally:
    sys.stdout, sys.stderr = _old_out, _old_err

_out = _out_buf.getvalue()
_notes = []
def _norm_sp(s):
    return "".join(str(s).split())
def _vis_sp(s):
    return str(s).replace(" ", "␣")
def _match_str(candidates, expected, label="输出"):
    cands = [str(c) for c in candidates if c is not None and str(c) != ""]
    for c in cands:
        if expected in c:
            return True
    exp_ns = _norm_sp(expected)
    for c in cands:
        for line in c.splitlines():
            if exp_ns and exp_ns in _norm_sp(line):
                _notes.append(f"{label}内容正确已通过！仅空格位置略有差异：标准为「{_vis_sp(expected)}」，你写的是「{_vis_sp(line.strip())}」（␣ 表示空格）。")
                return True
    return False

if _ok and __test_code__.strip():
    _graded = True
    try:
        _gns = {"_ns": _ns, "_out": _out, "_imgs": _imgs, "_notes": _notes, "_match_str": _match_str, "__user_code__": __user_code__}
        exec(__test_code__, _gns)
        _passed = True
        _grade_msg = ""
        _shadowed = [k for k in ("sum", "list", "dict", "set", "str", "int", "float", "len", "max", "min", "round", "type") if k in _ns]
        if _shadowed:
            _notes.append(f"建议避免把变量命名为 {', '.join(_shadowed)}（在 Jupyter 里会覆盖 Python 同名内置函数，换个名字如 total/my_list 更安全）。")
    except AssertionError as ae:
        _passed = False
        _grade_msg = str(ae) or "输出结果与题目要求不符，请检查变量名和逻辑。"
    except Exception as ge:
        _passed = False
        _grade_msg = f"检查过程出现异常：{type(ge).__name__}: {ge}"

json.dumps({
    "ok": _ok,
    "stdout": _out,
    "stderr": _err_buf.getvalue(),
    "error": _err_text,
    "images": _imgs,
    "graded": _graded,
    "passed": _passed,
    "gradeMsg": _grade_msg,
    "notes": _notes
})
`;
    const rawJson = await py.runPythonAsync(wrapper);
    const res = JSON.parse(rawJson);
    if (!res.ok) {
      res.zhDiag = diagnoseChinese(res.error);
    }
    onStatus && onStatus("🟢 Python 3 (ipykernel) 就绪");
    return res;
  }

  return { run, resetNamespace, isReady: () => !!pyodide };
})();
