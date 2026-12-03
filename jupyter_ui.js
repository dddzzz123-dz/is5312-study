/* =====================================================================
   Classic Anaconda Jupyter Notebook Component (Multi-Cell + Real Pyodide)
   Authentic In [ ]: / Out / Green-Blue Active Stripe / Restart & Run All
   ===================================================================== */

class ClassicJupyterNotebook {
  constructor(hostId, opts = {}) {
    this.hostId = hostId;
    this.opts = opts;
    this.filename = "Untitled.ipynb";
    this.nsKey = hostId;
    this.execCounter = 0;
    this.selectedIdx = 0;
    this.editingIdx = -1;
    this.busy = false;
    this.cells = [{ code: "", count: null, outHtml: "" }];
    this.docConfig = {};
    this.renderShell();
  }

  renderShell() {
    const host = document.getElementById(this.hostId);
    if (!host) return;
    const isLearn = !!this.opts.isLearn;
    const hasGrade = isLearn || !!this.opts.hasGrade;
    const gradeLabel = this.opts.gradeLabel || "✓ 检查答案";
    host.innerHTML = `
      <div class="jp-nb-header">
        <div class="jp-nb-brand">
          <span class="jp-logo-word">🪐 jupyter</span>
          <span class="jp-nb-name" id="${this.hostId}-fname">${escapeHtml(this.filename)}</span>
        </div>
        <div class="jp-kernel-ind">
          <span id="${this.hostId}-ktxt">Python 3 (ipykernel)</span>
          <span class="jp-kernel-dot" id="${this.hostId}-kdot"></span>
        </div>
      </div>
      <div class="jp-nb-toolbar">
        <div class="jp-tb-group">
          ${isLearn ? `
            <button class="jp-btn active" id="${this.hostId}-mode-ex">示例</button>
            <button class="jp-btn" id="${this.hostId}-mode-pr">练习</button>
          ` : ""}
          <button class="jp-btn" id="${this.hostId}-add" title="在下方插入新代码格">＋ 加一格</button>
          <button class="jp-btn run" id="${this.hostId}-run" title="运行当前格 (Shift+Enter)">▶ Run</button>
          <button class="jp-btn" id="${this.hostId}-restart" title="清空内存并从头运行全部格子">⟳ Restart &amp; Run All</button>
          ${hasGrade ? `<button class="jp-btn grade" id="${this.hostId}-grade" style="${isLearn ? "display:none;" : ""}">${escapeHtml(gradeLabel)}</button>` : ""}
        </div>
        <div class="jp-tb-group">
          <button class="jp-btn" id="${this.hostId}-reset">↺ 重置</button>
        </div>
      </div>
      <div class="jp-sheet" id="${this.hostId}-sheet"></div>`;

    document.getElementById(`${this.hostId}-add`).addEventListener("click", () => this.addCell());
    document.getElementById(`${this.hostId}-run`).addEventListener("click", () => this.runCell(this.selectedIdx));
    document.getElementById(`${this.hostId}-restart`).addEventListener("click", () => this.restartAndRunAll());
    document.getElementById(`${this.hostId}-reset`).addEventListener("click", () => {
      if (this.docConfig.onReset) this.docConfig.onReset();
    });

    if (isLearn) {
      document.getElementById(`${this.hostId}-mode-ex`).addEventListener("click", () => {
        if (this.docConfig.onModeSwitch) this.docConfig.onModeSwitch("example");
      });
      document.getElementById(`${this.hostId}-mode-pr`).addEventListener("click", () => {
        if (this.docConfig.onModeSwitch) this.docConfig.onModeSwitch("practice");
      });
    }
    if (hasGrade) {
      const gb = document.getElementById(`${this.hostId}-grade`);
      if (gb) gb.addEventListener("click", () => this.submitForGrading());
    }
  }

