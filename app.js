/* ============================================================
   我的小站 — 路由、渲染与交互
   ============================================================ */

const SITE = window.SITE;
const ARTICLES = window.ARTICLES || [];
const IDEAS = window.IDEAS || [];
const DESIGNS = window.DESIGNS || [];
const STORE_THEME = "mysite:theme";
const STORE_FORUM = "mysite:forum";

const app = document.getElementById("app");

/* ---------- 工具函数 ---------- */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function icon(name, cls) {
  return '<span class="material-symbols-outlined' + (cls ? " " + cls : "") + '">' + name + "</span>";
}
function today() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function initials(name) {
  const n = String(name || "?").trim();
  return n ? n.slice(0, 1).toUpperCase() : "?";
}
function stripTags(html) {
  const d = document.createElement("div");
  d.innerHTML = html || "";
  return d.textContent || "";
}

/* ---------- 讨论区数据（localStorage 持久化） ---------- */
function defaultTopics() {
  return JSON.parse(JSON.stringify(window.TOPICS || []));
}
function loadForum() {
  try {
    const raw = localStorage.getItem(STORE_FORUM);
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data)) {
        // 清掉旧版内置的三条示例话题
        return data.filter((t) => !["t-1", "t-2", "t-3"].includes(t && t.id));
      }
    }
  } catch (e) {}
  return defaultTopics();
}
function saveForum() {
  try {
    localStorage.setItem(STORE_FORUM, JSON.stringify(forumTopics));
  } catch (e) {}
}
let forumTopics = loadForum();

/* ---------- 顶栏 / 主题 ---------- */
const topbar = document.getElementById("topbar");
const studyDropdown = document.getElementById("studyDropdown");
const dropdownToggle = studyDropdown.querySelector(".dropdown__toggle");
const themeIcon = document.getElementById("themeIcon");
const themeBtn = document.getElementById("themeBtn");

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeIcon.textContent = t === "dark" ? "dark_mode" : "light_mode";
  themeBtn.setAttribute("aria-label", t === "dark" ? "切换到浅色模式" : "切换到深色模式");
  try { localStorage.setItem(STORE_THEME, t); } catch (e) {}
  const frame = document.querySelector("iframe.giscus-frame");
  if (frame) {
    frame.contentWindow.postMessage({ giscus: { setConfig: { theme: giscusTheme(t) } } }, "https://giscus.app");
  }
}
(function initTheme() {
  const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(cur);
})();
themeBtn.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(cur === "dark" ? "light" : "dark");
});

document.getElementById("brandName").textContent = SITE.name;
document.getElementById("footerName").textContent = SITE.name;
document.title = SITE.name;

/* 顶栏滚动描边 */
window.addEventListener("scroll", () => {
  topbar.classList.toggle("scrolled", window.scrollY > 4);
}, { passive: true });

/* 杂物间下拉 */
function closeDropdown() {
  studyDropdown.classList.remove("open");
  dropdownToggle.setAttribute("aria-expanded", "false");
}
dropdownToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = studyDropdown.classList.toggle("open");
  dropdownToggle.setAttribute("aria-expanded", open ? "true" : "false");
});
document.addEventListener("click", (e) => {
  if (!studyDropdown.contains(e.target)) closeDropdown();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDropdown();
    closeDrawer();
    closeSearch();
  }
});

/* 移动端抽屉 */
const drawer = document.getElementById("drawer");
const drawerScrim = document.getElementById("drawerScrim");
function openDrawer() { document.body.classList.add("drawer-open"); }
function closeDrawer() { document.body.classList.remove("drawer-open"); }
document.getElementById("menuBtn").addEventListener("click", openDrawer);
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
drawerScrim.addEventListener("click", closeDrawer);
drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

