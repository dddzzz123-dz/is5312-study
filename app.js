/* =====================================================================
   IS5312_Study_OS.exe — Classic Y2K Windows 98/2000 Learning Desktop
   Original Explorer + .CHM Manual + Bottom Python Shell Architecture
   ===================================================================== */

const STORAGE_KEY = "is5312_win2k_v5";

function defaultState() {
  return {
    passedLessons: {},
    passedPractices: {},
    passTimes: {},
    exDone: {},
    lessonDrafts: {},
    exDrafts: {},
    sampDrafts: {},
    mistakes: [],
    errorHistory: [],
    notes: [],
    runStats: { totalRuns: 0, totalErrors: 0, lastActive: "" },
    checklist: {},
    lastLessonId: "w1-1",
    lastExNum: 1,
    exLang: "bi",
    fontScale: 1,
    splitLayout: {},
    shownMilestones: {},
    seenGuide: false,
    seenExamDayNotice: "",
    darkMode: false
  };
}

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const loaded = raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
    // Clear cached :example drafts (only :practice drafts should persist; examples always load pristine)
    if ((loaded.exampleSchemaVer || 0) < 3) {
      if (loaded.lessonDrafts) {
        Object.keys(loaded.lessonDrafts).forEach(k => {
          if (k.endsWith(":example")) delete loaded.lessonDrafts[k];
        });
      }
      loaded.exampleSchemaVer = 3;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded)); } catch (e) {}
    }
    return loaded;
  } catch (e) {
    return defaultState();
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function formatLocalTime(isoOrDate, includeTz = false) {
  if (!isoOrDate) return "";
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (isNaN(d.getTime())) return String(isoOrDate);
  const pad = n => String(n).padStart(2, "0");
  const base = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  if (!includeTz) return base;
  const offMin = -d.getTimezoneOffset();
  const sign = offMin >= 0 ? "+" : "-";
  const hh = Math.floor(Math.abs(offMin) / 60);
  const mm = Math.abs(offMin) % 60;
  return `${base} (UTC${sign}${hh}${mm ? ":" + pad(mm) : ""})`;
}
function localFileStamp() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}`;
}
function flatLessons() {
  return COURSE_WEEKS.flatMap(w => w.lessons.map(l => ({ ...l, weekId: w.id, weekNum: w.num, weekTitle: w.title })));
}

/* ==================== WINDOW CHROME, TASKBAR & START MENU ==================== */
const VIEW_META = {
  learn:     { icon: "📁", title: "IS5312 系统学习 — C:\\IS5312\\Weeks_01-12" },
  exercises: { icon: "📝", title: "Some Exercises (37 题) — C:\\IS5312\\Exercises" },
  sample:    { icon: "🧪", title: "Final_Sample.exe — 期末机考官方样题 (Q1–Q4)" },
  resources: { icon: "📂", title: "Resources_Explorer.exe — 全套备考资料下载中心" },
  vocab:     { icon: "🗂️", title: "CARDFILE.EXE — 高频词汇索引卡" },
  mistakes:  { icon: "🩹", title: "Event_Viewer.exe — 错题日志" },
  prep:      { icon: "⚙️", title: "Exam_Setup.cpl — 考前准备与 Jupyter 上手" }
};

let activeView = "learn";

function switchView(view) {
  activeView = view;
  document.querySelectorAll(".tb-app").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  document.querySelectorAll(".app-pane").forEach(p => p.classList.toggle("active", p.id === "view-" + view));
  const m = VIEW_META[view] || VIEW_META.learn;
  document.getElementById("win-icon").textContent = m.icon;
  document.getElementById("win-title").textContent = m.title;

  if (view === "learn") renderLearnView();
  if (view === "exercises") renderExercisesView();
  if (view === "sample") renderSampleView();
  if (view === "resources") renderResourcesView();
  if (view === "vocab") renderVocab();
  if (view === "mistakes") renderMistakes();
  if (view === "prep") renderChecklist();
}

function toggleStartMenu() {
  const m = document.getElementById("start-menu");
  const b = document.getElementById("start-btn");
  const open = !m.classList.contains("open");
  m.classList.toggle("open", open);
  b.classList.toggle("open", open);
}
function closeStartMenu() {
  document.getElementById("start-menu").classList.remove("open");
  document.getElementById("start-btn").classList.remove("open");
}

function toggleProgressMenu() {
  const menu = document.getElementById("progress-dropdown");
  const btn = document.getElementById("progress-menu-btn");
  if (!menu || !btn) return;
  const open = !menu.classList.contains("open");
  if (open) {
    closeStartMenu();
    const r = btn.getBoundingClientRect();
    menu.style.top = `${Math.round(r.bottom + 2)}px`;
    menu.style.right = `${Math.max(4, Math.round(window.innerWidth - r.right))}px`;
  }
  menu.classList.toggle("open", open);
  btn.classList.toggle("open", open);
}
function closeProgressMenu() {
  const menu = document.getElementById("progress-dropdown");
  const btn = document.getElementById("progress-menu-btn");
  if (menu) menu.classList.remove("open");
  if (btn) btn.classList.remove("open");
}
function triggerImportJson() {
  const inp = document.getElementById("import-json-file");
  if (inp) inp.click();
}
function resetAllProgress() {
  if (confirm("确定清空本地全部学习进度、代码草稿与错题记录吗？（建议先导出 .json 备份）")) {
    const keepDark = !!state.darkMode;
    state = defaultState();
    state.seenGuide = true;
    state.darkMode = keepDark;
    saveState();
    activeLessonId = "w1-1";
    shellMode = "example";
    activeExNum = 1;
    applyFontScale(1, false);
    applyDarkMode(keepDark, false);
    applySplitLayouts();
    renderLearnView();
    renderExercisesView();
    renderSampleView();
    renderVocab();
    renderMistakes();
    renderChecklist();
    document.getElementById("win-status-msg").textContent = "已清空本地学习进度。";
  }
}

function setGlobalKernel(mode, text) {
  const el = document.getElementById("global-kernel-pill");
  if (!el) return;
  el.className = "sb-cell" + (mode === "ready" ? " ready" : mode === "busy" ? " busy" : "");
  el.textContent = text;
}

function updateTrayAndBadges() {
  document.getElementById("mistake-badge").textContent = state.mistakes.length;
  if (typeof updateNotesBadge === "function") updateNotesBadge();
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("tray-clock").textContent = `${hh}:${mm}`;

  const examDate = new Date("2026-12-04T19:00:00+08:00");
  const diff = examDate - now;
  const cd = document.getElementById("countdown-pill");
  if (diff > 0) {
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    cd.textContent = `⏰ 距考试 ${d}天${h}时`;
  } else {
    cd.textContent = "⏰ 12/04 考试日";
  }
}

/* ==================== PROGRAM 1: SYSTEMATIC LEARNING (W1-W13) ==================== */
let activeLessonId = state.lastLessonId || "w1-1";
let activePracticeIdx = 0;
let shellMode = "example"; // example | practice
let openWeeks = {};
let learnNB = null, exNB = null, sampNB = null;

function getLessonPractices(les) {
  const list = [Object.assign({ label: "语法上手" }, les.practice)];
  if (Array.isArray(les.extraPractices)) {
    les.extraPractices.forEach((ep) => {
      list.push(Object.assign({ label: ep.label || "场景实战" }, ep));
    });
  }
  return list;
}
function isPracticePassed(lesId, pIdx) {
  if (pIdx === 0 && state.passedLessons && state.passedLessons[lesId]) return true;
  return !!(state.passedPractices && state.passedPractices[`${lesId}:${pIdx}`]);
}
function practiceDraftKey(lesId, pIdx) {
  return pIdx === 0 ? `${lesId}:practice` : `${lesId}:practice:${pIdx}`;
}
function practiceMistakeKey(lesId, pIdx) {
  return pIdx === 0 ? lesId : `${lesId}-p${pIdx + 1}`;
}

function getLesson(id) {
  const all = flatLessons();
  return all.find(l => l.id === id) || all[0];
}

function selectLesson(id, mode = "example", pIdx = 0) {
  let cleanId = id;
  let targetPIdx = pIdx;
  const m = String(id || "").match(/^(.+)-p(\d+)$/);
  if (m) {
    cleanId = m[1];
    targetPIdx = Math.max(0, parseInt(m[2], 10) - 1);
  }
  activeLessonId = cleanId;
  const les = getLesson(cleanId);
  const plist = getLessonPractices(les);
  activePracticeIdx = Math.max(0, Math.min(targetPIdx, plist.length - 1));
  shellMode = mode;
  state.lastLessonId = les.id;
  saveState();
  openWeeks[les.weekId] = true;
  renderLearnView();
}

function splitExampleIntoCells(code) {
  const src = String(code || "").trim();
  if (!src) return [""];
  const lines = src.split("\n");
  const isBlockHeader = (ln) => /^#\s*(?:---|===)\s*块\s*\d+/.test(ln.trim());
  const isNumHeader = (ln) => /^#\s*\d+\)\s+/.test(ln.trim());
  let headerCheck = null;
  if (lines.filter(isBlockHeader).length >= 2) headerCheck = isBlockHeader;
  else if (lines.filter(isNumHeader).length >= 2) headerCheck = isNumHeader;
  if (!headerCheck) return [src];

  const blocks = [];
  let preamble = [];
  let current = null;
  for (const ln of lines) {
    if (headerCheck(ln)) {
      if (current) blocks.push(current.join("\n").trim());
      current = preamble.length ? preamble.concat([ln]) : [ln];
      preamble = [];
    } else if (current) {
      current.push(ln);
    } else {
      preamble.push(ln);
    }
  }
  if (current) blocks.push(current.join("\n").trim());
  const cleaned = blocks.filter(Boolean);
  return cleaned.length >= 2 ? cleaned : [src];
}

function scrollLearnDocTo(sectionId) {
  const doc = document.getElementById("learn-doc");
  const target = document.getElementById(sectionId);
  if (!doc || !target) return;
  const docRect = doc.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const topOffset = doc.scrollTop + (targetRect.top - docRect.top) - 8;
  doc.scrollTo({ top: Math.max(0, topOffset), behavior: "smooth" });
  target.classList.remove("doc-sec-flash");
  void target.offsetWidth;
  target.classList.add("doc-sec-flash");
}

function selectPracticeIdx(idx, focusEditor = false) {
  const les = getLesson(activeLessonId);
  const list = getLessonPractices(les);
  activePracticeIdx = Math.max(0, Math.min(idx, list.length - 1));
  shellMode = "practice";
  renderLearnDoc(true);
  syncLearnShell(focusEditor);
  scrollLearnDocTo("learn-practice-sec");
}

function setShellMode(mode, focusEditor = false, autoScroll = true) {
  shellMode = mode;
  syncLearnShell(focusEditor);
  if (autoScroll) {
    if (mode === "practice") scrollLearnDocTo("learn-practice-sec");
    else if (mode === "example") scrollLearnDocTo("learn-example-sec");
  }
}

function renderLearnView() {
  const les = getLesson(activeLessonId);
  activeLessonId = les.id;
  openWeeks[les.weekId] = true;
  document.getElementById("win-title").textContent = `IS5312 系统学习 — C:\\IS5312\\Week_${les.weekNum}\\${les.title}`;
  document.getElementById("learn-addr").textContent = `C:\\IS5312\\Week_${les.weekNum}\\${les.id}_${les.title}.ipynb`;
  renderSyllabusTree();
  renderLearnDoc();
  syncLearnShell();
  updateTrayAndBadges();
}

const PRIORITY_WEEKS = {
  w3: "If-else",
  w4: "Loops",
  w8: "OOP",
  w9: "NumPy",
  w10: "Pandas",
  w11: "Plot"
};

function starFolderSvg(isOpen) {
  const fill = isOpen ? "#FFE066" : "#F6C84C";
  return `<span class="star-folder-ico" title="Week 13 老师划重点模块"><svg viewBox="0 0 20 18" width="17" height="15" aria-hidden="true"><path d="M1 3.5h6.2l1.6 2H19v10.5H1z" fill="${fill}" stroke="#9A6700" stroke-width="1.3"/><path d="M10 6.2l1.35 2.75 3.05.45-2.2 2.15.52 3.02L10 13.15l-2.72 1.42.52-3.02-2.2-2.15 3.05-.45z" fill="#D93800" stroke="#7A1C00" stroke-width="0.6"/></svg></span>`;
}

function renderSyllabusTree() {
  const all = flatLessons();
  const passed = all.filter(l => state.passedLessons[l.id]).length;
  document.getElementById("learn-prog-text").textContent = `已通过 ${passed}/${all.length}`;

  const legendHtml = `<div class="tree-legend" title="Week 13 老师划重点：If-else / Loops / OOP / NumPy / Pandas / Matplotlib">${starFolderSvg(false)}<span>标星为期末重点模块（6 周）</span></div>`;

  document.getElementById("syllabus-tree").innerHTML = legendHtml + COURSE_WEEKS.map(w => {
    const isOpen = !!openWeeks[w.id];
    const wDone = w.lessons.filter(l => state.passedLessons[l.id]).length;
    const shortName = w.title.replace(/^Week\s+\d+\s*·\s*/, "");
    const prio = PRIORITY_WEEKS[w.id];
    const iconHtml = prio ? starFolderSvg(isOpen) : (isOpen ? "📂 " : "📁 ");
    return `
      <div class="wk-folder ${isOpen ? "open" : ""} ${prio ? "priority" : ""}">
        <button class="wk-folder-btn" onclick="openWeeks['${w.id}']=!openWeeks['${w.id}']; renderSyllabusTree();" title="${prio ? `期末重点：${prio}` : escapeHtml(w.title)}">
          <span style="display:inline-flex; align-items:center; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; min-width:0;">${iconHtml}<span style="overflow:hidden; text-overflow:ellipsis;">W${w.num} ${escapeHtml(shortName)}</span>${prio ? '<span class="prio-tag">重点</span>' : ""}</span>
          <span class="wk-folder-cnt">[${wDone}/${w.lessons.length}]</span>
        </button>
        <div class="wk-children">
          ${w.lessons.map(l => `
            <button class="tree-file-btn ${l.id === activeLessonId ? "active" : ""}" onclick="selectLesson('${l.id}', 'example')">
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">📄 ${escapeHtml(l.title)}</span>
              ${state.passedLessons[l.id] ? '<span class="ok-tag">[OK]</span>' : ""}
            </button>`).join("")}
        </div>
      </div>`;
  }).join("");
}

function formatConceptLine(raw) {
  let html = escapeHtml(String(raw || "").trim().replace(/^[•·\-]\s*/, ""));
  // Format inline backtick code spans and **bold** emphasis
  html = html.replace(/`([^`]+)`/g, '<code class="ck-code">$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  // Highlight leading short structured label (e.g., 导入： / 对象： / 返回： / 机制： / 注意：)
  html = html.replace(/^([^：<>]{1,8}：)/, '<span class="ck-lbl">$1</span>');
  return html;
}

function renderConceptBody(pText) {
  const lines = String(pText || "").split("\n").map(s => s.trim()).filter(Boolean);
  if (lines.length <= 1) {
    return `<p>${formatConceptLine(lines[0] || "")}</p>`;
  }
  return `<ul class="concept-ul">${lines.map(ln => `<li>${formatConceptLine(ln)}</li>`).join("")}</ul>`;
}

function conceptTagClass(tag) {
  const t = String(tag || "");
  if (/^(import|from)\s|sklearn|numpy|pandas|matplotlib|functools/i.test(t)) return "import";
  if (/内置|语法/.test(t)) return "builtin";
  return "meta";
}

function renderConceptCard(c) {
  const tagHtml = c.tag
    ? `<span class="concept-tag ${conceptTagClass(c.tag)}">${escapeHtml(c.tag)}</span>`
    : "";
  return `<div class="concept-box"><div class="concept-hdr"><span class="concept-title">■ ${escapeHtml(c.h)}</span>${tagHtml}</div>${renderConceptBody(c.p)}</div>`;
}

const CANONICAL_DATA_FILES = [
  { name: "CityAQIData.txt", delim: ",", delimLabel: "逗号 , 分隔", note: "第 0 行是表头，第 0 列是城市名，第 1–12 列是 1–12 月 AQI 数值" },
  { name: "names.txt", delim: ";", delimLabel: "分号 ; 分隔", note: "无表头，共 10 行 × 4 列人名（分号分隔）" },
  { name: "students_info.csv", delim: ",", delimLabel: "逗号 , 分隔", note: "含表头，学生基础信息表" },
  { name: "cake_sales.csv", delim: ",", delimLabel: "逗号 , 分隔", note: "含表头，蛋糕名称与销量" },
  { name: "GDP.csv", delim: ",", delimLabel: "逗号 , 分隔", note: "含表头，各国历年 GDP 数值" },
  { name: "Pokenom.csv", delim: ",", delimLabel: "逗号 , 分隔", note: "含表头（共 400+ 行），部分 LastBattleDate 为空、含 Coins=99999 异常记录" }
];

function detectReferencedDataFiles(combinedText) {
  if (typeof VIRTUAL_FILES === "undefined") return [];
  const txt = String(combinedText || "");
  return CANONICAL_DATA_FILES.filter(f => VIRTUAL_FILES[f.name] && txt.includes(f.name));
}

function renderDataFilePreviewBox(scopeId, combinedText) {
  const files = detectReferencedDataFiles(combinedText);
  if (!files.length) return "";
  const tabsHtml = files.length > 1
    ? `<div class="df-tabs">${files.map((f, i) => `<button class="w98-btn sm df-tab ${i === 0 ? "active-depress" : ""}" onclick="switchDataFileTab('${scopeId}', ${i})">📄 ${escapeHtml(f.name)}</button>`).join("")}</div>`
    : "";

  const panelsHtml = files.map((f, i) => {
    const raw = String(VIRTUAL_FILES[f.name] || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trimEnd();
    const lines = raw.split("\n");
    const maxPreview = 12;
    const isLong = lines.length > maxPreview;
    const previewLines = isLong ? lines.slice(0, maxPreview) : lines;
    const formatLines = (arr) => arr.map((ln, idx) =>
      `<span class="df-ln">${String(idx).padStart(2, " ")}</span> │ ${escapeHtml(ln)}`
    ).join("\n");
    const fullId = `${scopeId}-df-full-${i}`;
    const shortId = `${scopeId}-df-short-${i}`;
    return `
      <div class="df-panel" id="${scopeId}-df-p-${i}" style="${i === 0 ? "" : "display:none;"}">
        <div class="df-meta">
          <span><b>${escapeHtml(f.name)}</b> · 共 ${lines.length} 行 · ${escapeHtml(f.delimLabel)}（${escapeHtml(f.note)}）</span>
          ${isLong ? `<button class="w98-btn sm" onclick="toggleDataFileFull('${shortId}','${fullId}',this)">展开前 40 行</button>` : ""}
        </div>
        <pre class="df-pre" id="${shortId}">${formatLines(previewLines)}${isLong ? `\n<span class="df-more">...（仅预览前 ${maxPreview} 行，实际文件共 ${lines.length} 行）</span>` : ""}</pre>
        ${isLong ? `<pre class="df-pre" id="${fullId}" style="display:none;">${formatLines(lines.slice(0, 40))}${lines.length > 40 ? `\n<span class="df-more">...（显示前 40 行，实际文件共 ${lines.length} 行）</span>` : ""}</pre>` : ""}
      </div>`;
  }).join("");

  return `
    <div class="df-box" id="${scopeId}-df-box">
      <div class="df-hdr">
        <span>📄 本页涉及的数据文件原貌（左侧为 0-based 行号，可直接对照切片 <code>raw[0]</code> / <code>raw[1:]</code>）</span>
        ${tabsHtml}
      </div>
      ${panelsHtml}
    </div>`;
}

window.switchDataFileTab = function(scopeId, idx) {
  const box = document.getElementById(`${scopeId}-df-box`);
  if (!box) return;
  box.querySelectorAll(".df-tab").forEach((b, i) => b.classList.toggle("active-depress", i === idx));
  box.querySelectorAll(".df-panel").forEach((p, i) => { p.style.display = i === idx ? "" : "none"; });
};

window.toggleDataFileFull = function(shortId, fullId, btn) {
  const s = document.getElementById(shortId);
  const f = document.getElementById(fullId);
  if (!s || !f) return;
  const showFull = f.style.display === "none";
  s.style.display = showFull ? "none" : "";
  f.style.display = showFull ? "" : "none";
  if (btn) btn.textContent = showFull ? "收起预览" : "展开前 40 行";
};

function renderLearnDoc(preserveScroll = false) {
  const all = flatLessons();
  const idx = all.findIndex(l => l.id === activeLessonId);
  const les = all[idx] || all[0];

  document.getElementById("learn-prev-btn").disabled = idx <= 0;
  document.getElementById("learn-next-btn").disabled = idx >= all.length - 1;

  const practices = getLessonPractices(les);
  if (activePracticeIdx >= practices.length) activePracticeIdx = 0;
  const p = practices[activePracticeIdx];
  const passedCount = practices.filter((_, i) => isPracticePassed(les.id, i)).length;
  const doc = document.getElementById("learn-doc");
  const prevScroll = preserveScroll ? doc.scrollTop : 0;

  const pracTabsHtml = practices.length > 1
    ? `<div class="prac-tab-bar">${practices.map((pr, i) => {
        const done = isPracticePassed(les.id, i);
        const active = i === activePracticeIdx;
        return `<button class="w98-btn sm prac-tab ${active ? "active-depress" : ""} ${done ? "passed" : ""}" onclick="selectPracticeIdx(${i}, true)">${done ? "✓ " : ""}练习 ${i + 1} · ${escapeHtml(pr.label)}</button>`;
      }).join("")}</div>`
    : "";

  const nextPracBtn = activePracticeIdx < practices.length - 1
    ? `<button class="w98-btn sm" onclick="selectPracticeIdx(${activePracticeIdx + 1}, true)">下一练习 ▶</button>`
    : "";

  const sampleMap = {
    w8: [{ q: "Q1", label: "🧪 对应期末样题 Q1（OOP · 22%）" }],
    w9: [
      { q: "Q2", label: "🧪 对应期末样题 Q2（NumPy · 18%）" },
      { q: "Q3", label: "🧪 对应期末样题 Q3（读文件 · 20%）" }
    ],
    w10: [{ q: "Q4", label: "🧪 对应期末样题 Q4（Pandas+画图 · 40%）" }],
    w11: [{ q: "Q4", label: "🧪 对应期末样题 Q4（Pandas+画图 · 40%）" }]
  };
  const sampShortcutHtml = sampleMap[les.weekId]
    ? `<div class="samp-shortcut-bar"><span class="samp-sc-lbl">实战直达：</span>${sampleMap[les.weekId].map(s => `<button class="w98-btn sm" onclick="jumpToSampleQuestion('${s.q}')">${s.label}</button>`).join("")}</div>`
    : "";

  doc.innerHTML = `
    <div class="doc-title-bar">
      <h1>${escapeHtml(les.title)} ${state.passedLessons[les.id] ? '<span style="color:#007700; font-size:14px;">[✓ 已通过]</span>' : ""}</h1>
      <span class="doc-kicker">WEEK ${les.weekNum} · 第 ${idx + 1}/${all.length} 节</span>
    </div>
    ${sampShortcutHtml}

    <div class="doc-sec-h"><span>一、核心概念与语法</span></div>
    <div class="concept-list">
      ${les.concept.map(renderConceptCard).join("")}
    </div>
    <div class="code-paper">${escapeHtml(les.syntax)}</div>

    ${les.demo ? `<div class="win-demo-box"><div style="font-size:12px; font-weight:900; color:var(--win-navy); margin-bottom:5px;">🎬 交互演示</div><div id="lesson-demo-mount"></div></div>` : ""}

    ${renderDataFilePreviewBox("learn", [les.syntax, les.example, ...practices.map(x => (x.prompt || "") + "\n" + (x.solution || ""))].join("\n"))}

    <div class="doc-sec-h" id="learn-example-sec">
      <span>二、完整示例代码与逐行解析${splitExampleIntoCells(les.example).length > 1 ? `（下方已拆为 ${splitExampleIntoCells(les.example).length} 个可单独运行的 Jupyter 块）` : ""}</span>
      <button class="w98-btn sm" onclick="loadExampleAndRun()">${splitExampleIntoCells(les.example).length > 1 ? "▶ 在下方分块顺序运行全部" : "▶ 在下方 Jupyter 运行"}</button>
    </div>
    <div class="code-paper">${escapeHtml(les.example)}</div>
    <table class="walk-table">
      <tbody>
        ${les.walkthrough.map(w => `<tr><td class="wc">${escapeHtml(w.line)}</td><td>${escapeHtml(w.note)}</td></tr>`).join("")}
      </tbody>
    </table>

    <div class="doc-sec-h" id="learn-practice-sec">
      <span>三、本节编程练习（中英双语 · 共 ${practices.length} 题）</span>
      <span style="font-size:12px; font-weight:700;">已通过 ${passedCount}/${practices.length}</span>
    </div>
    ${pracTabsHtml}
    <div class="task-sticky">
      ${p.enPrompt ? `<div class="task-bi-lbl">🇬🇧 English Task${practices.length > 1 ? ` · Exercise ${activePracticeIdx + 1}/${practices.length} (${escapeHtml(p.label)})` : ""}</div><p class="task-en-p">${escapeHtml(p.enPrompt)}</p>` : ""}
      <div class="task-bi-lbl">🇨🇳 中文题意${isPracticePassed(les.id, activePracticeIdx) ? ' <span class="prac-done-badge">✓ 已通过</span>' : ""}</div>
      <p>${escapeHtml(p.prompt)}</p>
      <div class="task-actions">
        <button class="w98-btn sm accent" onclick="setShellMode('practice', true)">✎ 切到练习写代码</button>
        <button class="w98-btn sm primary" onclick="setShellMode('practice'); runLearnCode(true);">✓ 检查答案</button>
        ${p.hint ? `<button class="w98-btn sm" onclick="toggleLessonHint()">💡 思路提示</button>` : ""}
        <button class="w98-btn sm" onclick="toggleLessonSol()">显示 / 隐藏分步参考解法</button>
        ${nextPracBtn}
      </div>
      ${p.hint ? `<div id="lesson-hint-box" class="task-hint-box" style="display:none;">💡 提示：${escapeHtml(p.hint)}</div>` : ""}
    </div>
    <div id="lesson-sol-card" style="display:none; margin-top:8px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
        <b style="font-size:12.5px;">分步参考解法（按考试步骤分规范编写）：</b>
        <button class="w98-btn sm" onclick="loadLessonSolution()">载入下方编辑器</button>
      </div>
      <div class="code-paper">${escapeHtml(p.solution)}</div>
    </div>`;

  if (les.demo) mountEmbeddedDemo(les.demo, "lesson-demo-mount");
  doc.scrollTop = prevScroll;
}

function loadExampleAndRun() {
  setShellMode("example", false, false);
  if (!learnNB) return;
  if (learnNB.cells && learnNB.cells.length > 1) {
    learnNB.restartAndRunAll();
  } else {
    learnNB.runCell(0);
  }
}

function toggleLessonSol() {
  const el = document.getElementById("lesson-sol-card");
  if (el) el.style.display = el.style.display === "block" ? "none" : "block";
}
function toggleLessonHint() {
  const el = document.getElementById("lesson-hint-box");
  if (el) el.style.display = el.style.display === "block" ? "none" : "block";
}

function loadLessonSolution() {
  const les = getLesson(activeLessonId);
  const practices = getLessonPractices(les);
  const p = practices[activePracticeIdx] || practices[0];
  shellMode = "practice";
  state.lessonDrafts[practiceDraftKey(les.id, activePracticeIdx)] = p.solution;
  saveState();
  syncLearnShell(true);
}

function runLearnCode(doGrade) {
  if (!learnNB) return;
  if (doGrade) learnNB.submitForGrading();
  else learnNB.runCell(learnNB.selectedIdx);
}

function syncLearnShell(focusEditor = false) {
  if (!learnNB) return;
  const les = getLesson(activeLessonId);
  const practices = getLessonPractices(les);
  if (activePracticeIdx >= practices.length) activePracticeIdx = 0;
  const curPrac = practices[activePracticeIdx];
  const pIdxSnap = activePracticeIdx;
  const isPrac = shellMode === "practice";
  const key = isPrac ? practiceDraftKey(les.id, pIdxSnap) : `${les.id}:example`;
  const fallback = isPrac ? curPrac.starter : les.example;
  let saved = isPrac ? state.lessonDrafts[key] : undefined;
  if (isPrac && typeof saved === "string" && saved.includes("# TODO")) {
    delete state.lessonDrafts[key];
    saved = undefined;
  }
  const code = saved !== undefined ? saved : fallback;
  const fnameSuffix = isPrac ? (pIdxSnap === 0 ? "practice" : `practice_${pIdxSnap + 1}`) : "example";

  const exampleCells = !isPrac ? splitExampleIntoCells(code) : null;

  learnNB.load({
    filename: `Week_${les.weekNum}_${les.id}_${fnameSuffix}.ipynb`,
    nsKey: `learn_${les.id}_${shellMode}_${pIdxSnap}`,
    mode: shellMode,
    code,
    cells: exampleCells,
    testCode: isPrac ? curPrac.testCode : "",
    onModeSwitch: (m) => setShellMode(m, true, true),
    onReset: () => {
      if (isPrac) {
        delete state.lessonDrafts[key];
        saveState();
      }
      syncLearnShell(true);
    },
    onSave: (val) => {
      if (!isPrac) return; // Never persist edits/accidental drops into read-only example demos
      state.lessonDrafts[key] = val;
      saveState();
    },
    onAfterRun: (res, ranCode, isGrade) => {
      if (!state.runStats) state.runStats = { totalRuns: 0, totalErrors: 0, lastActive: "" };
      state.runStats.totalRuns++;
      state.runStats.lastActive = new Date().toISOString();
      const mKey = practiceMistakeKey(les.id, pIdxSnap);
      const itemTitle = pIdxSnap === 0 ? les.title : `${les.title}（练习 ${pIdxSnap + 1}）`;
      if (res.graded) {
        if (res.passed) {
          if (!state.passedPractices) state.passedPractices = {};
          if (!state.passTimes) state.passTimes = {};
          const nowIso = new Date().toISOString();
          state.passedPractices[`${les.id}:${pIdxSnap}`] = true;
          state.passTimes[`${les.id}:${pIdxSnap}`] = nowIso;
          if (pIdxSnap === 0) {
            state.passedLessons[les.id] = true;
            state.passTimes[les.id] = nowIso;
          }
          state.mistakes = state.mistakes.filter(m => m.lessonId !== mKey);
          saveState();
          renderSyllabusTree();
          renderLearnDoc(true);
          updateTrayAndBadges();
          checkModuleMilestonePrompt(les.weekId);
        } else {
          recordMistake(les, res.gradeMsg, ranCode, pIdxSnap);
          logErrorEvent({
            source: "系统学习(练习)", itemId: mKey, weekOrCat: `Week ${les.weekNum}`,
            title: itemTitle, errorType: "AssertionFail", reason: res.gradeMsg, rawError: res.gradeMsg, code: ranCode
          });
        }
      } else if (!res.ok) {
        if (isGrade) recordMistake(les, res.zhDiag || "代码运行报错", ranCode, pIdxSnap);
        logErrorEvent({
          source: isPrac ? "系统学习(练习)" : "系统学习(示例)", itemId: mKey, weekOrCat: `Week ${les.weekNum}`,
          title: itemTitle, errorType: extractPyErrType(res.error), reason: res.zhDiag || "运行报错", rawError: tailLines(res.error, 4), code: ranCode
        });
      }
      saveState();
    }
  });
  if (focusEditor) {
    const ta = document.getElementById("learn-jp-host-ta-0");
    if (ta) ta.focus();
  }
}

function extractPyErrType(errText) {
  const m = String(errText || "").match(/([A-Za-z]+Error|Exception)\b/g);
  return m && m.length ? m[m.length - 1] : "RuntimeError";
}

function tailLines(text, n = 4) {
  const ls = String(text || "").trim().splitlines ? String(text).trim().split(/\r?\n/) : String(text || "").trim().split(/\r?\n/);
  return ls.slice(-n).join("\n");
}

function recordMistake(les, reason, code = "", pIdx = 0) {
  const mKey = practiceMistakeKey(les.id, pIdx);
  const mTitle = pIdx === 0 ? les.title : `${les.title}（练习 ${pIdx + 1}）`;
  const existing = state.mistakes.find(m => m.lessonId === mKey);
  const nowStr = new Date().toISOString();
  if (existing) {
    existing.reason = reason;
    existing.code = code;
    existing.time = nowStr;
    existing.failCount = (existing.failCount || 1) + 1;
  } else {
    state.mistakes.push({
      lessonId: mKey,
      weekNum: les.weekNum,
      title: mTitle,
      reason,
      code,
      time: nowStr,
      failCount: 1
    });
  }
  saveState();
  updateTrayAndBadges();
}

function logErrorEvent(ev) {
  if (!state.errorHistory) state.errorHistory = [];
  if (!state.runStats) state.runStats = { totalRuns: 0, totalErrors: 0, lastActive: "" };
  state.runStats.totalErrors++;
  state.errorHistory.unshift({
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    time: new Date().toISOString(),
    ...ev
  });
  if (state.errorHistory.length > 150) state.errorHistory = state.errorHistory.slice(0, 150);
  saveState();
  updateTrayAndBadges();
}

/* ==================== PROGRAM 2: SOME EXERCISES (37 BILINGUAL) ==================== */
let activeExCat = "全部";
let activeExNum = state.lastExNum || 1;
let exRunCount = 0;

function filteredExercises() {
  if (activeExCat === "高频") return SOME_EXERCISES.filter(e => e.hot);
  if (activeExCat !== "全部") return SOME_EXERCISES.filter(e => e.cat === activeExCat);
  return SOME_EXERCISES;
}

function selectExercise(num) {
  activeExNum = num;
  state.lastExNum = num;
  saveState();
  exRunCount = 0;
  renderExercisesView();
}

function renderExercisesView() {
  const doneCnt = SOME_EXERCISES.filter(e => state.exDone[e.num]).length;
  document.getElementById("ex-prog-text").textContent = `已完成 ${doneCnt}/${SOME_EXERCISES.length}`;

  const cats = ["全部", "高频", ...new Set(SOME_EXERCISES.map(e => e.cat))];
  document.getElementById("ex-filter-chips").innerHTML = cats.map(c => {
    const label = c === "全部" ? "全部 37" : (c === "高频" ? "高频 17" : c.split(" ")[0]);
    return `<button class="w98-btn sm ${c === activeExCat ? "active-depress" : ""}" onclick="activeExCat='${c}'; renderExercisesView();" title="${escapeHtml(c)}">${escapeHtml(label)}</button>`;
  }).join("");

  const list = filteredExercises();
  if (!list.some(e => e.num === activeExNum) && list.length) activeExNum = list[0].num;

  document.getElementById("ex-sidebar-list").innerHTML = list.map(ex => `
    <button class="tree-file-btn ${ex.num === activeExNum ? "active" : ""}" onclick="selectExercise(${ex.num})">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
        <b>Ex${String(ex.num).padStart(2,"0")}</b> ${escapeHtml(ex.title)}${ex.hot ? '<span class="hot-mark">热</span>' : ""}
      </span>
      ${state.exDone[ex.num] ? '<span class="ok-tag">[OK]</span>' : ""}
    </button>`).join("");

  renderActiveExercise();
}

function renderActiveExercise() {
  const list = filteredExercises();
  const idx = list.findIndex(e => e.num === activeExNum);
  const ex = list[idx] || SOME_EXERCISES[0];

  document.getElementById("win-title").textContent = `Some Exercises — Ex ${ex.num}: ${ex.title}`;
  document.getElementById("ex-prev-btn").disabled = idx <= 0;
  document.getElementById("ex-next-btn").disabled = idx >= list.length - 1;

  const isDone = !!state.exDone[ex.num];
  const doneBtn = document.getElementById("ex-done-btn");
  doneBtn.textContent = isDone ? "☑ 已完成" : "☐ 标为已完成";
  doneBtn.classList.toggle("active-depress", isDone);

  document.querySelectorAll("#ex-lang-toggle button").forEach(b => b.classList.toggle("active-depress", b.dataset.lang === state.exLang));

  const showZh = state.exLang === "bi" || state.exLang === "zh";
  const showEn = state.exLang === "bi" || state.exLang === "en";

  const body = document.getElementById("ex-problem-body");
  body.innerHTML = `
    <div class="doc-title-bar">
      <h1>Ex ${ex.num} · ${escapeHtml(ex.title)}</h1>
      <span class="doc-kicker">${escapeHtml(ex.cat)}</span>
    </div>
    ${showEn ? `<div class="doc-sec-h"><span>🇬🇧 英文原题（Some Exercises）</span></div><div class="prompt-block en">${escapeHtml(ex.prompt)}</div>` : ""}
    ${showZh ? `<div class="doc-sec-h"><span>🇨🇳 中文题意</span></div><div class="prompt-block zh">${escapeHtml(ex.zhPrompt || ex.title)}</div>` : ""}
    <div class="collapse-bar">
      <span>👀 官方参考代码（先自己写，卡壳再展开）</span>
      <button class="w98-btn sm" id="ex-toggle-ref-btn" onclick="toggleExRef()">展开参考代码</button>
    </div>
    ${renderDataFilePreviewBox("ex", [ex.en, ex.zh, ex.code].join("\n"))}
    <div id="ex-ref-wrap" style="display:none;">
      <div class="ref-box-head">
        <span>参考思路：${escapeHtml(ex.tip)}</span>
        <button class="w98-btn sm" onclick="loadActiveExSolution()">▶ 载入下方 Jupyter 运行</button>
      </div>
      <div class="code-paper">${escapeHtml(ex.code)}</div>
    </div>`;
  body.scrollTop = 0;

  if (exNB) {
    let saved = state.exDrafts[ex.num];
    if (typeof saved === "string" && /^#\s*Ex\s*\d+\s*:/.test(saved)) {
      delete state.exDrafts[ex.num];
      saved = undefined;
    }
    const code = saved !== undefined ? saved : (ex.starter || "");
    exNB.load({
      filename: `Exercise_${ex.num}.ipynb`,
      nsKey: `ex_${ex.num}`,
      code,
      onSave: (val) => { state.exDrafts[ex.num] = val; saveState(); },
      onReset: () => { delete state.exDrafts[ex.num]; saveState(); renderActiveExercise(); },
      onAfterRun: (res, ranCode) => {
        if (!state.runStats) state.runStats = { totalRuns: 0, totalErrors: 0, lastActive: "" };
        state.runStats.totalRuns++;
        state.runStats.lastActive = new Date().toISOString();
        if (!res.ok) {
          logErrorEvent({
            source: "Some Exercises", itemId: `Ex ${ex.num}`, weekOrCat: ex.cat,
            title: ex.title, errorType: extractPyErrType(res.error),
            reason: res.zhDiag || "运行报错", rawError: tailLines(res.error, 4), code: ranCode
          });
        }
        saveState();
      }
    });
  }
}

function toggleExRef() {
  const wrap = document.getElementById("ex-ref-wrap");
  const btn = document.getElementById("ex-toggle-ref-btn");
  if (!wrap) return;
  const open = wrap.style.display !== "block";
  wrap.style.display = open ? "block" : "none";
  if (btn) btn.textContent = open ? "收起参考代码" : "展开参考代码";
}

function loadActiveExSolution() {
  const ex = SOME_EXERCISES.find(e => e.num === activeExNum);
  if (!ex || !exNB) return;
  state.exDrafts[ex.num] = ex.code;
  saveState();
  exNB.setFirstCellCode(ex.code);
  exNB.restartAndRunAll();
}

/* ==================== PROGRAM 2B: FINAL LAB TEST SAMPLE QUESTIONS (Q1-Q4) ==================== */
let activeSampleId = "Q1";

function jumpToSampleQuestion(qId) {
  closeMilestoneModal();
  activeSampleId = qId;
  switchView("sample");
}

function closeMilestoneModal() {
  const m = document.getElementById("milestone-modal");
  if (m) m.classList.remove("open");
}

function openMilestoneModal(cfg) {
  const m = document.getElementById("milestone-modal");
  if (!m) return;
  document.getElementById("ms-title").textContent = cfg.title;
  document.getElementById("ms-desc").innerHTML = cfg.descHtml;
  const acts = document.getElementById("ms-actions");
  acts.innerHTML = "";
  cfg.actions.forEach(a => {
    const btn = document.createElement("button");
    btn.className = "w98-btn" + (a.primary ? " primary" : a.accent ? " accent" : "");
    btn.textContent = a.label;
    btn.addEventListener("click", () => {
      closeMilestoneModal();
      if (a.onClick) a.onClick();
    });
    acts.appendChild(btn);
  });
  m.classList.add("open");
}

function checkModuleMilestonePrompt(weekId) {
  if (!state.shownMilestones) state.shownMilestones = {};
  const p = state.passedLessons || {};
  const doneW8 = p["w8-1"] && p["w8-2"] && p["w8-3"];
  const doneW9 = p["w9-1"] && p["w9-2"] && p["w9-3"];
  const doneW10 = p["w10-1"] && p["w10-2"];
  const doneW11 = !!p["w11-1"];

  if (weekId === "w8" && doneW8 && !state.shownMilestones.w8_q1) {
    state.shownMilestones.w8_q1 = true;
    saveState();
    openMilestoneModal({
      title: "🎉 Week 8 面向对象 OOP（3/3）已全部通关！",
      descHtml: "趁热打铁去实战对应的期末官方样题 <b>Q1（OOP 双类协作，占 22%）</b> 吗？点击下方按钮可直接跳转过去写代码。",
      actions: [
        { label: "🧪 马上去做样题 Q1（推荐）", primary: true, onClick: () => jumpToSampleQuestion("Q1") },
        { label: "▶ 继续学 W09 NumPy", onClick: () => selectLesson("w9-1", "example") },
        { label: "留在本页", onClick: null }
      ]
    });
    return;
  }

  if (weekId === "w9" && doneW9 && !state.shownMilestones.w9_q23) {
    state.shownMilestones.w9_q23 = true;
    saveState();
    openMilestoneModal({
      title: "🎉 Week 9 NumPy 矩阵分析（3/3）已全部通关！",
      descHtml: "本模块对应期末机考 <b>38%</b> 分值：<b>样题 Q2（评分矩阵，18%）</b> 与 <b>样题 Q3（读文件分析，20%）</b>。要不要现在直接去实战？",
      actions: [
        { label: "🧪 马上去做样题 Q2（18%）", primary: true, onClick: () => jumpToSampleQuestion("Q2") },
        { label: "🧪 直达样题 Q3（20%）", accent: true, onClick: () => jumpToSampleQuestion("Q3") },
        { label: "▶ 继续学 W10 Pandas", onClick: () => selectLesson("w10-1", "example") },
        { label: "留在本页", onClick: null }
      ]
    });
    return;
  }

  if ((weekId === "w10" || weekId === "w11") && doneW10 && doneW11 && !state.shownMilestones.w10_11_q4) {
    state.shownMilestones.w10_11_q4 = true;
    saveState();
    openMilestoneModal({
      title: "🎉 Week 10 Pandas + Week 11 画图已全部通关！",
      descHtml: "你已经掌握期末分值最高大题 <b>样题 Q4（Pokenom.csv + 柱状图，占 40%）</b> 的全部考点！要不要马上跳去实战 Q4？",
      actions: [
        { label: "🧪 马上去做样题 Q4（40%）", primary: true, onClick: () => jumpToSampleQuestion("Q4") },
        { label: "▶ 继续学 W12 Sklearn", onClick: () => selectLesson("w12-1", "example") },
        { label: "留在本页", onClick: null }
      ]
    });
    return;
  }

  if (weekId === "w10" && doneW10 && !doneW11 && !state.shownMilestones.w10_to_w11) {
    state.shownMilestones.w10_to_w11 = true;
    saveState();
    openMilestoneModal({
      title: "🎉 Week 10 Pandas（2/2）已全部通关！",
      descHtml: "期末 <b>样题 Q4（40%）</b> 包含 Pandas 清洗分析 + 1 张 Matplotlib 柱状图。建议先花 15 分钟通关 <b>W11 画图</b>，再整套攻克 Q4！",
      actions: [
        { label: "▶ 马上去学 W11 画图（1节）", primary: true, onClick: () => selectLesson("w11-1", "example") },
        { label: "🧪 先去看样题 Q4", onClick: () => jumpToSampleQuestion("Q4") },
        { label: "留在本页", onClick: null }
      ]
    });
  }
}

function selectSample(id) {
  activeSampleId = id;
  renderSampleView();
}

function toggleSampBlock(wrapId, btn, closedLbl, openLbl) {
  const w = document.getElementById(wrapId);
  if (!w) return;
  const open = w.style.display !== "block";
  w.style.display = open ? "block" : "none";
  if (btn) btn.textContent = open ? openLbl : closedLbl;
}

function loadActiveSampleSolution() {
  const q = FINAL_SAMPLE_QUESTIONS.find(x => x.id === activeSampleId);
  if (!q || !sampNB) return;
  if (!state.sampDrafts) state.sampDrafts = {};
  state.sampDrafts[q.id] = q.solution;
  saveState();
  sampNB.setFirstCellCode(q.solution);
  sampNB.restartAndRunAll();
}

function renderSampleSidebar() {
  const doneMap = state.sampleDone || {};
  const el = document.getElementById("sample-sidebar-list");
  if (!el) return;
  el.innerHTML = FINAL_SAMPLE_QUESTIONS.map(q => `
    <button class="tree-file-btn ${q.id === activeSampleId ? "active" : ""}" onclick="selectSample('${q.id}')">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
        <b>${q.id} (${q.weight})</b> ${escapeHtml(q.topic)}
      </span>
      ${doneMap[q.id] ? '<span class="ok-tag">[OK]</span>' : ""}
    </button>`).join("");
}

function renderSampleView() {
  renderSampleSidebar();

  const idx = FINAL_SAMPLE_QUESTIONS.findIndex(q => q.id === activeSampleId);
  const q = FINAL_SAMPLE_QUESTIONS[idx] || FINAL_SAMPLE_QUESTIONS[0];

  document.getElementById("win-title").textContent = `Final_Sample.exe — ${q.id} (${q.weight}) ${q.title}`;
  document.getElementById("samp-weight-box").textContent = `分值权重 ${q.weight}`;
  document.getElementById("samp-prev-btn").disabled = idx <= 0;
  document.getElementById("samp-next-btn").disabled = idx >= FINAL_SAMPLE_QUESTIONS.length - 1;

  const body = document.getElementById("sample-problem-body");
  body.innerHTML = `
    <div class="doc-title-bar">
      <h1>${q.id} (${q.weight}) · ${escapeHtml(q.title)}</h1>
      <span class="doc-kicker">IS5312 Final Lab Test — Official Sample Paper</span>
    </div>
    ${q.enHtml}
    ${renderDataFilePreviewBox("sample", [q.enHtml, q.starter, q.solution].join("\n"))}
    <div class="collapse-bar">
      <span>🇨🇳 中文翻译（需要时再展开对照）</span>
      <button class="w98-btn sm" onclick="toggleSampBlock('samp-zh-wrap', this, '展开中文翻译', '收起中文翻译')">展开中文翻译</button>
    </div>
    <div id="samp-zh-wrap" style="display:none;">
      ${q.zhHtml}
    </div>
    <div class="collapse-bar">
      <span>👀 官方参考代码（Solution to the sample questions.ipynb）</span>
      <button class="w98-btn sm" onclick="toggleSampBlock('samp-ref-wrap', this, '查看参考代码', '隐藏参考代码')">查看参考代码</button>
    </div>
    <div id="samp-ref-wrap" style="display:none;">
      <div class="ref-box-head">
        <span>建议先自己在下方 Jupyter 独立编写，再核对官方解法</span>
        <button class="w98-btn sm" onclick="loadActiveSampleSolution()">▶ 载入下方 Jupyter 运行</button>
      </div>
      <div class="code-paper">${escapeHtml(q.solution)}</div>
    </div>`;
  body.scrollTop = 0;

  if (!state.sampDrafts) state.sampDrafts = {};
  if (sampNB) {
    let saved = state.sampDrafts[q.id];
    if (typeof saved === "string" && (/^#\s*Q[1-4]\s*\(/.test(saved) || saved.includes("# TODO"))) {
      delete state.sampDrafts[q.id];
      saved = undefined;
    }
    const code = saved !== undefined ? saved : q.starter;
    sampNB.load({
      filename: `Final_Sample_${q.id}.ipynb`,
      nsKey: `sample_${q.id}`,
      code,
      testCode: q.testCode || "",
      expectedOutput: q.expectedOutput || "",
      expectedNote: q.expectedNote || "",
      isSample: true,
      onSave: (val) => { state.sampDrafts[q.id] = val; saveState(); },
      onReset: () => { delete state.sampDrafts[q.id]; saveState(); renderSampleView(); },
      onAfterRun: (res, ranCode) => {
        if (!state.runStats) state.runStats = { totalRuns: 0, totalErrors: 0, lastActive: "" };
        state.runStats.totalRuns++;
        state.runStats.lastActive = new Date().toISOString();
        if (res.graded && res.passed) {
          if (!state.sampleDone) state.sampleDone = {};
          state.sampleDone[q.id] = true;
          saveState();
          renderSampleSidebar();
        } else if (!res.ok) {
          logErrorEvent({
            source: "期末样题", itemId: q.id, weekOrCat: q.topic,
            title: q.title, errorType: extractPyErrType(res.error),
            reason: res.zhDiag || "运行报错", rawError: tailLines(res.error, 4), code: ranCode
          });
        }
        saveState();
      }
    });
  }
}

/* ==================== PROGRAM 2C: STUDY RESOURCES DOWNLOAD CENTER ==================== */
let activeResCat = "全部";

function renderResourcesView() {
  const cats = ["全部", ...new Set(STUDY_RESOURCES.map(r => r.cat))];
  document.getElementById("res-filters").innerHTML = cats.map(c => {
    const cnt = c === "全部" ? STUDY_RESOURCES.length : STUDY_RESOURCES.filter(r => r.cat === c).length;
    return `<button class="w98-btn sm ${c === activeResCat ? "active-depress" : ""}" onclick="activeResCat='${c}'; renderResourcesView();">${escapeHtml(c)} (${cnt})</button>`;
  }).join("");

  const list = activeResCat === "全部" ? STUDY_RESOURCES : STUDY_RESOURCES.filter(r => r.cat === activeResCat);
  document.getElementById("res-count-box").textContent = `显示 ${list.length} / ${STUDY_RESOURCES.length} 份资料`;

  const groups = [...new Set(list.map(r => r.cat))];
  document.getElementById("resources-list").innerHTML = groups.map(g => {
    const items = list.filter(r => r.cat === g);
    return `
      <div class="res-group-hdr">📂 ${escapeHtml(g)}（${items.length} 份）</div>
      <table class="ev-table">
        <thead><tr><th>类型</th><th>资料名称与说明</th><th>大小</th><th>操作</th></tr></thead>
        <tbody>
          ${items.map(r => {
            const canPreview = r.ext === "PDF" || r.ext === "HTML" || r.ext === "TXT";
            return `
              <tr>
                <td><span class="res-ext ${r.ext.toLowerCase()}">${escapeHtml(r.ext)}</span></td>
                <td>
                  <div><b>${escapeHtml(r.title)}</b>${r.hot ? '<span class="hot-mark">必看</span>' : ""}</div>
                  <div style="font-size:12px; color:#555;">${escapeHtml(r.desc)}</div>
                </td>
                <td style="font-family:var(--font-code); font-size:12px; white-space:nowrap;">${escapeHtml(r.size)}</td>
                <td style="white-space:nowrap;">
                  ${canPreview ? `<a class="w98-btn sm res-link-btn" href="${encodeURI(r.href)}" target="_blank">👁 预览</a> ` : ""}
                  <a class="w98-btn sm primary res-link-btn" style="color:#FFF;" href="${encodeURI(r.href)}" download="${escapeHtml(r.file)}">⬇ 下载</a>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>`;
  }).join("");
}

/* ==================== EMBEDDED DEMOS ==================== */
function mountEmbeddedDemo(kind, mountId) {
  if (kind === "slice") mountSliceDemo(mountId);
  if (kind === "dict") mountDictDemo(mountId);
  if (kind === "axis") mountAxisDemo(mountId);
  if (kind === "pandas") mountPandasDemo(mountId);
  if (kind === "enfilter") mountEnFilterDemo(mountId);
}

function mountSliceDemo(mountId) {
  const el = document.getElementById(mountId);
  const word = "PYTHON";
  const presets = [
    { label: "s[1:4]", s: 1, e: 4, note: "含 1,2,3，不含右边界 4" },
    { label: "s[:3]", s: 0, e: 3, note: "前 3 个字符" },
    { label: "s[3:]", s: 3, e: 6, note: "索引 3 到末尾" },
    { label: "s[-1]", s: 5, e: 6, note: "倒数第 1 个" }
  ];
  window._drawSlice = (i) => {
    const p = presets[i];
    el.innerHTML = `
      <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:5px;">
        ${presets.map((pr, idx) => `<button class="w98-btn sm ${idx===i?'active-depress':''}" onclick="window._drawSlice(${idx})">${pr.label}</button>`).join("")}
        <span style="font-size:12px; font-weight:700; margin-left:6px; color:#000080;">${p.note} → "${word.slice(p.s, p.e)}"</span>
      </div>
      <div class="slice-strip">
        ${word.split("").map((ch, idx) => `
          <div class="slice-cell ${idx>=p.s && idx<p.e ? "picked" : ""}">
            <div class="idx-pos">${idx}</div>
            <div class="ch-val">${ch}</div>
            <div class="idx-neg">${idx - word.length}</div>
          </div>`).join("")}
      </div>`;
  };
  window._drawSlice(0);
}

function mountDictDemo(mountId) {
  const el = document.getElementById(mountId);
  const words = ["cat", "dog", "cat", "bird", "cat", "dog"];
  window._drawDict = (step) => {
    const counts = {};
    for (let i = 0; i < step; i++) counts[words[i]] = (counts[words[i]] || 0) + 1;
    const dictStr = "{ " + Object.entries(counts).map(([k, v]) => `"${k}": ${v}`).join(", ") + " }";
    el.innerHTML = `
      <div style="display:flex; gap:5px; margin-bottom:6px; align-items:center;">
        <button class="w98-btn sm primary" onclick="window._drawDict(${Math.min(words.length, step+1)})">▶ 下一步 (${step}/${words.length})</button>
        <button class="w98-btn sm" onclick="window._drawDict(0)">↺ 重置</button>
        <span style="font-family:var(--font-code); font-size:12px;">${words.map((w, i) => i===step-1 ? `[${w}]` : w).join(" ")}</span>
      </div>
      <div class="dos-mini">counts = ${dictStr}</div>`;
  };
  window._drawDict(0);
}

function mountAxisDemo(mountId) {
  const el = document.getElementById(mountId);
  const grid = [[4, 3, 5, 2], [3, 4, 3, 2], [5, 4, 4, 5]];
  const colM = [0,1,2,3].map(c => ((grid[0][c]+grid[1][c]+grid[2][c])/3).toFixed(1));
  const rowM = grid.map(r => (r.reduce((a,b)=>a+b,0)/4).toFixed(1));
  window._drawAxis = (mode) => {
    el.innerHTML = `
      <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:5px;">
        <button class="w98-btn sm ${mode==='raw'?'active-depress':''}" onclick="window._drawAxis('raw')">原矩阵 A</button>
        <button class="w98-btn sm ${mode==='col'?'active-depress':''}" onclick="window._drawAxis('col')">↓ axis=0 (每列)</button>
        <button class="w98-btn sm ${mode==='row'?'active-depress':''}" onclick="window._drawAxis('row')">→ axis=1 (每行)</button>
        <button class="w98-btn sm ${mode==='where'?'active-depress':''}" onclick="window._drawAxis('where')">np.where(>=列均,100,0)</button>
      </div>
      <table class="mini-tbl">
        <thead><tr><th>评委\\作品</th><th>P1</th><th>P2</th><th>P3</th><th>P4</th>${mode==='row'?'<th>行均值</th>':''}</tr></thead>
        <tbody>
          ${grid.map((row, ri) => `<tr>
            <th>Ann ${ri+1}</th>
            ${row.map((v, ci) => {
              let cls = "", txt = v;
              if (mode === "col") cls = "hl-col";
              if (mode === "row") cls = "hl-row";
              if (mode === "where") { const ok = v >= parseFloat(colM[ci]); cls = ok ? "hl-100" : "hl-0"; txt = ok ? "100" : "0"; }
              return `<td class="${cls}">${txt}</td>`;
            }).join("")}
            ${mode==='row'?`<td class="res-cell">${rowM[ri]}</td>`:""}
          </tr>`).join("")}
          ${mode==='col'||mode==='where'?`<tr><th>列均值</th>${colM.map(m=>`<td class="res-cell">${m}</td>`).join("")}</tr>`:""}
        </tbody>
      </table>`;
  };
  window._drawAxis("col");
}

function mountPandasDemo(mountId) {
  const el = document.getElementById(mountId);
  const steps = ["0.原表", "1.fillna", "2.删99999", "3.WinRate", "4.筛Gift==1"];
  const rows = [
    { id: 193, coins: 6172, b: 856, dt: "2024-05", wr: "0.26", g: 0 },
    { id: 480, coins: 4756, b: 569, dt: "NaN",     wr: "0.70", g: 1 },
    { id: 234, coins: 0,    b: 0,   dt: "NaN",     wr: "0.00", g: 3 },
    { id: 189, coins: 99999,b: 999, dt: "2024-01", wr: "1.00", g: 0 }
  ];
  window._drawPd = (s) => {
    el.innerHTML = `
      <div style="display:flex; gap:4px; flex-wrap:wrap; margin-bottom:5px;">
        ${steps.map((t, i) => `<button class="w98-btn sm ${i===s?'active-depress':''}" onclick="window._drawPd(${i})">${t}</button>`).join("")}
      </div>
      <table class="mini-tbl">
        <thead><tr><th>ID</th><th>Coins</th><th>Battles</th><th>Date</th>${s>=3?'<th>WinRate</th>':''}${s>=4?'<th>Gift</th>':''}</tr></thead>
        <tbody>
          ${rows.map(r => {
            if (r.coins === 99999 && s >= 3) return "";
            if (s === 4 && r.g !== 1) return "";
            const rCls = (r.coins === 99999 && s === 2) ? "row-del" : (s === 4 ? "row-pick" : "");
            const dt = (r.dt === "NaN" && s >= 1) ? "Inactive" : r.dt;
            return `<tr class="${rCls}">
              <td>${r.id}</td><td>${r.coins}</td><td>${r.b}</td>
              <td class="${r.dt==='NaN'&&s===1?'cell-new':''}">${dt}</td>
              ${s>=3?`<td class="${s===3?'cell-new':''}">${r.wr}</td>`:""}
              ${s>=4?`<td class="cell-new">${r.g}</td>`:""}
            </tr>`;
          }).join("")}
        </tbody>
      </table>`;
  };
  window._drawPd(0);
}

function mountEnFilterDemo(mountId) {
  const el = document.getElementById(mountId);
  el.innerHTML = `
    <div style="margin-bottom:6px;">
      <button class="w98-btn sm" onclick="document.getElementById('inline-en-box').classList.toggle('filtered')">一键过滤 / 恢复英文背景句</button>
    </div>
    <div class="en-filter-box filtered" id="inline-en-box">
      <span class="en-filler">Analyze the AQI of multiple cities using </span>
      <span class="en-key">NumPy<span class="zh-pop">np</span></span><span class="en-filler">. Load </span>
      <span class="en-key">CityAQIData.txt<span class="zh-pop">文件名</span></span><span class="en-filler">. Find cities </span>
      <span class="en-key">consistently below 50<span class="zh-pop">全部&lt;50</span></span><span class="en-filler"> for </span>
      <span class="en-key">June, July, August<span class="zh-pop">索引5,6,7</span></span><span class="en-filler">, compare </span>
      <span class="en-key">first half vs second half<span class="zh-pop">[:,:6] vs [:,6:]</span></span><span class="en-filler">.</span>
    </div>`;
}

/* ==================== PROGRAM 3: CARDFILE.EXE (VOCAB) ==================== */
let activeVocabCat = "全部";
let vocabAllFlipped = false;

const CF_COLORS = {
  "题干高频动词": "#800000",
  "基础语法词": "#806000",
  "函数与容器": "#4B0082",
  "OOP 术语": "#000080",
  "NumPy 术语": "#006666",
  "Pandas & 画图": "#006633"
};

function renderVocab() {
  const cats = ["全部", ...new Set(VOCAB_CARDS.map(c => c.cat))];
  document.getElementById("vocab-filters").innerHTML = cats.map(c =>
    `<button class="w98-btn sm ${c===activeVocabCat?'active-depress':''}" onclick="activeVocabCat='${c}'; renderVocab();">${escapeHtml(c)}</button>`
  ).join("");

  document.getElementById("vocab-flip-all-btn").textContent = vocabAllFlipped ? "全部合上" : "全部展开";
  const list = activeVocabCat === "全部" ? VOCAB_CARDS : VOCAB_CARDS.filter(c => c.cat === activeVocabCat);

  document.getElementById("vocab-grid").innerHTML = list.map(c => {
    const col = CF_COLORS[c.cat] || "#000080";
    return `
      <div class="cf-card ${vocabAllFlipped ? "flipped" : ""}" style="--cf-color:${col};" onclick="this.classList.toggle('flipped')">
        <div class="cf-head">
          <span>🗂️ ${escapeHtml(c.cat)}</span>
          <span>[点击翻看]</span>
        </div>
        <div class="cf-body">
          <div class="cf-en">${escapeHtml(c.en)}</div>
          <div class="cf-back">
            <div class="cf-zh">${escapeHtml(c.zh)}</div>
            <div class="cf-code">${escapeHtml(c.code)}</div>
          </div>
        </div>
      </div>`;
  }).join("");
}

/* ==================== PROGRAM 4: EVENT VIEWER (MISTAKES + ERROR LOG + AI EXPORT) ==================== */
let evActiveTab = "mistakes"; // mistakes | errors

function renderMistakes() {
  const errHist = state.errorHistory || [];
  document.getElementById("ev-m-cnt").textContent = state.mistakes.length;
  document.getElementById("ev-e-cnt").textContent = errHist.length;
  document.getElementById("ev-tab-mistakes").classList.toggle("active-depress", evActiveTab === "mistakes");
  document.getElementById("ev-tab-errors").classList.toggle("active-depress", evActiveTab === "errors");

  const box = document.getElementById("mistakes-list");
  if (evActiveTab === "mistakes") {
    if (!state.mistakes.length) {
      box.innerHTML = `<div class="task-sticky" style="margin:6px;">
        ✅ 当前待重做错题为空。在「系统学习」练习检查未通过的题目会自动记入这里；点击上方 <b>📋 复制给 AI 复盘</b> 或 <b>💾 导出复盘报告 (.md)</b> 可随时把完整进度和报错记录交给 AI 帮你规划复习！
      </div>`;
      return;
    }
    box.innerHTML = `
      <table class="ev-table">
        <thead><tr><th>状态</th><th>周次</th><th>课程章节</th><th>失败次数</th><th>最近未通过原因</th><th>操作</th></tr></thead>
        <tbody>
          ${state.mistakes.map((m, i) => `
            <tr>
              <td style="color:#CC0000; font-weight:900;">✖ FAIL</td>
              <td>Week ${escapeHtml(m.weekNum)}</td>
              <td><b>${escapeHtml(m.title)}</b></td>
              <td>${m.failCount || 1} 次</td>
              <td>${escapeHtml(m.reason)}</td>
              <td style="white-space:nowrap;">
                <button class="w98-btn sm accent" onclick="switchView('learn'); selectLesson('${m.lessonId}', 'practice');">打开重做</button>
                <button class="w98-btn sm" onclick="state.mistakes.splice(${i},1); saveState(); updateTrayAndBadges(); renderMistakes();">已解决</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  } else {
    if (!errHist.length) {
      box.innerHTML = `<div class="task-sticky" style="margin:6px;">
        📋 暂无运行报错记录。你在「系统学习」和「Some Exercises」里每次运行报错或判题失败，都会自动保存报错类型、原因与当时写的代码快照，方便导出给 AI 深度复盘！
      </div>`;
      return;
    }
    box.innerHTML = `
      <table class="ev-table">
        <thead><tr><th>时间</th><th>来源</th><th>题号/章节</th><th>报错类型</th><th>诊断与详情</th><th>代码快照</th></tr></thead>
        <tbody>
          ${errHist.map((ev, idx) => `
            <tr>
              <td style="font-family:var(--font-code); font-size:11.5px; white-space:nowrap;">${escapeHtml(formatLocalTime(ev.time))}</td>
              <td>${escapeHtml(ev.source)}</td>
              <td><b>${escapeHtml(ev.itemId)}</b> · ${escapeHtml(ev.title)}</td>
              <td style="color:#CC0000; font-family:var(--font-code); font-weight:800;">${escapeHtml(ev.errorType)}</td>
              <td>${escapeHtml(ev.reason)}</td>
              <td>
                <button class="w98-btn sm" onclick="const r=document.getElementById('ev-code-${idx}'); r.style.display=r.style.display==='table-row'?'none':'table-row';">查看代码</button>
              </td>
            </tr>
            <tr id="ev-code-${idx}" style="display:none; background:#F8F8F8;">
              <td colspan="6">
                <div style="font-size:11.5px; color:#800000; font-family:var(--font-code); margin-bottom:4px; white-space:pre-wrap;">${escapeHtml(ev.rawError || "")}</div>
                <div class="code-paper" style="margin:0;">${escapeHtml(ev.code || "(空)")}</div>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }
}

/* ==================== AI STUDY COACH EXPORT & BACKUP ==================== */
function buildAiReviewPayload() {
  const allLes = flatLessons();
  const passedIds = Object.keys(state.passedLessons || {}).filter(k => state.passedLessons[k]);
  const exDoneNums = Object.keys(state.exDone || {}).filter(k => state.exDone[k]).map(Number).sort((a,b) => a - b);
  const ckDone = EXAM_CHECKLIST.filter(c => state.checklist && state.checklist[c.id]).length;

  const weekSummary = COURSE_WEEKS.map(w => {
    const pt = state.passTimes || {};
    const done = w.lessons.filter(l => state.passedLessons[l.id]).map(l => {
      const t = pt[l.id] || pt[`${l.id}:0`];
      return t ? `${l.title} (${formatLocalTime(t)})` : l.title;
    });
    const todo = w.lessons.filter(l => !state.passedLessons[l.id]).map(l => l.title);
    return { week: `Week ${w.num}`, title: w.title, passed: done.length, total: w.lessons.length, doneLessons: done, remainingLessons: todo };
  });

  const errCounts = {};
  (state.errorHistory || []).forEach(e => {
    errCounts[e.errorType] = (errCounts[e.errorType] || 0) + 1;
  });

  return {
    exportedAt: new Date().toISOString(),
    course: "IS5312 Analytical Programming with Python (CityU Final: 2026-12-04 19:00)",
    summary: {
      systematicLessonsPassed: `${passedIds.length}/${allLes.length}`,
      someExercisesCompleted: `${exDoneNums.length}/${SOME_EXERCISES.length}`,
      examChecklistCompleted: `${ckDone}/${EXAM_CHECKLIST.length}`,
      pendingMistakesCount: (state.mistakes || []).length,
      studyNotesCount: (state.notes || []).length,
      totalCodeRuns: (state.runStats && state.runStats.totalRuns) || 0,
      totalLoggedErrors: (state.errorHistory || []).length,
      errorTypeFrequency: errCounts
    },
    weekByWeekProgress: weekSummary,
    completedSomeExercises: exDoneNums,
    pendingMistakes: state.mistakes || [],
    studyNotes: state.notes || [],
    recentErrorHistory: (state.errorHistory || []).slice(0, 40),
    rawStateForBackup: state
  };
}

function buildAiReviewMarkdown() {
  const data = buildAiReviewPayload();
  const s = data.summary;
  const lines = [];
  lines.push("# IS5312 学习进度与错题复盘报告（供 AI Agent 分析与规划）");
  lines.push("");
  lines.push("> **给 AI 教练的指令**：请根据下面我的真实学习进度、各周完成情况、待重做错题、Python 运行报错记录以及我随手记下的笔记与生词摘录，帮我：");
  lines.push("> 1. 总结我目前最薄弱的 3 个知识点和高频犯错习惯；");
  lines.push("> 2. 针对我的错题、报错代码和笔记里的英文生词/疑问给出清晰解释与巩固例题；");
  lines.push("> 3. 结合 2026 年 12 月 4 日 19:00 的期末机考（Q1 OOP 22% / Q2 NumPy 18% / Q3 NumPy读文件 20% / Q4 Pandas+画图 40%），帮我排一份接下来每天的具体复习计划。");
  lines.push("");
  lines.push(`- **导出时间**：${formatLocalTime(data.exportedAt, true)}`);
  lines.push(`- **系统学习（W1–W12）**：已通过 **${s.systematicLessonsPassed}** 节`);
  lines.push(`- **Some Exercises（37 题）**：已完成 **${s.someExercisesCompleted}** 题`);
  lines.push(`- **考前准备清单**：已完成 **${s.examChecklistCompleted}** 项`);
  lines.push(`- **累计运行代码**：${s.totalCodeRuns} 次 ｜ **累计记录报错**：${s.totalLoggedErrors} 次 ｜ **当前待重做错题**：${s.pendingMistakesCount} 道 ｜ **随手笔记**：${s.studyNotesCount || 0} 条`);
  lines.push("");
  lines.push("## 一、各周掌握进度（Week 01 – Week 12）");
  data.weekByWeekProgress.forEach(w => {
    const status = w.passed === w.total ? "✅ 已全部通过" : (w.passed === 0 ? "⬜ 尚未开始" : "🟡 进行中");
    lines.push(`- **${w.title}** (${w.passed}/${w.total}) ${status}`);
    if (w.doneLessons.some(x => x.includes("("))) {
      lines.push(`  - 已完成：${w.doneLessons.join("、")}`);
    }
    if (w.remainingLessons.length) {
      lines.push(`  - 未完成：${w.remainingLessons.join("、")}`);
    }
  });
  lines.push("");
  lines.push("## 二、当前待重做错题本");
  if (!data.pendingMistakes.length) {
    lines.push("- 目前没有未解决的判题错题。");
  } else {
    data.pendingMistakes.forEach((m, i) => {
      const mTime = m.time ? ` ｜ 最近尝试：${formatLocalTime(m.time)}` : "";
      lines.push(`### ${i + 1}. [Week ${m.weekNum}] ${m.title}（失败 ${m.failCount || 1} 次${mTime}）`);
      lines.push(`- **未通过原因**：${m.reason}`);
      if (m.code) {
        lines.push("- **当时提交的代码**：");
        lines.push("```python");
        lines.push(m.code.trim());
        lines.push("```");
      }
    });
  }
  lines.push("");
  lines.push("## 三、报错类型统计与最近报错记录");
  const freqEntries = Object.entries(s.errorTypeFrequency).sort((a, b) => b[1] - a[1]);
  if (!freqEntries.length) {
    lines.push("- 暂无运行报错记录。");
  } else {
    lines.push("- **错误类型分布**：" + freqEntries.map(([k, v]) => `\`${k}\` (${v}次)`).join("，"));
    lines.push("");
    data.recentErrorHistory.slice(0, 20).forEach((ev, idx) => {
      lines.push(`#### 报错 #${idx + 1} · [${ev.source}] ${ev.itemId} ${ev.title} — \`${ev.errorType}\` (${formatLocalTime(ev.time)})`);
      lines.push(`- **诊断**：${ev.reason}`);
      if (ev.rawError) lines.push(`- **报错输出**：\`${ev.rawError.replace(/\n/g, " | ")}\``);
      if (ev.code) {
        lines.push("```python");
        lines.push(ev.code.trim());
        lines.push("```");
      }
    });
  }
  lines.push("");
  lines.push(`## 四、我的随手笔记与生词摘录（共 ${(data.studyNotes || []).length} 条）`);
  if (!data.studyNotes || !data.studyNotes.length) {
    lines.push("- 暂无随手笔记（选中网页文字后右键即可添加到笔记本，支持语音输入）。");
  } else {
    data.studyNotes.forEach((n, idx) => {
      const src = n.source ? ` · ${n.source}` : "";
      lines.push(`- **#${idx + 1} [${n.tag || "随手记"}]** (${formatLocalTime(n.time)}${src})`);
      if (n.quote) lines.push(`  - 摘录：\`${n.quote.replace(/\s+/g, " ").trim()}\``);
      if (n.content) lines.push(`  - 备注：${n.content.replace(/\n+/g, " / ").trim()}`);
    });
  }
  return lines.join("\n");
}

function downloadTextFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportMarkdownReport() {
  const stamp = localFileStamp();
  const md = buildAiReviewMarkdown();
  downloadTextFile(`IS5312_AI_Review_Report_${stamp}.md`, md, "text/markdown;charset=utf-8");
  document.getElementById("win-status-msg").textContent = `已导出 AI 复盘报告：IS5312_AI_Review_Report_${stamp}.md`;
}

function exportJsonBackup() {
  const stamp = localFileStamp();
  const payload = buildAiReviewPayload();
  const fname = `IS5312_Progress_Backup_${stamp}.json`;
  downloadTextFile(fname, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  document.getElementById("win-status-msg").textContent = `✓ 已导出进度备份：${fname}（换电脑后点「加载进度文件」即可恢复）`;
}

function copyAiReport(btn) {
  const md = buildAiReviewMarkdown();
  const done = () => {
    const old = btn.textContent;
    btn.textContent = "✓ 已复制，直接粘贴给 AI！";
    document.getElementById("win-status-msg").textContent = "已将完整学习进度与错题报告复制到剪贴板！";
    setTimeout(() => { btn.textContent = old; }, 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(md).then(done).catch(() => fallbackCopy(md, done));
  } else {
    fallbackCopy(md, done);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  cb();
}

function importJsonBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const nextState = parsed && parsed.rawStateForBackup ? parsed.rawStateForBackup : parsed;
      const valid = nextState && typeof nextState === "object" && (
        "passedLessons" in nextState || "exDone" in nextState || "lessonDrafts" in nextState || "mistakes" in nextState
      );
      if (!valid) throw new Error("文件格式不匹配");
      state = Object.assign(defaultState(), nextState);
      saveState();
      activeLessonId = state.lastLessonId || "w1-1";
      activeExNum = state.lastExNum || 1;
      applyFontScale(state.fontScale || 1, false);
      applyDarkMode(!!state.darkMode, false);
      applySplitLayouts();
      updateTrayAndBadges();
      renderLearnView();
      renderExercisesView();
      renderSampleView();
      renderMistakes();
      renderChecklist();
      if (typeof renderNotesList === "function") renderNotesList();

      const lesCnt = Object.keys(state.passedLessons || {}).filter(k => state.passedLessons[k]).length;
      const exCnt = Object.keys(state.exDone || {}).filter(k => state.exDone[k]).length;
      const draftCnt = Object.keys(state.lessonDrafts || {}).length + Object.keys(state.exDrafts || {}).length + Object.keys(state.sampDrafts || {}).length;
      const mCnt = (state.mistakes || []).length;
      const nCnt = (state.notes || []).length;
      const summary = `系统学习 ${lesCnt}/${flatLessons().length} 节 · Some Exercises ${exCnt}/${SOME_EXERCISES.length} 题 · 代码草稿 ${draftCnt} 份 · 错题 ${mCnt} 条 · 笔记 ${nCnt} 条`;
      document.getElementById("win-status-msg").textContent = `✓ 已恢复进度（${summary}）`;
      alert(`进度恢复成功！\n\n已加载：${summary}\n字号与分栏比例也已同步还原。`);
    } catch (err) {
      alert("加载失败：请选择由本网站导出的进度备份 .json 文件。");
    }
  };
  reader.readAsText(file, "utf-8");
}

/* ==================== PROGRAM 5: EXAM SETUP CPL ==================== */
function renderChecklist() {
  document.getElementById("exam-checklist-box").innerHTML = EXAM_CHECKLIST.map(item => {
    const ck = !!state.checklist[item.id];
    return `<div class="win-ck ${ck ? "checked" : ""}" onclick="state.checklist['${item.id}']=!state.checklist['${item.id}']; saveState(); renderChecklist();">
      <div class="win-ck-box">${ck ? "✓" : ""}</div>
      <div>${escapeHtml(item.text)}</div>
    </div>`;
  }).join("");
}

function bindPrepDemos() {
  let ord1Ran = false, subRenamed = false, subRestarted = false;

  document.getElementById("prep-run1-btn").addEventListener("click", () => {
    document.getElementById("prep-p1").textContent = "In [1]:";
    const o = document.getElementById("prep-o1");
    o.style.display = "block";
    o.textContent = "Hello IS5312! 环境测试正常";
  });

  document.getElementById("prep-ord1-btn").addEventListener("click", () => {
    ord1Ran = true;
    document.getElementById("prep-op1").textContent = "In [1]:";
    const o = document.getElementById("prep-oo");
    o.style.display = "block";
    o.className = "dos-mini";
    o.textContent = "[OK] 第 1 格已运行，内存记住 score = 95。现在点「运行第 2 格」！";
  });

  document.getElementById("prep-ord2-btn").addEventListener("click", () => {
    const o = document.getElementById("prep-oo");
    o.style.display = "block";
    if (!ord1Ran) {
      document.getElementById("prep-op2").textContent = "In [1]:";
      o.className = "dos-mini err";
      o.textContent = "NameError: name 'score' is not defined  <- 跳过第 1 格就会报错！";
    } else {
      document.getElementById("prep-op2").textContent = "In [2]:";
      o.className = "dos-mini";
      o.textContent = "我的分数: 95  <- 执行顺序正确！";
    }
  });

  document.getElementById("prep-sub1-btn").addEventListener("click", () => {
    const val = document.getElementById("prep-rename-inp").value.trim();
    const log = document.getElementById("prep-sub-log");
    if (val === "ChanWaiting55667788Final") {
      subRenamed = true;
      log.className = "dos-mini";
      log.textContent = "[OK] ① 改名成功！请点 ② Restart & Run All。";
    } else {
      log.className = "dos-mini err";
      log.textContent = "[ERR] 格式不对！必须无空格输入：ChanWaiting55667788Final";
    }
  });

  document.getElementById("prep-sub2-btn").addEventListener("click", () => {
    const log = document.getElementById("prep-sub-log");
    if (!subRenamed) { log.className = "dos-mini err"; log.textContent = "请先完成 ① 改名！"; return; }
    subRestarted = true;
    log.className = "dos-mini";
    log.textContent = "[OK] ② 全部代码从头运行 0 报错！请点 ③ Download as HTML。";
  });

  document.getElementById("prep-sub3-btn").addEventListener("click", () => {
    const log = document.getElementById("prep-sub-log");
    if (!subRestarted) { log.className = "dos-mini err"; log.textContent = "请先点 ② Restart & Run All！"; return; }
    log.className = "dos-mini";
    log.textContent = "[DONE] 已导出 ChanWaiting55667788Final.html！务必拷进 U 盘双击检查再关机！";
  });
}

/* ==================== DARK MODE, FOCUS FULLSCREEN & SYSTEM TRAY CARE BALLOON ==================== */
let isFocusMode = false;

function setFocusMode(enable, syncNativeFs = true) {
  isFocusMode = !!enable;
  document.body.classList.toggle("focus-mode", isFocusMode);
  closeStartMenu();
  closeProgressMenu();
  if (isFocusMode) hideTrayBalloon();
  const btn = document.getElementById("focus-mode-btn");
  if (btn) {
    btn.textContent = isFocusMode ? "✕ 退出全屏" : "⛶ 全屏专注";
    btn.title = isFocusMode ? "退出全屏专注模式 (Esc)" : "隐藏窗口边框与任务栏，进入全屏专注模式 (Esc 退出)";
  }
  if (syncNativeFs) {
    if (isFocusMode && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!isFocusMode && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
}

function toggleFocusMode() {
  setFocusMode(!isFocusMode, true);
}

function applyDarkMode(isDark, persist = true) {
  const on = !!isDark;
  document.body.classList.toggle("dark-mode", on);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) {
    btn.textContent = on ? "☀️ 浅色" : "🌙 深色";
    btn.title = on ? "切回经典浅色模式" : "切换深色护眼模式";
  }
  if (persist) {
    state.darkMode = on;
    saveState();
  }
}

function getTrayCareInfo() {
  const now = new Date();
  const examDate = new Date("2026-12-04T19:00:00+08:00");
  const diff = examDate - now;
  const hh = now.getHours();
  const mm = String(now.getMinutes()).padStart(2, "0");
  const timeStr = `${String(hh).padStart(2, "0")}:${mm}`;
  const days = Math.max(0, Math.floor(diff / 86400000));
  const hours = Math.max(0, Math.floor((diff % 86400000) / 3600000));

  if (diff <= 0) {
    return {
      title: "📌 考试日提醒",
      msg: "12 月 4 日 19:00 进场、19:20 正式开考。带齐实体学生证和纸质开卷手册，交卷前务必 Restart & Run All 并把 HTML 拷进 U 盘。"
    };
  }
  if (hh < 5 || (hh === 5 && now.getMinutes() < 30)) {
    return {
      title: "🌙 夜深了，早点休息",
      msg: `现在已经凌晨 ${timeStr} 啦，距 12/04 19:00 进场还有 ${days} 天 ${hours} 小时。熬夜写代码容易看错细节，先保存进度早点睡，明天复习效率更高。`
    };
  }
  if (hh >= 23) {
    return {
      title: "🌙 差不多该收尾休息了",
      msg: `已经 ${timeStr} 了，距考试还有 ${days} 天 ${hours} 小时。把刚练完的题存一下就早点休息吧，保持清醒比硬撑更重要。`
    };
  }
  if (days === 0) {
    return {
      title: "🎒 今晚 19:00 期末机考提醒",
      msg: `距 19:00 进场只剩 ${hours} 小时！出门必带：CityU 学生证、薄外套（机房冷气足）、纸质开卷资料、黑/蓝签字笔和水。点顶栏「🎒 考试日提醒」可看完整清单。`
    };
  }
  if (days <= 4) {
    return {
      title: `💡 考前第 ${days} 天小贴士`,
      msg: `距离 12/04 19:00 进场还有 ${days} 天 ${hours} 小时。建议优先过一遍左侧带星标的重点章节（If-else / 循环 / OOP / NumPy / Pandas / Matplotlib）和期末样题 Q1–Q4，注意劳逸结合。`
    };
  }
  return {
    title: "💡 复习进度提醒",
    msg: `距离 12/04 19:00 进场还有 ${days} 天 ${hours} 小时。每天稳步巩固 1–2 个重点模块并亲手敲一遍代码，考前会非常从容。`
  };
}

let trayBalloonTimer = null;
function showTrayBalloon(autoHideMs = 0) {
  const el = document.getElementById("tray-balloon");
  if (!el) return;
  const info = getTrayCareInfo();
  document.getElementById("tray-balloon-title").textContent = info.title;
  document.getElementById("tray-balloon-msg").textContent = info.msg;
  el.classList.add("open");
  if (trayBalloonTimer) clearTimeout(trayBalloonTimer);
  if (autoHideMs > 0) {
    trayBalloonTimer = setTimeout(() => hideTrayBalloon(), autoHideMs);
  }
}
function hideTrayBalloon() {
  const el = document.getElementById("tray-balloon");
  if (el) el.classList.remove("open");
  if (trayBalloonTimer) { clearTimeout(trayBalloonTimer); trayBalloonTimer = null; }
}
function maybeAutoShowTrayBalloon() {
  try {
    if (sessionStorage.getItem("is5312_tray_tip_shown")) return;
    sessionStorage.setItem("is5312_tray_tip_shown", "1");
  } catch (e) {}
  showTrayBalloon(14000);
}

/* ==================== EXAM-DAY REMINDER MODAL (RETURNING VISITORS) ==================== */
const EXAM_DAY_NOTICE_KEY = "2026-12-04";

function isExamDayNoticeWindow() {
  const now = new Date();
  const start = new Date("2026-12-04T00:00:00+08:00");
  const end = new Date("2026-12-04T21:30:00+08:00");
  return now >= start && now <= end;
}

function openExamDayModal() {
  closeStartMenu();
  closeProgressMenu();
  hideTrayBalloon();
  const ov = document.getElementById("exam-day-modal");
  if (!ov) return;
  const sub = document.getElementById("ed-countdown-sub");
  if (sub) {
    const now = new Date();
    const examDate = new Date("2026-12-04T19:00:00+08:00");
    const diff = examDate - now;
    if (diff > 0) {
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      sub.textContent = `距今晚 19:00 进场还有 ${h} 小时 ${m} 分钟 · 19:20–21:30 正式机考 · 今日 09:00 起 Canvas 查考场座位`;
    } else {
      sub.textContent = "12月4日（周五）19:00 进场装机 · 19:20–21:30 正式机考 · 祝今晚发挥顺利！";
    }
  }
  const cb = document.getElementById("ed-dont-show-today");
  if (cb) cb.checked = true;
  ov.classList.add("open");
}

function closeExamDayModal(saveDismiss = true) {
  const ov = document.getElementById("exam-day-modal");
  if (!ov || !ov.classList.contains("open")) return;
  ov.classList.remove("open");
  const cb = document.getElementById("ed-dont-show-today");
  if (saveDismiss && cb && cb.checked) {
    state.seenExamDayNotice = EXAM_DAY_NOTICE_KEY;
    saveState();
  }
}

/* ==================== FONT SIZE & DRAGGABLE SPLITTERS ==================== */
function applyFontScale(scale, persist = true) {
  const clamped = Math.round(Math.max(0.8, Math.min(1.5, Number(scale) || 1)) * 100) / 100;
  document.documentElement.style.setProperty("--fs", String(clamped));
  const valBtn = document.getElementById("fs-reset-btn");
  const decBtn = document.getElementById("fs-dec-btn");
  const incBtn = document.getElementById("fs-inc-btn");
  if (valBtn) valBtn.textContent = `${Math.round(clamped * 100)}%`;
  if (decBtn) decBtn.disabled = clamped <= 0.8;
  if (incBtn) incBtn.disabled = clamped >= 1.5;
  if (persist) {
    state.fontScale = clamped;
    saveState();
  }
  // Auto-fit visible Jupyter textareas to the new font size
  document.querySelectorAll(".jp-cell-ta").forEach(ta => {
    ta.style.height = "auto";
    ta.style.height = Math.max(76, Math.min(340, ta.scrollHeight + 4)) + "px";
  });
}

function applySplitLayouts() {
  const lay = state.splitLayout || {};
  document.querySelectorAll("[data-view-split]").forEach(el => {
    const key = el.dataset.viewSplit;
    const cfg = lay[key] || {};
    if (cfg.treeW) el.style.setProperty("--tree-w", `${cfg.treeW}px`);
    else el.style.removeProperty("--tree-w");
  });
  document.querySelectorAll("[data-work-v]").forEach(el => {
    const key = el.dataset.workV;
    const cfg = lay[key] || {};
    if (cfg.docPct) el.style.setProperty("--doc-pct", `${cfg.docPct}%`);
    else el.style.removeProperty("--doc-pct");
  });
}

function initSplitters() {
  // Horizontal splitters (left folder tree <-> right workspace)
  document.querySelectorAll("[data-split-h]").forEach(bar => {
    const key = bar.dataset.splitH;
    const container = bar.closest(".explorer-split");
    if (!container) return;

    bar.addEventListener("dblclick", () => {
      if (state.splitLayout && state.splitLayout[key]) delete state.splitLayout[key].treeW;
      container.style.removeProperty("--tree-w");
      saveState();
    });

    bar.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      e.preventDefault();
      bar.classList.add("dragging");
      document.body.classList.add("dragging-h");
      const rect = container.getBoundingClientRect();

      const onMove = ev => {
        const maxW = Math.max(180, Math.min(520, rect.width - 260));
        const w = Math.round(Math.max(130, Math.min(maxW, ev.clientX - rect.left)));
        container.style.setProperty("--tree-w", `${w}px`);
        if (!state.splitLayout) state.splitLayout = {};
        if (!state.splitLayout[key]) state.splitLayout[key] = {};
        state.splitLayout[key].treeW = w;
      };
      const onUp = () => {
        bar.classList.remove("dragging");
        document.body.classList.remove("dragging-h");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        saveState();
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });

  // Vertical splitters (top doc/paper <-> bottom Jupyter Notebook)
  document.querySelectorAll("[data-split-v]").forEach(bar => {
    const key = bar.dataset.splitV;
    const container = bar.closest(".work-vertical");
    if (!container) return;

    bar.addEventListener("dblclick", () => {
      if (state.splitLayout && state.splitLayout[key]) delete state.splitLayout[key].docPct;
      container.style.removeProperty("--doc-pct");
      saveState();
    });

    bar.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      e.preventDefault();
      bar.classList.add("dragging");
      document.body.classList.add("dragging-v");
      const rect = container.getBoundingClientRect();

      const onMove = ev => {
        if (rect.height <= 0) return;
        const pct = Math.round(((ev.clientY - rect.top) / rect.height) * 1000) / 10;
        const clamped = Math.max(16, Math.min(82, pct));
        container.style.setProperty("--doc-pct", `${clamped}%`);
        if (!state.splitLayout) state.splitLayout = {};
        if (!state.splitLayout[key]) state.splitLayout[key] = {};
        state.splitLayout[key].docPct = clamped;
      };
      const onUp = () => {
        bar.classList.remove("dragging");
        document.body.classList.remove("dragging-v");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        saveState();
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });

  applySplitLayouts();
}

/* ==================== FIRST-VISIT INTERACTIVE USER GUIDE ==================== */
const GUIDE_STEPS = [
  {
    selector: null,
    place: "center",
    title: "IS5312 使用前声明",
    badge: "免责声明 · 1 / 6",
    nextLabel: "我已知晓，查看指引 ▶",
    heading: "使用前请先了解（免责声明）",
    desc: "本网站及站内整理的开卷参考手册，基于 IS5312 课程 Canvas 课件、课后练习与官方样题，结合 AI 辅助整理制作，仅供复习参考。",
    tip: "重要提示：整理与翻译过程中可能存在疏漏或偏差。如遇任何知识点歧义、代码细节或考试要求差异，请一律以老师在 Canvas 发布的原始资料与官方考试须知为准（站内「备考资料下载」提供原文件核对）。"
  },
  {
    selector: ".win-taskbar",
    place: "above",
    heading: "底部任务栏：切换 7 大模块",
    desc: "这里用来切换网站的全部模块，按备考顺序排列：系统学习 → Some Exercises → 期末样题 → 错题日志 → 考前准备 → 备考资料下载 → 高频词汇。",
    tip: "建议路线：先在「系统学习」补齐标星重点章节，再刷「Some Exercises」和「期末样题」，考前去「备考资料下载」获取打印版开卷手册。"
  },
  {
    selector: "#learn-tree-pane",
    place: "right",
    heading: "左侧目录栏：选择周次、章节与题目",
    desc: "点开每周文件夹即可切换课程，带金色星标的是 Week 13 老师划重点模块；练习通过后右侧会标记 [OK]。",
    tip: "屏幕较窄时，可拖动目录栏右侧边缘自由调宽，或点顶栏「折叠/展开目录」一键收起。"
  },
  {
    selector: "#learn-doc",
    place: "below",
    heading: "上方内容区：讲义与官方原卷",
    desc: "这里展示核心语法与逐行解析；在「期末样题」页面会优先呈现英文原卷，中文翻译和官方参考代码默认折叠，需要时再手动展开。",
    tip: "拖动内容区与下方代码区之间的横向分隔条，可自由调整上下高度占比（双击分隔条可恢复默认）。"
  },
  {
    selector: "#learn-jp-host",
    place: "above",
    heading: "下方 Jupyter Notebook：在线写与跑代码",
    desc: "内置浏览器端 Python 3.12（支持 NumPy、Pandas、Matplotlib 和课程数据文件）。点「示例」运行演示代码，切「练习」独立作答并点「检查答案」。",
    tip: "快捷键 Shift + Enter 运行当前格；点「＋ 加一格」可新增单元格；测完习惯点「Restart & Run All」从头验证。"
  },
  {
    selector: ".win-menubar",
    place: "below-right",
    heading: "顶部工具栏：深色模式、字号与进度备份",
    desc: "右上角可切换深色模式、调节全局字号（80%–150%）。做题记录保存在当前浏览器中，点「进度存取 ▾」可导出 .json 备份。",
    tip: "换电脑前先点「导出进度备份 (.json)」，到新电脑点「加载进度文件 (.json)」即可原样恢复进度、草稿与偏好设置。"
  }
];

let guideIdx = 0;
let guideOpen = false;

function startGuide(stepIdx = 0) {
  closeStartMenu();
  closeProgressMenu();
  if (activeView !== "learn") switchView("learn");
  const split = document.getElementById("learn-split");
  if (split) split.classList.remove("tree-hidden");

  guideIdx = Math.max(0, Math.min(GUIDE_STEPS.length - 1, stepIdx));
  guideOpen = true;
  const ov = document.getElementById("tour-overlay");
  if (ov) {
    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
  }
  renderGuideStep();
}

function closeGuide(markSeen = true) {
  guideOpen = false;
  const ov = document.getElementById("tour-overlay");
  if (ov) {
    ov.classList.remove("open");
    ov.setAttribute("aria-hidden", "true");
  }
  if (markSeen && !state.seenGuide) {
    state.seenGuide = true;
    saveState();
  }
  setTimeout(() => maybeAutoShowTrayBalloon(), 500);
}

function renderGuideStep() {
  if (!guideOpen) return;
  const step = GUIDE_STEPS[guideIdx];
  const ov = document.getElementById("tour-overlay");
  const target = step.selector ? document.querySelector(step.selector) : null;
  const ring = document.getElementById("tour-ring");
  const card = document.getElementById("tour-card");
  if (!ring || !card) return;

  document.getElementById("tour-title").textContent = step.title || "IS5312 使用指引";
  document.getElementById("tour-step-badge").textContent = step.badge || `第 ${guideIdx + 1} 步 / 共 ${GUIDE_STEPS.length} 步`;
  document.getElementById("tour-heading").textContent = step.heading;
  document.getElementById("tour-desc").textContent = step.desc;
  document.getElementById("tour-tip").textContent = step.tip;

  const prevBtn = document.getElementById("tour-prev-btn");
  const nextBtn = document.getElementById("tour-next-btn");
  prevBtn.style.display = guideIdx === 0 ? "none" : "inline-block";
  nextBtn.textContent = step.nextLabel || (guideIdx === GUIDE_STEPS.length - 1 ? "开始学习 ✓" : "下一步 ▶");

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isCenter = step.place === "center" || !target;
  if (ov) ov.classList.toggle("centered", isCenter);

  let rect = { left: vw / 2 - 100, top: vh / 2 - 50, width: 200, height: 100, right: vw / 2 + 100, bottom: vh / 2 + 50 };
  if (isCenter) {
    ring.style.display = "none";
  } else {
    ring.style.display = "block";
    rect = target.getBoundingClientRect();
    const pad = 2;
    const rLeft = Math.max(0, rect.left - pad);
    const rTop = Math.max(0, rect.top - pad);
    const rWidth = Math.min(vw - rLeft, rect.width + pad * 2);
    const rHeight = Math.min(vh - rTop, rect.height + pad * 2);

    ring.style.left = `${Math.round(rLeft)}px`;
    ring.style.top = `${Math.round(rTop)}px`;
    ring.style.width = `${Math.round(rWidth)}px`;
    ring.style.height = `${Math.round(rHeight)}px`;
  }

  // Measure card after text update
  const cw = card.offsetWidth || 360;
  const ch = card.offsetHeight || 220;
  const gap = 14;
  let left = (vw - cw) / 2;
  let top = (vh - ch) / 2;

  if (step.place === "above") {
    left = Math.max(12, Math.min(vw - cw - 12, rect.left + (rect.width - cw) / 2));
    top = rect.top - ch - gap;
    if (top < 12) top = Math.min(vh - ch - 12, rect.bottom + gap);
  } else if (step.place === "below") {
    left = Math.max(12, Math.min(vw - cw - 12, rect.left + (rect.width - cw) / 2));
    top = rect.bottom + gap;
    if (top + ch > vh - 12) top = Math.max(12, rect.top - ch - gap);
  } else if (step.place === "below-right") {
    left = vw - cw - 18;
    top = rect.bottom + gap;
  } else if (step.place === "right") {
    left = rect.right + gap;
    top = rect.top + 32;
    if (left + cw > vw - 12) {
      left = Math.max(12, (vw - cw) / 2);
      top = Math.min(vh - ch - 52, Math.max(70, rect.top + 40));
    }
  }

  left = Math.max(12, Math.min(vw - cw - 12, left));
  top = Math.max(12, Math.min(vh - ch - 12, top));
  card.style.left = `${Math.round(left)}px`;
  card.style.top = `${Math.round(top)}px`;
}

/* ==================== KEYBOARD & BOOT ==================== */
function bindEditorKeys(id, onShiftEnter, onInput) {
  const ed = document.getElementById(id);
  ed.addEventListener("input", onInput);
  ed.addEventListener("keydown", e => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = ed.selectionStart, end = ed.selectionEnd;
      ed.value = ed.value.slice(0, s) + "    " + ed.value.slice(end);
      ed.selectionStart = ed.selectionEnd = s + 4;
      onInput();
    } else if (e.shiftKey && e.key === "Enter") {
      e.preventDefault();
      onShiftEnter();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Taskbar buttons
  document.querySelectorAll(".tb-app").forEach(b => b.addEventListener("click", () => {
    closeStartMenu();
    closeProgressMenu();
    switchView(b.dataset.view);
  }));
  // Close start menu & progress dropdown when clicking outside
  document.addEventListener("click", e => {
    const sm = document.getElementById("start-menu");
    const sb = document.getElementById("start-btn");
    if (sm.classList.contains("open") && !sm.contains(e.target) && !sb.contains(e.target) && !e.target.closest(".mb-item")) {
      closeStartMenu();
    }
    const pm = document.getElementById("progress-dropdown");
    const pb = document.getElementById("progress-menu-btn");
    if (pm && pm.classList.contains("open") && !pm.contains(e.target) && !pb.contains(e.target)) {
      closeProgressMenu();
    }
  });
  // Toggle left folder tree button & reset split layout button
  document.getElementById("toggle-tree-btn").addEventListener("click", () => {
    const target = activeView === "exercises" ? "ex-split" : (activeView === "sample" ? "sample-split" : "learn-split");
    const el = document.getElementById(target);
    if (el) el.classList.toggle("tree-hidden");
  });
  document.getElementById("reset-split-btn").addEventListener("click", () => {
    state.splitLayout = {};
    saveState();
    applySplitLayouts();
    document.querySelectorAll(".explorer-split").forEach(el => el.classList.remove("tree-hidden"));
    document.getElementById("win-status-msg").textContent = "已恢复默认分栏比例。";
  });

  // Instantiate authentic Classic Jupyter Notebook panes
  learnNB = new ClassicJupyterNotebook("learn-jp-host", { isLearn: true });
  exNB = new ClassicJupyterNotebook("ex-jp-host", { isLearn: false });
  sampNB = new ClassicJupyterNotebook("samp-jp-host", { isLearn: false, hasGrade: true, gradeLabel: "✓ 检查 & 对照官方输出" });

  // Learn nav
  document.getElementById("learn-prev-btn").addEventListener("click", () => {
    const all = flatLessons();
    const i = all.findIndex(l => l.id === activeLessonId);
    if (i > 0) selectLesson(all[i - 1].id, "example");
  });
  document.getElementById("learn-next-btn").addEventListener("click", () => {
    const all = flatLessons();
    const i = all.findIndex(l => l.id === activeLessonId);
    if (i >= 0 && i < all.length - 1) selectLesson(all[i + 1].id, "example");
  });

  // Exercises nav
  document.querySelectorAll("#ex-lang-toggle button").forEach(b => b.addEventListener("click", () => {
    state.exLang = b.dataset.lang;
    saveState();
    renderActiveExercise();
  }));
  document.getElementById("ex-prev-btn").addEventListener("click", () => {
    const list = filteredExercises();
    const i = list.findIndex(e => e.num === activeExNum);
    if (i > 0) selectExercise(list[i - 1].num);
  });
  document.getElementById("ex-next-btn").addEventListener("click", () => {
    const list = filteredExercises();
    const i = list.findIndex(e => e.num === activeExNum);
    if (i >= 0 && i < list.length - 1) selectExercise(list[i + 1].num);
  });
  document.getElementById("ex-done-btn").addEventListener("click", () => {
    state.exDone[activeExNum] = !state.exDone[activeExNum];
    saveState();
    renderExercisesView();
  });

  // Final Sample nav
  document.getElementById("samp-prev-btn").addEventListener("click", () => {
    const i = FINAL_SAMPLE_QUESTIONS.findIndex(q => q.id === activeSampleId);
    if (i > 0) selectSample(FINAL_SAMPLE_QUESTIONS[i - 1].id);
  });
  document.getElementById("samp-next-btn").addEventListener("click", () => {
    const i = FINAL_SAMPLE_QUESTIONS.findIndex(q => q.id === activeSampleId);
    if (i >= 0 && i < FINAL_SAMPLE_QUESTIONS.length - 1) selectSample(FINAL_SAMPLE_QUESTIONS[i + 1].id);
  });

  // Vocab flip-all
  document.getElementById("vocab-flip-all-btn").addEventListener("click", () => {
    vocabAllFlipped = !vocabAllFlipped;
    renderVocab();
  });

  // Event Viewer tabs & AI export / backup
  document.getElementById("ev-tab-mistakes").addEventListener("click", () => { evActiveTab = "mistakes"; renderMistakes(); });
  document.getElementById("ev-tab-errors").addEventListener("click", () => { evActiveTab = "errors"; renderMistakes(); });
  document.getElementById("export-copy-ai-btn").addEventListener("click", (e) => copyAiReport(e.currentTarget));
  document.getElementById("export-md-btn").addEventListener("click", exportMarkdownReport);
  document.getElementById("export-json-btn").addEventListener("click", exportJsonBackup);
  document.getElementById("import-json-btn").addEventListener("click", () => document.getElementById("import-json-file").click());
  document.getElementById("import-json-file").addEventListener("change", e => {
    if (e.target.files && e.target.files[0]) {
      importJsonBackup(e.target.files[0]);
      e.target.value = "";
    }
  });

  // Dark mode, Focus Fullscreen & Font size controls
  document.getElementById("theme-toggle-btn").addEventListener("click", () => applyDarkMode(!state.darkMode));
  document.getElementById("focus-mode-btn").addEventListener("click", toggleFocusMode);
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && isFocusMode) {
      setFocusMode(false, false);
    }
  });
  document.getElementById("fs-dec-btn").addEventListener("click", () => applyFontScale((state.fontScale || 1) - 0.1));
  document.getElementById("fs-inc-btn").addEventListener("click", () => applyFontScale((state.fontScale || 1) + 0.1));
  document.getElementById("fs-reset-btn").addEventListener("click", () => applyFontScale(1));

  // Tray countdown balloon click toggle
  document.getElementById("countdown-pill").addEventListener("click", () => {
    const el = document.getElementById("tray-balloon");
    if (el && el.classList.contains("open")) hideTrayBalloon();
    else showTrayBalloon(0);
  });
  document.getElementById("tray-balloon-close").addEventListener("click", hideTrayBalloon);

  // Interactive User Guide controls
  document.getElementById("open-guide-btn").addEventListener("click", () => startGuide(0));
  document.getElementById("open-exam-day-btn").addEventListener("click", () => openExamDayModal());
  document.getElementById("ed-close-x").addEventListener("click", () => closeExamDayModal(true));
  document.getElementById("ed-ok-btn").addEventListener("click", () => closeExamDayModal(true));
  document.getElementById("ed-go-prep-btn").addEventListener("click", () => {
    closeExamDayModal(true);
    switchView("prep");
  });
  document.getElementById("exam-day-modal").addEventListener("click", e => {
    if (e.target.id === "exam-day-modal") closeExamDayModal(true);
  });
  document.getElementById("tour-close-btn").addEventListener("click", () => closeGuide(true));
  document.getElementById("tour-skip-btn").addEventListener("click", () => closeGuide(true));
  document.getElementById("tour-prev-btn").addEventListener("click", () => {
    if (guideIdx > 0) { guideIdx--; renderGuideStep(); }
  });
  document.getElementById("tour-next-btn").addEventListener("click", () => {
    if (guideIdx < GUIDE_STEPS.length - 1) { guideIdx++; renderGuideStep(); }
    else closeGuide(true);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const edModal = document.getElementById("exam-day-modal");
      if (edModal && edModal.classList.contains("open")) closeExamDayModal(true);
      else if (guideOpen) closeGuide(true);
      else if (isFocusMode) setFocusMode(false, true);
    }
  });
  window.addEventListener("resize", () => {
    if (guideOpen) renderGuideStep();
  });

  applyDarkMode(!!state.darkMode, false);
  applyFontScale(state.fontScale || 1, false);
  initSplitters();
  bindPrepDemos();
  updateTrayAndBadges();
  setInterval(updateTrayAndBadges, 30000);
  renderLearnView();

  // Show interactive guide once for brand-new visitors;
  // For returning visitors on Exam Day (2026-12-04), pop up the Exam-Day Reminder Modal once!
  if (!state.seenGuide) {
    setTimeout(() => startGuide(0), 220);
  } else if (isExamDayNoticeWindow() && state.seenExamDayNotice !== EXAM_DAY_NOTICE_KEY) {
    setTimeout(() => openExamDayModal(), 380);
  } else {
    setTimeout(() => maybeAutoShowTrayBalloon(), 1200);
  }
});