  setKernelVisual(mode, text) {
    const dot = document.getElementById(`${this.hostId}-kdot`);
    const txt = document.getElementById(`${this.hostId}-ktxt`);
    if (dot) dot.className = "jp-kernel-dot" + (mode === "ready" ? " ready" : mode === "busy" ? " busy" : "");
    if (txt && text) txt.textContent = mode === "ready" ? "Python 3 (ipykernel)" : text.replace(/^[⏳📦⚡🟢⚪]\s*/, "");
  }

  load(cfg) {
    this.docConfig = cfg;
    this.filename = cfg.filename || "Notebook.ipynb";
    this.nsKey = cfg.nsKey || this.hostId;
    this.execCounter = 0;
    this.selectedIdx = 0;
    this.editingIdx = -1;

    const fnameEl = document.getElementById(`${this.hostId}-fname`);
    if (fnameEl) fnameEl.textContent = this.filename;

    if (this.opts.isLearn) {
      const isPrac = cfg.mode === "practice";
      document.getElementById(`${this.hostId}-mode-ex`).classList.toggle("active", !isPrac);
      document.getElementById(`${this.hostId}-mode-pr`).classList.toggle("active", isPrac);
      document.getElementById(`${this.hostId}-grade`).style.display = isPrac ? "inline-block" : "none";
    }

    if (Array.isArray(cfg.cells) && cfg.cells.length > 0) {
      this.cells = cfg.cells.map(c => ({ code: c, count: null, outHtml: "" }));
    } else {
      const code = cfg.code !== undefined ? cfg.code : "";
      this.cells = [{ code, count: null, outHtml: "" }];
    }
    this.renderCells();
    if (PyRunner.isReady()) this.setKernelVisual("ready");
  }

  getCombinedCode() {
    return this.cells.map(c => c.code).join("\n\n");
  }

  setFirstCellCode(code) {
    this.cells = [{ code, count: null, outHtml: "" }];
    this.selectedIdx = 0;
    this.execCounter = 0;
    this.renderCells();
  }

  addCell(afterIdx = this.selectedIdx) {
    this.cells.splice(afterIdx + 1, 0, { code: "", count: null, outHtml: "" });
    this.selectedIdx = afterIdx + 1;
    this.renderCells(true);
  }

  deleteCell(idx) {
    if (this.cells.length <= 1) return;
    this.cells.splice(idx, 1);
    this.selectedIdx = Math.max(0, Math.min(this.selectedIdx, this.cells.length - 1));
    this.saveDraft();
    this.renderCells();
  }

  saveDraft() {
    if (this.docConfig.onSave) this.docConfig.onSave(this.getCombinedCode());
  }

  extractErrLine(errText) {
    if (!errText) return null;
    const re = /File\s+"<string>",\s+line\s+(\d+)/g;
    let m, last = null;
    while ((m = re.exec(String(errText))) !== null) {
      last = parseInt(m[1], 10);
    }
    return Number.isFinite(last) ? last : null;
  }

  buildLineNumbersHtml(code, errLine = null) {
    const count = Math.max(1, String(code || "").split("\n").length);
    const out = [];
    for (let n = 1; n <= count; n++) {
      out.push(n === errLine ? `<div class="jp-ln err" title="报错行：第 ${n} 行">${n}</div>` : `<div class="jp-ln">${n}</div>`);
    }
    return out.join("");
  }

  updateLineNumbers(idx) {
    const lnEl = document.getElementById(`${this.hostId}-ln-${idx}`);
    const cell = this.cells[idx];
    if (lnEl && cell) {
      lnEl.innerHTML = this.buildLineNumbersHtml(cell.code, cell.errLine || null);
    }
  }