/* ---------- 搜索 ---------- */
const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function buildSearchIndex() {
  const idx = [];
  ARTICLES.forEach((a) => {
    idx.push({
      icon: "article", type: "文章",
      title: a.title, meta: a.date,
      text: a.title + " " + (a.excerpt || "") + " " + stripTags(a.content),
      href: "#/articles/" + a.id
    });
  });
  IDEAS.forEach((it) => {
    idx.push({
      icon: "lightbulb", type: "想法",
      title: it.text.length > 42 ? it.text.slice(0, 42) + "…" : it.text,
      meta: it.date, text: it.text, href: "#/study/ideas"
    });
  });
  DESIGNS.forEach((d) => {
    idx.push({
      icon: "palette", type: "设计",
      title: d.title, meta: d.badge || "",
      text: d.title + " " + (d.desc || "") + " " + stripTags(d.body || ""),
      href: "#/study/designs/" + d.id
    });
  });
  forumTopics.forEach((t) => {
    idx.push({
      icon: "forum", type: "讨论",
      title: t.title, meta: t.author || "",
      text: t.title + " " + (t.body || ""), href: "#/forum/" + t.id
    });
  });
  return idx;
}
let searchIndexCache = null;

function renderSearch(q) {
  const query = q.trim().toLowerCase();
  if (!query) {
    searchResults.innerHTML = '';
    return;
  }
  if (!searchIndexCache) searchIndexCache = buildSearchIndex();
  const hits = searchIndexCache.filter((it) => it.text.toLowerCase().includes(query)).slice(0, 30);
  if (!hits.length) {
    searchResults.innerHTML = '<div class="empty">' + icon("search_off") + "没有找到匹配的内容</div>";
    return;
  }
  searchResults.innerHTML = hits.map((h) =>
    '<a class="search-result" href="' + h.href + '">' +
      icon(h.icon) +
      '<span><div class="search-result__title">' + esc(h.title) + '</div>' +
      '<div class="search-result__meta">' + esc(h.type) + (h.meta ? " · " + esc(h.meta) : "") + "</div></span>" +
    "</a>"
  ).join("");
  searchResults.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => closeSearch(true)));
}

function openSearch() {
  searchOverlay.classList.add("open");
  setTimeout(() => searchInput.focus(), 30);
  renderSearch(searchInput.value);
}
function closeSearch(keepValue) {
  searchOverlay.classList.remove("open");
  if (!keepValue) {
    searchInput.value = "";
    searchResults.innerHTML = "";
  }
}
document.getElementById("searchBtn").addEventListener("click", openSearch);
searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) closeSearch();
});
searchInput.addEventListener("input", () => renderSearch(searchInput.value));

/* ---------- 路由 ---------- */
function parseRoute() {
  let h = location.hash || "#/";
  h = h.slice(1);
  if (!h.startsWith("/")) h = "/" + h;
  const [path, qs] = h.split("?");
  const seg = path.split("/").filter(Boolean).map((s) => decodeURIComponent(s));
  const params = new URLSearchParams(qs || "");
  return { seg, params };
}

function updateNav(seg) {
  const section = !seg.length ? "home"
    : seg[0] === "study" ? "study"
    : seg[0];
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.classList.toggle("active", el.dataset.nav === section);
  });
  const sub = seg[0] === "study" ? (seg[1] || "ideas") : "";
  document.querySelectorAll("[data-subnav]").forEach((el) => {
    el.classList.toggle("active", el.dataset.subnav === sub);
  });
  document.querySelectorAll(".dropdown__toggle, .drawer__item").forEach((el) => {
    // 抽屉里的子项已有 active，无需额外处理
  });
}

/* ---------- 页面：主页 ---------- */
function postRow(a) {
  return '<a class="post-item" href="#/articles/' + esc(a.id) + '">' +
    '<div class="post-item__row">' +
      '<span class="post-item__title">' + esc(a.title) + "</span>" +
      '<span class="post-item__date">' + esc(a.date) + "</span>" +
    "</div>" +
  "</a>";
}

