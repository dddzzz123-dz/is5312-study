/* =====================================================================
   IS5312_Study_OS.exe — Classic Windows 2000 Notepad.exe (随手笔记本)
   - Highlight text anywhere -> Right-click -> Add to Notebook
   - Built-in Web Speech API voice dictation (zh-CN / en-US)
   - Full localStorage + JSON backup + AI Markdown report integration
   ===================================================================== */

(function () {
  let pendingSelection = "";
  let pendingSource = null;
  let activeTagFilter = "all";
  let editingNoteId = null;
  let speechRec = null;
  let isListening = false;
  let speechBaseText = "";
  let speechFinalChunk = "";

  function getCurrentContext() {
    const view = typeof activeView !== "undefined" ? activeView : "learn";
    if (view === "learn" && typeof getLesson === "function" && typeof activeLessonId !== "undefined") {
      const les = getLesson(activeLessonId);
      const pIdx = typeof activePracticeIdx !== "undefined" ? activePracticeIdx : 0;
      return {
        view: "learn",
        refId: les.id,
        pIdx,
        label: `Week ${les.weekNum} · ${les.title}`
      };
    }
    if (view === "exercises" && typeof activeExNum !== "undefined") {
      return { view: "exercises", refId: activeExNum, label: `Some Exercises #${activeExNum}` };
    }
    if (view === "sample" && typeof activeSampIdx !== "undefined") {
      return { view: "sample", refId: activeSampIdx, label: `期末样题 Q${activeSampIdx + 1}` };
    }
    const map = { mistakes: "错题日志", prep: "考前准备", resources: "备考资料", vocab: "高频词汇" };
    return { view, refId: "", label: map[view] || "学习桌面" };
  }

  function guessDefaultTag(quote) {
    const q = (quote || "").trim();
    if (!q) return "随手记";
    // Short English phrase (1-5 ASCII words) -> likely unfamiliar English exam term!
    if (/^[A-Za-z][A-Za-z0-9\s\-_./()']{0,42}$/.test(q) && q.split(/\s+/).length <= 5) {
      return "单词生词";
    }
    if (/[()\[\]{}=:]/.test(q)) return "语法要点";
    return "随手记";
  }

  function showNoteToast(msg) {
    const st = document.getElementById("win-status-msg");
    if (st) st.textContent = msg;
    const toast = document.getElementById("np-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function ensureNotesArray() {
    if (!state.notes || !Array.isArray(state.notes)) state.notes = [];
    return state.notes;
  }

  window.updateNotesBadge = function () {
    const cnt = ensureNotesArray().length;
    const b = document.getElementById("notes-count-badge");
    if (b) b.textContent = cnt;
    const nb = document.getElementById("np-total-badge");
    if (nb) nb.textContent = `共 ${cnt} 条`;
  };

  window.openNotepad = function (quote = "", focusInput = true) {
    const win = document.getElementById("notepad-win");
    if (!win) return;
    win.classList.add("open");
    win.setAttribute("aria-hidden", "false");
    if (quote) {
      pendingSelection = quote.trim();
      pendingSource = getCurrentContext();
      const tagSel = document.getElementById("np-tag-select");
      if (tagSel) tagSel.value = guessDefaultTag(pendingSelection);
      renderQuotePill();
    } else if (!pendingSource) {
      pendingSource = getCurrentContext();
    }
    updateSourceHint();
    renderNotesList();
    updateNotesBadge();
    if (focusInput) {
      const ta = document.getElementById("np-input");
      if (ta) setTimeout(() => ta.focus(), 40);
    }
  };

  window.closeNotepad = function () {
    stopVoiceDictation();
    const win = document.getElementById("notepad-win");
    if (!win) return;
    win.classList.remove("open");
    win.setAttribute("aria-hidden", "true");
  };

  window.toggleNotepad = function () {
    const win = document.getElementById("notepad-win");
    if (win && win.classList.contains("open")) closeNotepad();
    else openNotepad("", true);
  };

  function updateSourceHint() {
    const el = document.getElementById("np-src-label");
    if (!el) return;
    const ctx = pendingSource || getCurrentContext();
    el.textContent = `来源：${ctx.label}`;
  }

  function renderQuotePill() {
    const box = document.getElementById("np-quote-box");
    const txt = document.getElementById("np-quote-text");
    if (!box || !txt) return;
    if (pendingSelection) {
      txt.textContent = pendingSelection;
      box.style.display = "flex";
    } else {
      txt.textContent = "";
      box.style.display = "none";
    }
  }

  window.clearPendingQuote = function () {
    pendingSelection = "";
    renderQuotePill();
  };

  window.saveNoteFromComposer = function () {
    stopVoiceDictation();
    const ta = document.getElementById("np-input");
    const tagSel = document.getElementById("np-tag-select");
    const body = (ta ? ta.value : "").trim();
    const quote = (pendingSelection || "").trim();
    if (!body && !quote) {
      showNoteToast("请先输入笔记内容、语音口述或选中摘录文字");
      if (ta) ta.focus();
      return;
    }
    const notes = ensureNotesArray();
    const tag = tagSel ? tagSel.value : guessDefaultTag(quote);
    const ctx = pendingSource || getCurrentContext();
    const nowIso = new Date().toISOString();

    if (editingNoteId) {
      const target = notes.find(n => n.id === editingNoteId);
      if (target) {
        target.tag = tag;
        target.quote = quote;
        target.content = body;
        target.updatedAt = nowIso;
      }
      editingNoteId = null;
      const saveBtn = document.getElementById("np-save-btn");
      if (saveBtn) saveBtn.textContent = "💾 保存笔记";
      showNoteToast("✓ 笔记已更新");
    } else {
      notes.unshift({
        id: "note-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        time: nowIso,
        tag,
        quote,
        content: body,
        source: ctx.label,
        sourceView: ctx.view,
        sourceRef: ctx.refId,
        sourcePIdx: ctx.pIdx || 0
      });
      showNoteToast(`✓ 已加入笔记本（${tag}）`);
    }

    if (ta) ta.value = "";
    pendingSelection = "";
    pendingSource = getCurrentContext();
    renderQuotePill();
    updateSourceHint();
    saveState();
    updateNotesBadge();
    renderNotesList();
  };

  window.quickAddSelectionToNotes = function (quote) {
    const q = (quote || "").trim();
    if (!q) return;
    const notes = ensureNotesArray();
    const ctx = getCurrentContext();
    const tag = guessDefaultTag(q);
    notes.unshift({
      id: "note-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      time: new Date().toISOString(),
      tag,
      quote: q,
      content: "",
      source: ctx.label,
      sourceView: ctx.view,
      sourceRef: ctx.refId,
      sourcePIdx: ctx.pIdx || 0
    });
    saveState();
    updateNotesBadge();
    renderNotesList();
    showNoteToast(`📓 已摘录「${q.slice(0, 22)}${q.length > 22 ? "…" : ""}」到笔记本（可随时点 📓 补充中文解释）`);
  };

  window.editNoteById = function (id) {
    const notes = ensureNotesArray();
    const n = notes.find(x => x.id === id);
    if (!n) return;
    editingNoteId = id;
    pendingSelection = n.quote || "";
    pendingSource = { view: n.sourceView || "learn", refId: n.sourceRef || "", pIdx: n.sourcePIdx || 0, label: n.source || "学习桌面" };
    const ta = document.getElementById("np-input");
    const tagSel = document.getElementById("np-tag-select");
    const saveBtn = document.getElementById("np-save-btn");
    if (ta) ta.value = n.content || "";
    if (tagSel) tagSel.value = n.tag || "随手记";
    if (saveBtn) saveBtn.textContent = "✓ 保存修改";
    renderQuotePill();
    updateSourceHint();
    if (ta) ta.focus();
  };

  window.deleteNoteById = function (id) {
    state.notes = ensureNotesArray().filter(x => x.id !== id);
    if (editingNoteId === id) {
      editingNoteId = null;
      const saveBtn = document.getElementById("np-save-btn");
      if (saveBtn) saveBtn.textContent = "💾 保存笔记";
    }
    saveState();
    updateNotesBadge();
    renderNotesList();
  };

  window.jumpToNoteSource = function (id) {
    const n = ensureNotesArray().find(x => x.id === id);
    if (!n || !n.sourceView) return;
    if (typeof switchView === "function") switchView(n.sourceView);
    if (n.sourceView === "learn" && n.sourceRef && typeof selectLesson === "function") {
      selectLesson(n.sourceRef, "example", n.sourcePIdx || 0);
    } else if (n.sourceView === "exercises" && n.sourceRef && typeof selectExercise === "function") {
      selectExercise(Number(n.sourceRef));
    } else if (n.sourceView === "sample" && n.sourceRef !== "" && typeof selectSample === "function") {
      selectSample(Number(n.sourceRef));
    }
  };

  window.setNoteTagFilter = function (tag) {
    activeTagFilter = tag;
    renderNotesList();
  };

  window.copyAllNotesText = async function () {
    const notes = ensureNotesArray();
    if (!notes.length) {
      showNoteToast("笔记本目前为空");
      return;
    }
    const fmt = typeof formatLocalTime === "function" ? formatLocalTime : (t => t);
    const lines = ["# IS5312 随手学习笔记", ""];
    notes.forEach((n, idx) => {
      lines.push(`${idx + 1}. [${n.tag}] (${fmt(n.time)} · ${n.source || ""})`);
      if (n.quote) lines.push(`   摘录: ${n.quote}`);
      if (n.content) lines.push(`   备注: ${n.content}`);
    });
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showNoteToast(`📋 已复制全部 ${notes.length} 条笔记到剪贴板`);
    } catch (e) {
      showNoteToast("复制失败，可通过右上角「导出 AI 复盘报告」导出全部笔记");
    }
  };

  window.renderNotesList = function () {
    const listEl = document.getElementById("np-list");
    const filterEl = document.getElementById("np-filter-bar");
    const searchEl = document.getElementById("np-search");
    if (!listEl) return;

    const notes = ensureNotesArray();
    const tags = ["all", "单词生词", "语法要点", "易错提醒", "随手记"];
    if (filterEl) {
      filterEl.innerHTML = tags.map(t => {
        const cnt = t === "all" ? notes.length : notes.filter(n => n.tag === t).length;
        const lbl = t === "all" ? `全部 (${cnt})` : `${t} (${cnt})`;
        return `<button class="w98-btn sm np-chip ${activeTagFilter === t ? "active-depress" : ""}" onclick="setNoteTagFilter('${t}')">${escapeHtml(lbl)}</button>`;
      }).join("");
    }

    const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
    const filtered = notes.filter(n => {
      if (activeTagFilter !== "all" && n.tag !== activeTagFilter) return false;
      if (!q) return true;
      return (n.quote || "").toLowerCase().includes(q)
        || (n.content || "").toLowerCase().includes(q)
        || (n.source || "").toLowerCase().includes(q)
        || (n.tag || "").toLowerCase().includes(q);
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="np-empty">${notes.length
        ? "没有匹配筛选条件的笔记。"
        : "笔记本还是空的。<br>💡 <b>小技巧</b>：在页面任意位置<b>选中英文单词或句子 → 右键 → 添加到笔记本</b>，或点上方 <b>🎤 语音输入</b> 直接口述记录！"}</div>`;
      return;
    }

    const fmt = typeof formatLocalTime === "function" ? formatLocalTime : (t => t);
    listEl.innerHTML = filtered.map(n => `
      <div class="np-card">
        <div class="np-card-head">
          <span class="np-tag-pill tag-${escapeHtml(n.tag)}">${escapeHtml(n.tag)}</span>
          <span class="np-time">${escapeHtml(fmt(n.time))}</span>
          <div class="np-card-ops">
            <button class="w98-btn sm" onclick="editNoteById('${n.id}')" title="编辑或补充语音备注">✎</button>
            <button class="w98-btn sm" onclick="deleteNoteById('${n.id}')" title="删除此条">🗑️</button>
          </div>
        </div>
        ${n.quote ? `<div class="np-card-quote">“${escapeHtml(n.quote)}”</div>` : ""}
        ${n.content ? `<div class="np-card-body">${escapeHtml(n.content)}</div>` : `<div class="np-card-body muted">（待补充中文解释 — 点右上角 ✎ 可文字或语音补充）</div>`}
        ${n.source ? `<div class="np-card-src"><button class="np-src-link" onclick="jumpToNoteSource('${n.id}')">↗ ${escapeHtml(n.source)}</button></div>` : ""}
      </div>`).join("");
  };

  /* ==================== WEB SPEECH API VOICE DICTATION ==================== */
  function setVoiceUiState(listening, statusText = "") {
    isListening = listening;
    const btn = document.getElementById("np-voice-btn");
    const st = document.getElementById("np-voice-status");
    if (btn) {
      btn.classList.toggle("recording", listening);
      btn.textContent = listening ? "⏹ 停止录音" : "🎤 语音输入";
    }
    if (st) {
      st.textContent = statusText;
      st.style.display = statusText ? "block" : "none";
    }
  }

  window.stopVoiceDictation = function () {
    if (speechRec && isListening) {
      try { speechRec.stop(); } catch (e) {}
    }
    setVoiceUiState(false, "");
  };

  window.toggleVoiceDictation = function () {
    if (isListening) {
      stopVoiceDictation();
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setVoiceUiState(false, "⚠️ 当前浏览器不支持 Web Speech API 语音识别，建议使用桌面版 Chrome / Edge 打开。");
      return;
    }

    const ta = document.getElementById("np-input");
    const langSel = document.getElementById("np-voice-lang");
    speechBaseText = ta ? ta.value : "";
    if (speechBaseText && !/\s$/.test(speechBaseText)) speechBaseText += " ";
    speechFinalChunk = "";

    try {
      speechRec = new SR();
      speechRec.lang = langSel ? langSel.value : "zh-CN";
      speechRec.continuous = true;
      speechRec.interimResults = true;

      speechRec.onstart = () => {
        setVoiceUiState(true, `🎙️ 正在聆听（${speechRec.lang}）… 说完后点「停止录音」`);
      };

      speechRec.onresult = (event) => {
        let interim = "";
        let newlyFinal = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0] ? res[0].transcript : "";
          if (res.isFinal) newlyFinal += text;
          else interim += text;
        }
        if (newlyFinal) speechFinalChunk += newlyFinal;
        if (ta) {
          ta.value = speechBaseText + speechFinalChunk + interim;
          ta.scrollTop = ta.scrollHeight;
        }
        if (interim) {
          setVoiceUiState(true, `🎙️ 识别中：${interim}`);
        } else if (isListening) {
          setVoiceUiState(true, `🎙️ 正在聆听（${speechRec.lang}）…`);
        }
      };

      speechRec.onerror = (ev) => {
        const map = {
          "not-allowed": "⚠️ 未获得麦克风权限，请在浏览器地址栏左侧允许使用麦克风后重试。",
          "no-speech": "ℹ️ 没有检测到声音，请靠近麦克风再试一次。",
          "network": "⚠️ 浏览器语音识别需要联网连接语音服务，请检查网络。",
          "audio-capture": "⚠️ 未检测到可用麦克风设备。"
        };
        setVoiceUiState(false, map[ev.error] || `⚠️ 语音识别中断（${ev.error}）`);
      };

      speechRec.onend = () => {
        if (isListening) setVoiceUiState(false, "✓ 语音输入已写入文本框，可继续修改或点「保存笔记」");
      };

      speechRec.start();
    } catch (e) {
      setVoiceUiState(false, "⚠️ 无法启动语音识别：" + (e.message || e));
    }
  };

  /* ==================== RIGHT-CLICK CONTEXT MENU ON SELECTED TEXT ==================== */
  let ctxSelectedText = "";

  function hideCtxMenu() {
    const m = document.getElementById("note-ctx-menu");
    if (m) m.classList.remove("open");
  }

  function showCtxMenu(x, y, text) {
    const m = document.getElementById("note-ctx-menu");
    const preview = document.getElementById("ctx-sel-preview");
    if (!m) return;
    ctxSelectedText = text;
    if (preview) {
      const clean = text.replace(/\s+/g, " ").trim();
      preview.textContent = clean.length > 26 ? `“${clean.slice(0, 26)}…”` : `“${clean}”`;
    }
    m.classList.add("open");
    const mw = m.offsetWidth || 220;
    const mh = m.offsetHeight || 120;
    const left = Math.min(x, window.innerWidth - mw - 8);
    const top = Math.min(y, window.innerHeight - mh - 8);
    m.style.left = Math.max(6, left) + "px";
    m.style.top = Math.max(6, top) + "px";
  }

  function initContextMenu() {
    document.addEventListener("contextmenu", (e) => {
      // Do not hijack native context menu inside text editors or inside Notepad itself
      if (e.target.closest("textarea, input, #notepad-win")) {
        hideCtxMenu();
        return;
      }
      const sel = window.getSelection ? window.getSelection().toString().trim() : "";
      if (!sel) {
        hideCtxMenu();
        return;
      }
      e.preventDefault();
      showCtxMenu(e.clientX, e.clientY, sel);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#note-ctx-menu")) hideCtxMenu();
    });
    document.addEventListener("scroll", hideCtxMenu, true);

    const quickBtn = document.getElementById("ctx-quick-add");
    const editBtn = document.getElementById("ctx-add-with-note");
    const copyBtn = document.getElementById("ctx-copy-sel");

    if (quickBtn) quickBtn.addEventListener("click", () => {
      hideCtxMenu();
      quickAddSelectionToNotes(ctxSelectedText);
    });
    if (editBtn) editBtn.addEventListener("click", () => {
      hideCtxMenu();
      openNotepad(ctxSelectedText, true);
    });
    if (copyBtn) copyBtn.addEventListener("click", async () => {
      hideCtxMenu();
      try {
        await navigator.clipboard.writeText(ctxSelectedText);
        showNoteToast("📋 已复制选中文字");
      } catch (e) {}
    });
  }

  /* ==================== DRAGGABLE NOTEPAD WINDOW ==================== */
  function initNotepadDrag() {
    const win = document.getElementById("notepad-win");
    const bar = document.getElementById("np-titlebar");
    if (!win || !bar) return;

    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

    bar.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      dragging = true;
      const rect = win.getBoundingClientRect();
      win.style.right = "auto";
      win.style.bottom = "auto";
      win.style.left = rect.left + "px";
      win.style.top = rect.top + "px";
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      document.body.style.userSelect = "none";
    });

    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const maxL = window.innerWidth - 120;
      const maxT = window.innerHeight - 60;
      const nl = Math.max(0, Math.min(maxL, origLeft + (e.clientX - startX)));
      const nt = Math.max(0, Math.min(maxT, origTop + (e.clientY - startY)));
      win.style.left = nl + "px";
      win.style.top = nt + "px";
    });

    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      document.body.style.userSelect = "";
    });
  }

  /* ==================== BOOT ==================== */
  window.addEventListener("DOMContentLoaded", () => {
    initContextMenu();
    initNotepadDrag();
    updateNotesBadge();

    const ta = document.getElementById("np-input");
    if (ta) {
      ta.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          saveNoteFromComposer();
        }
      });
    }
    const searchEl = document.getElementById("np-search");
    if (searchEl) searchEl.addEventListener("input", renderNotesList);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const ctx = document.getElementById("note-ctx-menu");
        if (ctx && ctx.classList.contains("open")) {
          hideCtxMenu();
          e.stopImmediatePropagation();
          return;
        }
        const win = document.getElementById("notepad-win");
        if (win && win.classList.contains("open")) {
          closeNotepad();
          e.stopImmediatePropagation();
        }
      }
    }, true);
  });
})();