  autoResize(ta, lnEl = null) {
    // Compute exact height from line count WITHOUT collapsing height to 0px
    // (collapsing to 0px resets scrollTop and forces the caret line to jump to the bottom of the screen!)
    const sheet = ta.closest ? ta.closest(".jp-sheet") : null;
    const savedSheetScroll = sheet ? sheet.scrollTop : 0;
    const savedTaScroll = ta.scrollTop;

    const cs = window.getComputedStyle(ta);
    const fontSize = parseFloat(cs.fontSize) || 13.5;
    const lineH = parseFloat(cs.lineHeight) || (fontSize * 1.5);
    const padV = (parseFloat(cs.paddingTop) || 7) + (parseFloat(cs.paddingBottom) || 7);
    const lineCount = Math.max(1, String(ta.value || "").split("\n").length);
    const hBar = ta.scrollWidth > ta.clientWidth ? 14 : 0;
    const targetPx = Math.max(82, Math.min(420, Math.ceil(lineCount * lineH + padV + hBar + 4)));
    const h = targetPx + "px";

    if (ta.style.height !== h) {
      ta.style.height = h;
    }
    if (lnEl) {
      if (lnEl.style.height !== h) lnEl.style.height = h;
      lnEl.scrollTop = savedTaScroll;
    }
    if (ta.scrollTop !== savedTaScroll) ta.scrollTop = savedTaScroll;
    if (sheet && sheet.scrollTop !== savedSheetScroll) sheet.scrollTop = savedSheetScroll;
  }