function renderHome() {
  const latest = ARTICLES.slice(0, 5);
  const latestIdeas = IDEAS.slice(0, 2);
  app.innerHTML =
    '<div class="page page--home">' +
      (SITE.note ? '<p class="home-note">' + esc(SITE.note) + "</p>" : "") +
      '<section class="recent">' +
        '<div class="section-title"><span>最近文章</span><a class="more" href="#/articles">查看全部 ' + icon("chevron_right") + "</a></div>" +
        '<div class="post-list">' +
          (latest.length
            ? latest.map(postRow).join("")
            : '<div class="empty">' + icon("article") + "还没有文章</div>") +
        "</div>" +
      "</section>" +
      '<section class="recent">' +
        '<div class="section-title"><span>杂物间 · 最近想法</span><a class="more" href="#/study/ideas">进入杂物间 ' + icon("chevron_right") + "</a></div>" +
        '<div class="idea-list">' +
          (latestIdeas.length
            ? latestIdeas.map((it) =>
                '<div class="idea">' +
                  '<div class="idea__head"><span class="idea__date">' + esc(it.date) + "</span></div>" +
                  '<p class="idea__text">' + esc(it.text) + "</p>" +
                "</div>"
              ).join("")
            : '<div class="empty">' + icon("lightbulb") + "还没有想法</div>") +
        "</div>" +
      "</section>" +
      (forumTopics.length
        ? '<section class="recent">' +
            '<div class="section-title"><span>讨论区</span><a class="more" href="#/forum">去聊聊 ' + icon("chevron_right") + "</a></div>" +
            '<div class="post-list">' +
              forumTopics.slice(0, 3).map((t) =>
                '<a class="post-item" href="#/forum/' + esc(t.id) + '">' +
                  '<div class="post-item__row">' +
                    '<span class="post-item__title">' + esc(t.title) + "</span>" +
                    '<span class="post-item__date">' + t.replies.length + " 条回复</span>" +
                  "</div>" +
                "</a>"
              ).join("") +
            "</div>" +
          "</section>"
        : "") +
    "</div>";
}

/* ---------- 页面：文章列表 ---------- */
function allTags() {
  const set = new Set();
  ARTICLES.forEach((a) => (a.tags || []).forEach((t) => set.add(t)));
  return Array.from(set);
}

function renderArticles(params) {
  const activeTag = params.get("tag") || "";
  const list = activeTag ? ARTICLES.filter((a) => (a.tags || []).includes(activeTag)) : ARTICLES;
  const tags = allTags();

  app.innerHTML =
    '<div class="page">' +
      '<div class="page-head"><h1>文章</h1><p>长一点的内容：技术笔记、逆向分析、项目记录和随笔。</p></div>' +
      (tags.length
        ? '<div class="filter-bar">' +
            '<button class="filter-chip' + (!activeTag ? " active" : "") + '" data-tag="">全部 ' + ARTICLES.length + "</button>" +
            tags.map((t) =>
              '<button class="filter-chip' + (activeTag === t ? " active" : "") + '" data-tag="' + esc(t) + '">' + esc(t) + "</button>"
            ).join("") +
          "</div>"
        : "") +
      '<div class="post-list">' +
        (list.length ? list.map((a) =>
          '<a class="post-item" href="#/articles/' + esc(a.id) + '">' +
            '<div class="post-item__row">' +
              '<span class="post-item__title">' + esc(a.title) + "</span>" +
              '<span class="post-item__date">' + esc(a.date) + "</span>" +
            "</div>" +
            '<p class="post-item__excerpt">' + esc(a.excerpt || "") + "</p>" +
            '<div class="post-item__foot">' +
              (a.tags || []).map((t) => '<span class="chip">' + icon("tag") + esc(t) + "</span>").join("") +
            "</div>" +
          "</a>"
        ).join("") : '<div class="empty">' + icon("article") + (activeTag ? "这个标签下还没有文章" : "还没有文章") + "</div>") +
      "</div>" +
    "</div>";

  app.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.tag;
      location.hash = t ? "#/articles?tag=" + encodeURIComponent(t) : "#/articles";
    });
  });
}

/* ---------- 页面：文章详情 ---------- */
function giscusConfigured() {
  const g = window.GISCUS || {};
  return !!(g.repo && g.repoId && g.category && g.categoryId);
}

function giscusTheme(t) {
  return t === "dark" ? "transparent_dark" : "light";
}