  renderCells(focusSelected = false) {
    const sheet = document.getElementById(`${this.hostId}-sheet`);
    if (!sheet) return;
    sheet.innerHTML = this.cells.map((cell, idx) => {
      const cls = idx === this.editingIdx ? "editing" : (idx === this.selectedIdx ? "selected" : "");
      const inLabel = cell.count === "*" ? "In [*]:" : (cell.count !== null ? `In [${cell.count}]:` : "In [ ]:");
      return `
        <div class="jp-cell-row ${cls}" data-cidx="${idx}">
          <div class="jp-input-row">
            <div class="jp-gutter in" id="${this.hostId}-in-${idx}">${inLabel}</div>
            <div class="jp-editor-wrap">
              <div class="jp-cell-actions">
                <button class="jp-cell-run" data-run="${idx}" title="只运行这一格 (Shift+Enter)" ${this.busy ? "disabled" : ""}>▶ 运行</button>
                ${this.cells.length > 1 ? `<button class="jp-cell-del" data-del="${idx}" title="删除此格">✕</button>` : ""}
              </div>
              <div class="jp-code-flex">
                <div class="jp-line-nums" id="${this.hostId}-ln-${idx}" aria-hidden="true">${this.buildLineNumbersHtml(cell.code, cell.errLine || null)}</div>
                <textarea class="jp-cell-ta" id="${this.hostId}-ta-${idx}" spellcheck="false" autocomplete="off">${escapeHtml(cell.code)}</textarea>
              </div>
            </div>
          </div>
          ${cell.outHtml ? `
            <div class="jp-output-row">
              <div class="jp-gutter out">${cell.count && cell.count !== "*" ? `Out:` : ""}</div>
              <div class="jp-out-body">${cell.outHtml}</div>
            </div>` : ""}
        </div>`;
    }).join("") + `<div class="jp-hint-bar">${
      this.cells.length > 1
        ? `已拆分为 <b>${this.cells.length}</b> 个代码块：点每格右上角 <b>▶ 运行</b> 逐块查看输出，或点 <b>⟳ Restart &amp; Run All</b> 顺序运行全部 · 快捷键 <b>Shift + Enter</b>`
        : `快捷键：<b>Shift + Enter</b> 运行当前格 · <b>Tab</b> 缩进 4 格 · 点 <b>＋ 加一格</b> 可体验多格顺序执行与 <b>Restart &amp; Run All</b>`
    }</div>`;

    this.cells.forEach((cell, idx) => {
      const row = sheet.querySelector(`.jp-cell-row[data-cidx="${idx}"]`);
      const ta = document.getElementById(`${this.hostId}-ta-${idx}`);
      const lnEl = document.getElementById(`${this.hostId}-ln-${idx}`);
      this.autoResize(ta, lnEl);

      row.addEventListener("mousedown", () => {
        this.selectedIdx = idx;
        sheet.querySelectorAll(".jp-cell-row").forEach((r, ri) => {
          r.classList.toggle("selected", ri === idx && ri !== this.editingIdx);
        });
      });
      ta.addEventListener("focus", () => {
        this.selectedIdx = idx;
        this.editingIdx = idx;
        sheet.querySelectorAll(".jp-cell-row").forEach((r, ri) => {
          r.classList.toggle("editing", ri === idx);
          r.classList.toggle("selected", false);
        });
      });
      ta.addEventListener("blur", () => {
        if (this.editingIdx === idx) this.editingIdx = -1;
        row.classList.remove("editing");
        if (this.selectedIdx === idx) row.classList.add("selected");
      });
      ta.addEventListener("drop", (e) => {
        // Prevent accidental drag-and-drop of upper reading pane text into code cells (Ctrl+V paste still works!)
        e.preventDefault();
      });
      ta.addEventListener("scroll", () => {
        if (lnEl) lnEl.scrollTop = ta.scrollTop;
      });
      ta.addEventListener("input", () => {
        this.cells[idx].code = ta.value;
        this.cells[idx].errLine = null;
        this.updateLineNumbers(idx);
        this.autoResize(ta, lnEl);
        this.saveDraft();
      });
      ta.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          e.preventDefault();
          const s = ta.selectionStart, end = ta.selectionEnd;
          ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(end);
          ta.selectionStart = ta.selectionEnd = s + 4;
          this.cells[idx].code = ta.value;
          this.cells[idx].errLine = null;
          this.updateLineNumbers(idx);
          this.saveDraft();
        } else if (e.shiftKey && e.key === "Enter") {
          e.preventDefault();
          this.runCell(idx, true);
        }
      });
      const runBtn = row.querySelector(`[data-run="${idx}"]`);
      if (runBtn) runBtn.addEventListener("click", (e) => { e.stopPropagation(); this.selectedIdx = idx; this.runCell(idx, false); });
      const delBtn = row.querySelector(`[data-del="${idx}"]`);
      if (delBtn) delBtn.addEventListener("click", (e) => { e.stopPropagation(); this.deleteCell(idx); });
    });

    if (focusSelected) {
      const ta = document.getElementById(`${this.hostId}-ta-${this.selectedIdx}`);
      if (ta) ta.focus();
    }
  }

  formatOutputHtml(res, isGrade = false) {
    let html = "";
    const isSample = !!this.docConfig.isSample;
    if (res.graded) {
      if (res.passed) {
        html += `<div class="jp-grade-pass">${isSample ? "✅ 核心要点检查通过！可对照下方官方输出核对打印格式" : "✅ 练习通过！"}</div>`;
        if (res.notes && res.notes.length) {
          html += res.notes.map(n => `<div class="jp-out-diag">💡 ${escapeHtml(n)}</div>`).join("");
        }
      } else {
        html += `<div class="jp-grade-fail">${isSample ? "⚠️ 核对提示：" : "❌ 检查未通过："}${escapeHtml(res.gradeMsg)}</div>`;
      }
    }
    if (res.stdout) html += `<div class="jp-out-stdout">${escapeHtml(res.stdout)}</div>`;
    if (res.stderr) html += `<div class="jp-out-err">${escapeHtml(res.stderr)}</div>`;
    if (res.images && res.images.length) {
      html += res.images.map(b64 => `
        <img class="jp-out-img" src="data:image/png;base64,${b64}" alt="Matplotlib Output" title="点击放大查看高清图表" onclick="openChartLightbox(this.src)" />
        <div class="jp-out-img-tip">🔍 点击图表可放大查看（按 Esc 或点击空白处关闭）</div>`).join("");
    }
    if (!res.ok) {
      html += `<div class="jp-out-err">${escapeHtml(res.error)}</div>`;
      if (res.zhDiag) html += `<div class="jp-out-diag">🩺 报错说明：${escapeHtml(res.zhDiag)}</div>`;
    } else if (!html) {
      html = `<div style="color:#666; font-family:var(--font-doc); font-size:12px;">✓ 运行完成（无 print 输出）</div>`;
    }
    if (isGrade && this.docConfig.expectedOutput) {
      const noteHtml = this.docConfig.expectedNote
        ? `<div class="jp-ref-out-note">📊 ${escapeHtml(this.docConfig.expectedNote)}</div>`
        : "";
      html += `
        <div class="jp-ref-out-box">
          <div class="jp-ref-out-hdr">📋 官方参考代码实际 print 输出（对照核验）</div>
          ${noteHtml}
          <pre class="jp-ref-out-pre">${escapeHtml(this.docConfig.expectedOutput)}</pre>
        </div>`;
    }
    return html;
  }

  setBusy(flag) {
    this.busy = flag;
    ["run", "restart", "grade"].forEach(k => {
      const b = document.getElementById(`${this.hostId}-${k}`);
      if (b) b.disabled = flag;
    });
    const sheet = document.getElementById(`${this.hostId}-sheet`);
    if (sheet) {
      sheet.querySelectorAll(".jp-cell-run").forEach(b => { b.disabled = flag; });
    }
  }

  async runCell(idx = this.selectedIdx, advance = false) {
    if (this.busy || !this.cells[idx]) return;
    if (this.docConfig.mode !== "example") this.saveDraft();
    this.setBusy(true);
    this.cells[idx].count = "*";
    this.cells[idx].outHtml = `<div style="color:#666; font-family:var(--font-doc); font-size:12px;">⏳ 正在运行...</div>`;
    this.renderCells();

    try {
      const code = this.cells[idx].code;
      const res = await PyRunner.run(code, msg => {
        const mode = msg.startsWith("🟢") ? "ready" : "busy";
        this.setKernelVisual(mode, msg);
        setGlobalKernel(mode, msg);
      }, "", this.nsKey);

      if (!res.ok && /NameError/.test(res.error || "") && idx > 0 && this.cells.slice(0, idx).some(c => c.count === null)) {
        res.zhDiag = "这一格用到了前面格子的变量或 import，请先点上面格子的「▶ 运行」，或点工具栏「⟳ Restart & Run All」按顺序跑完。";
      }
      this.execCounter++;
      this.cells[idx].count = this.execCounter;
      this.cells[idx].errLine = res.ok ? null : this.extractErrLine(res.error);
      this.cells[idx].outHtml = this.formatOutputHtml(res);
      if (this.docConfig.onAfterRun) this.docConfig.onAfterRun(res, code, false);

      if (advance && idx + 1 < this.cells.length) {
        this.selectedIdx = idx + 1;
        this.renderCells(true);
      } else {
        this.renderCells();
      }
    } catch (err) {
      this.cells[idx].count = "!";
      this.cells[idx].outHtml = `<div class="jp-out-err">${escapeHtml(err.message || String(err))}</div>`;
      this.setKernelVisual("idle", "加载失败");
      setGlobalKernel("idle", "⚠️ Python 加载失败");
      this.renderCells();
    } finally {
      this.setBusy(false);
    }
  }

  async restartAndRunAll() {
    if (this.busy) return;
    if (this.docConfig.mode !== "example") this.saveDraft();
    this.setBusy(true);
    this.execCounter = 0;
    this.cells.forEach(c => { c.count = null; c.errLine = null; c.outHtml = ""; });
    this.renderCells();

    try {
      await PyRunner.resetNamespace(this.nsKey);
      for (let i = 0; i < this.cells.length; i++) {
        this.cells[i].count = "*";
        this.cells[i].outHtml = `<div style="color:#666; font-family:var(--font-doc); font-size:12px;">⏳ 正在运行第 ${i + 1} 格...</div>`;
        this.renderCells();
        const res = await PyRunner.run(this.cells[i].code, msg => {
          const mode = msg.startsWith("🟢") ? "ready" : "busy";
          this.setKernelVisual(mode, msg);
          setGlobalKernel(mode, msg);
        }, "", this.nsKey);
        this.execCounter++;
        this.cells[i].count = this.execCounter;
        this.cells[i].errLine = res.ok ? null : this.extractErrLine(res.error);
        this.cells[i].outHtml = this.formatOutputHtml(res);
        if (this.docConfig.onAfterRun) this.docConfig.onAfterRun(res, this.cells[i].code, false);
        this.renderCells();
        if (!res.ok) break; // Stop on error just like real Jupyter Restart & Run All!
      }
    } catch (err) {
      setGlobalKernel("idle", "⚠️ Python 加载失败");
    } finally {
      this.setBusy(false);
    }
  }

  async submitForGrading() {
    if (this.busy) return;
    this.saveDraft();
    this.setBusy(true);
    const lastIdx = this.cells.length - 1;
    this.cells[lastIdx].count = "*";
    this.cells[lastIdx].outHtml = `<div style="color:#666; font-family:var(--font-doc); font-size:12px;">⏳ 正在自动判题...</div>`;
    this.renderCells();

    try {
      await PyRunner.resetNamespace(this.nsKey);
      const fullCode = this.getCombinedCode();
      const testCode = this.docConfig.testCode || "";
      const res = await PyRunner.run(fullCode, msg => {
        const mode = msg.startsWith("🟢") ? "ready" : "busy";
        this.setKernelVisual(mode, msg);
        setGlobalKernel(mode, msg);
      }, testCode, this.nsKey);

      this.cells.forEach(c => { c.errLine = null; });
      if (!res.ok) {
        const absLine = this.extractErrLine(res.error);
        if (absLine !== null) {
          let offset = 0;
          for (let ci = 0; ci < this.cells.length; ci++) {
            const cLines = String(this.cells[ci].code || "").split("\n").length;
            if (absLine <= offset + cLines) {
              this.cells[ci].errLine = absLine - offset;
              break;
            }
            offset += cLines + 1; // joined by "\n\n"
          }
        }
      }
      this.execCounter++;
      this.cells[lastIdx].count = this.execCounter;
      this.cells[lastIdx].outHtml = this.formatOutputHtml(res, true);
      if (this.docConfig.onAfterRun) this.docConfig.onAfterRun(res, fullCode, true);
      this.renderCells();
    } catch (err) {
      this.cells[lastIdx].count = "!";
      this.cells[lastIdx].outHtml = `<div class="jp-out-err">${escapeHtml(err.message || String(err))}</div>`;
      this.renderCells();
    } finally {
      this.setBusy(false);
    }
  }
}

window.closeChartLightbox = function() {
  const el = document.getElementById("jp-img-lightbox");
  if (el) el.remove();
};

window.openChartLightbox = function(src) {
  window.closeChartLightbox();
  const overlay = document.createElement("div");
  overlay.id = "jp-img-lightbox";
  overlay.className = "jp-img-lightbox";
  overlay.innerHTML = `
    <div class="jp-img-lightbox-inner" onclick="event.stopPropagation()">
      <div class="jp-img-lightbox-bar">
        <span>📊 图表高清放大预览</span>
        <button class="w98-btn sm" onclick="closeChartLightbox()">✕ 关闭 (Esc)</button>
      </div>
      <img src="${src}" alt="Zoomed Matplotlib Output" />
    </div>`;
  overlay.addEventListener("click", () => window.closeChartLightbox());
  document.body.appendChild(overlay);
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") window.closeChartLightbox();
});