function mountGiscus(term) {
  const host = document.getElementById("giscusMount");
  if (!host) return;
  host.innerHTML = "";
  if (!giscusConfigured()) return;
  const g = window.GISCUS;
  const s = document.createElement("script");
  s.src = "https://giscus.app/client.js";
  s.async = true;
  s.crossOrigin = "anonymous";
  s.setAttribute("data-repo", g.repo);
  s.setAttribute("data-repo-id", g.repoId);
  s.setAttribute("data-category", g.category);
  s.setAttribute("data-category-id", g.categoryId);
  s.setAttribute("data-mapping", "specific");
  s.setAttribute("data-term", term);
  s.setAttribute("data-strict", "1");
  s.setAttribute("data-reactions-enabled", "1");
  s.setAttribute("data-emit-metadata", "0");
  s.setAttribute("data-input-position", "top");
  s.setAttribute("data-theme", giscusTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"));
  s.setAttribute("data-lang", g.lang || "zh-CN");
  host.appendChild(s);
}

function renderArticle(id) {
  const a = ARTICLES.find((x) => x.id === id);
  if (!a) return renderNotFound("文章不存在");
  app.innerHTML =
    '<div class="page"><article class="article">' +
      '<a class="article__back" href="#/articles">' + icon("arrow_back") + "返回文章</a>" +
      '<h1 class="article__title">' + esc(a.title) + "</h1>" +
      '<div class="article__meta">' +
        "<span>" + icon("calendar_month") + " " + esc(a.date) + "</span>" +
        '<span class="sep">·</span>' +
        "<span>" + (a.tags || []).map((t) => esc(t)).join(" / ") + "</span>" +
      "</div>" +
      '<div class="prose">' + a.content + "</div>" +
      '<div class="tag-row">' +
        (a.tags || []).map((t) =>
          '<a class="chip" href="#/articles?tag=' + encodeURIComponent(t) + '">' + icon("tag") + esc(t) + "</a>"
        ).join("") +
      "</div>" +
    "</article>" +
    (giscusConfigured()
      ? '<section class="comments" id="comments">' +
          '<h2 class="comments__title">' + icon("chat_bubble") + "评论</h2>" +
          '<div id="giscusMount"></div>' +
        "</section>"
      : "") +
    "</div>";
  mountGiscus(a.id);
}

/* ---------- 页面：杂物间 ---------- */
function studyTabs(active) {
  return '<div class="tabs">' +
    '<a class="tab' + (active === "ideas" ? " active" : "") + '" href="#/study/ideas">' + icon("lightbulb") + "想法</a>" +
    '<a class="tab' + (active === "designs" ? " active" : "") + '" href="#/study/designs">' + icon("palette") + "设计</a>" +
    "</div>";
}

function renderIdeas() {
  app.innerHTML =
    '<div class="page">' +
      '<div class="page-head"><h1>杂物间</h1><p>不成篇的东西放这里：一些念头、一些界面和配色。</p></div>' +
      studyTabs("ideas") +
      '<div class="idea-list">' +
        (IDEAS.length
          ? IDEAS.map((it) =>
              '<div class="idea">' +
                '<div class="idea__head"><span class="idea__date">' + esc(it.date) + "</span></div>" +
                '<p class="idea__text">' + esc(it.text) + "</p>" +
                '<div class="idea__foot">' +
                  (it.tags || []).map((t) => '<span class="chip">' + icon("tag") + esc(t) + "</span>").join("") +
                "</div>" +
              "</div>"
            ).join("")
          : '<div class="empty">' + icon("lightbulb") + "还没有想法</div>") +
      "</div>" +
    "</div>";
}

function renderDesigns() {
  app.innerHTML =
    '<div class="page page--wide">' +
      '<div class="page-head"><h1>杂物间</h1><p>不成篇的东西放这里：一些念头、一些界面和配色。</p></div>' +
      studyTabs("designs") +
      (DESIGNS.length
        ? '<div class="design-grid">' +
            DESIGNS.map((d) => {
              const ac = d.accent || { bg: "#eef1f6", ink: "#1d1f24" };
              return '<a class="design-card" href="#/study/designs/' + esc(d.id) + '" style="--card-bg:' + esc(ac.bg) + ";--card-ink:" + esc(ac.ink) + '">' +
                '<span class="design-card__art">' + icon(d.icon || "design_services") + "</span>" +
                '<span class="design-card__badge">' + esc(d.badge || "") + "</span>" +
                '<h2 class="design-card__title">' + esc(d.title) + "</h2>" +
                '<p class="design-card__desc">' + esc(d.desc || "") + "</p>" +
                '<div class="design-card__foot">' +
                  "<span>" + (d.tags || []).map((t) => esc(t)).join(" · ") + "</span>" +
                  icon("arrow_outward") +
                "</div>" +
              "</a>";
            }).join("") +
          "</div>"
        : '<div class="empty">' + icon("palette") + "还没有设计</div>") +
    "</div>";
}

function renderDesignDetail(id) {
  const d = DESIGNS.find((x) => x.id === id);
  if (!d) return renderNotFound("设计不存在");
  const ac = d.accent || { bg: "#eef1f6", ink: "#1d1f24" };
  app.innerHTML =
    '<div class="page"><article class="design-detail">' +
      '<a class="article__back" href="#/study/designs">' + icon("arrow_back") + "返回设计</a>" +
      '<header class="design-detail__head" style="--card-bg:' + esc(ac.bg) + ";--card-ink:" + esc(ac.ink) + '">' +
        '<span class="design-card__badge">' + esc(d.badge || "") + "</span>" +
        '<h1 class="design-detail__title">' + esc(d.title) + "</h1>" +
        (d.desc ? '<p class="design-detail__desc">' + esc(d.desc) + "</p>" : "") +
        (d.tags && d.tags.length
          ? '<div class="design-detail__tags">' + d.tags.map((t) => '<span class="chip">' + icon("tag") + esc(t) + "</span>").join("") + "</div>"
          : "") +
      "</header>" +
      (d.body ? '<div class="prose design-detail__body">' + d.body + "</div>" : "") +
      (d.images && d.images.length
        ? '<div class="design-gallery">' + d.images.map((im) =>
            '<figure class="design-figure">' +
              '<div class="design-figure__img"><img src="' + esc(im.src) + '" alt="' + esc(im.alt || "") + '" loading="lazy"></div>' +
              (im.caption ? "<figcaption>" + esc(im.caption) + "</figcaption>" : "") +
            "</figure>"
          ).join("") + "</div>"
        : "") +
    "</article></div>";
}

/* ---------- 页面：讨论区 ---------- */
function sortedTopics() {
  return forumTopics.slice().sort((a, b) => {
    if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
    return String(b.time).localeCompare(String(a.time));
  });
}

function topicCard(t) {
  return '<a class="topic-card" href="#/forum/' + esc(t.id) + '">' +
    '<span class="avatar' + (t.author === SITE.nick ? "" : " avatar--alt") + '">' + esc(initials(t.author)) + "</span>" +
    '<div class="topic-card__body">' +
      '<div class="topic-card__title">' +
        (t.pinned ? '<span class="pin-badge">置顶</span>' : "") +
        esc(t.title) +
      "</div>" +
      '<div class="topic-card__meta">' +
        "<span>" + icon("person") + esc(t.author || "匿名") + "</span>" +
        "<span>" + icon("schedule") + esc(t.time) + "</span>" +
        "<span>" + icon("chat_bubble") + t.replies.length + " 条回复</span>" +
      "</div>" +
    "</div>" +
  "</a>";
}

function renderForum() {
  const list = sortedTopics();
  app.innerHTML =
    '<div class="page">' +
      '<div class="page-head"><h1>讨论区</h1><p>对文章有疑问，或者单纯想聊两句，都可以在这里开帖。</p></div>' +
      '<div class="forum-toolbar">' +
        '<span style="color:var(--on-surface-variant);font-size:13px">共 ' + list.length + " 个话题</span>" +
        '<button class="btn" id="newTopicBtn" type="button">' + icon("add") + "发起讨论</button>" +
      "</div>" +
      '<div class="editor" id="newTopicEditor" hidden>' +
        "<h3>发起新讨论</h3>" +
        '<form id="newTopicForm">' +
          '<div class="field"><label for="ntName">昵称（可留空，默认匿名访客）</label><input id="ntName" maxlength="24" placeholder="你的昵称"></div>' +
          '<div class="field"><label for="ntTitle">标题</label><input id="ntTitle" maxlength="80" required placeholder="想聊什么？"></div>' +
          '<div class="field"><label for="ntBody">内容</label><textarea id="ntBody" required placeholder="说说你的问题或看法…"></textarea></div>' +
          '<div class="form-row">' +
            '<span class="hint">讨论内容保存在本机浏览器中</span>' +
            '<span><button class="btn btn--text" type="button" id="cancelTopicBtn">取消</button> <button class="btn" type="submit">发布</button></span>' +
          "</div>" +
        "</form>" +
      "</div>" +
      '<div class="topic-list">' +
        (list.length
          ? list.map(topicCard).join("")
          : '<div class="empty">' + icon("forum") + "还没有话题，来发第一个吧</div>") +
      "</div>" +
    "</div>";

  const editor = document.getElementById("newTopicEditor");
  document.getElementById("newTopicBtn").addEventListener("click", () => {
    editor.hidden = !editor.hidden;
    if (!editor.hidden) document.getElementById("ntTitle").focus();
  });
  document.getElementById("cancelTopicBtn").addEventListener("click", () => { editor.hidden = true; });
  document.getElementById("newTopicForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ntName").value.trim() || "匿名访客";
    const title = document.getElementById("ntTitle").value.trim();
    const body = document.getElementById("ntBody").value.trim();
    if (!title || !body) return;
    const topic = {
      id: "t-" + Date.now(),
      title: title,
      author: name,
      time: today(),
      pinned: false,
      tags: [],
      body: body,
      replies: []
    };
    forumTopics.unshift(topic);
    saveForum();
    searchIndexCache = null;
    location.hash = "#/forum/" + topic.id;
  });
}

function renderThread(id) {
  const t = forumTopics.find((x) => x.id === id);
  if (!t) return renderNotFound("话题不存在");

  app.innerHTML =
    '<div class="page">' +
      '<a class="article__back" href="#/forum">' + icon("arrow_back") + "返回讨论区</a>" +
      '<article class="thread">' +
        '<div class="thread__head">' +
          '<span class="avatar' + (t.author === SITE.nick ? "" : " avatar--alt") + '">' + esc(initials(t.author)) + "</span>" +
          "<div>" +
            '<h1 class="thread__title">' + (t.pinned ? '<span class="pin-badge">置顶</span> ' : "") + esc(t.title) + "</h1>" +
            '<div class="thread__meta">' + esc(t.author || "匿名") + " · " + esc(t.time) + " · " + t.replies.length + " 条回复</div>" +
          "</div>" +
          '<button class="icon-btn thread__del" id="deleteTopicBtn" type="button" aria-label="删除话题" title="删除话题">' + icon("delete") + "</button>" +
        "</div>" +
        '<div class="thread__body">' + esc(t.body) + "</div>" +
      "</article>" +
      '<div class="thread" id="replyList">' +
        (t.replies.length
          ? t.replies.map((r, idx) =>
              '<div class="reply">' +
                '<span class="avatar' + (r.name === SITE.nick ? "" : " avatar--alt") + '">' + esc(initials(r.name)) + "</span>" +
                "<div style=\"flex:1;min-width:0\">" +
                  '<div class="reply__head">' +
                    '<span class="reply__name">' + esc(r.name) + '</span><span class="reply__time">' + esc(r.time) + "</span>" +
                    '<button class="icon-btn reply__del" type="button" data-del-reply="' + idx + '" aria-label="删除回复" title="删除回复">' + icon("delete") + "</button>" +
                  "</div>" +
                  '<p class="reply__text">' + esc(r.text) + "</p>" +
                "</div>" +
              "</div>"
            ).join("")
          : '<div class="empty">' + icon("chat_bubble") + "还没有回复，来说两句吧</div>") +
      "</div>" +
      '<div class="editor">' +
        "<h3>回复</h3>" +
        '<form id="replyForm">' +
          '<div class="field"><label for="rpName">昵称（可留空）</label><input id="rpName" maxlength="24" placeholder="匿名访客"></div>' +
          '<div class="field"><label for="rpText">内容</label><textarea id="rpText" required placeholder="写下你的回复…"></textarea></div>' +
          '<div class="form-row">' +
            '<span class="hint">回复保存在本机浏览器中</span>' +
            '<button class="btn" type="submit">' + icon("send") + "发表回复</button>" +
          "</div>" +
        "</form>" +
      "</div>" +
    "</div>";

  document.getElementById("replyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rpName").value.trim() || "匿名访客";
    const text = document.getElementById("rpText").value.trim();
    if (!text) return;
    t.replies.push({ name: name, time: today(), text: text });
    saveForum();
    renderThread(id);
  });

  document.getElementById("deleteTopicBtn").addEventListener("click", () => {
    if (!confirm("确定删除这个话题和它的全部回复吗？")) return;
    forumTopics = forumTopics.filter((x) => x.id !== id);
    saveForum();
    searchIndexCache = null;
    location.hash = "#/forum";
  });

  app.querySelectorAll("[data-del-reply]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-del-reply"));
      if (!confirm("确定删除这条回复吗？")) return;
      t.replies.splice(idx, 1);
      saveForum();
      renderThread(id);
    });
  });
}

/* ---------- 页面：简介 ---------- */
function renderAbout() {
  app.innerHTML =
    '<div class="page">' +
      '<h1 class="about__name">' + esc(SITE.nick) + "</h1>" +
      '<div class="prose">' +
        "<p>" + esc(SITE.tagline) + "</p>" +
      "</div>" +
      '<section class="about-section">' +
        "<h2>信息</h2>" +
        '<ul class="info-list">' +
          "<li><strong>居住地</strong>：" + esc(SITE.location) + "</li>" +
          "<li><strong>出生年份</strong>：" + esc(SITE.birth) + "</li>" +
          "<li><strong>语言</strong>：" + esc(SITE.languages) + "</li>" +
          "<li><strong>邮箱</strong>：<a href=\"mailto:" + esc(SITE.email) + "\">" + esc(SITE.email) + "</a></li>" +
        "</ul>" +
      "</section>" +
      '<section class="about-section">' +
        "<h2>社交媒体</h2>" +
        '<ul class="social-list">' +
          (SITE.social || []).map((s) =>
            "<li><strong>" + esc(s.label) + "</strong>：" +
              (s.url
                ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + "</a>"
                : esc(s.text || "")) +
            "</li>"
          ).join("") +
        "</ul>" +
      "</section>" +
    "</div>";
}

function renderNotFound(msg) {
  app.innerHTML =
    '<div class="page">' +
      '<div class="empty">' + icon("error") + esc(msg || "页面不存在") +
        '<div style="margin-top:16px"><a class="btn btn--tonal" href="#/">回到主页</a></div>' +
      "</div>" +
    "</div>";
}

/* ---------- 路由分发 ---------- */
function render() {
  const { seg, params } = parseRoute();
  closeDropdown();

  if (!seg.length) {
    renderHome();
  } else if (seg[0] === "articles") {
    if (seg[1]) renderArticle(seg[1]);
    else renderArticles(params);
  } else if (seg[0] === "study") {
    if (seg[1] === "designs") {
      if (seg[2]) renderDesignDetail(seg[2]);
      else renderDesigns();
    } else renderIdeas();
  } else if (seg[0] === "forum") {
    if (seg[1]) renderThread(seg[1]);
    else renderForum();
  } else if (seg[0] === "about") {
    renderAbout();
  } else {
    renderNotFound();
  }

  updateNav(seg);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();

/* 图标字体加载失败时隐藏图标文字，避免出现 "home" 之类的异形词 */
if (document.fonts && document.fonts.load) {
  const fontPromise = document.fonts.load('20px "Material Symbols Outlined"');
  Promise.resolve(fontPromise).then(() => {
    if (!document.fonts.check('20px "Material Symbols Outlined"')) {
      document.body.classList.add("icons-failed");
    }
  }).catch(() => {});
}
