/* ============================================================
  站点数据 — 改这里就能换成你自己的内容
   ============================================================ */

window.SITE = {
  name: "我的小站",
  nick: "站长",
  tagline: "这里是一名编程爱好者的个人主页，持续记录技术笔记、逆向分析、项目经验与随想。",
  note: "最近读了 cubk 的文章“AI不会说人话是因为AI患上了疯牛病”，看到了结语。于是有感而发，借助工具创作了这个博客，发一发自己的想法，仅此而已。",
  email: "hello@example.com",
  location: "中国 · 某地",
  birth: "2000 年",
  languages: "普通话（母语）、英语",
  social: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "Twitter", url: "https://x.com/" },
    { label: "RSS", url: "#/feed.xml" }
  ]
};

/* Giscus 评论区配置：到 https://giscus.app 生成后把对应值填进来
   - repo 必须公开，仓库已开启 Discussions 并安装了 giscus app
   - mapping 固定用 specific：每篇文章按 id 对应一个 Discussion 线程 */
window.GISCUS = {
  repo: "Bi-Tianyu/bi-blog",
  repoId: "R_kgDOWiq19A",
  category: "Announcements",
  categoryId: "DIC_kwDOWiq19M4DObVU",
  lang: "zh-CN"
};

/* 文章：示例结构（增删条目后刷新即可）
  {
    id: "article-slug",          // URL 用，也是 Giscus discussion 的映射标识
    title: "文章标题",
    date: "2026-12-27",
    tags: ["标签一", "标签二"],
    excerpt: "列表页显示的一句摘要",
    content: `<p>正文 HTML：支持 h2 / h3 / p / ul / pre / code / blockquote / img</p>`
  }
*/
window.ARTICLES = [];

/* 杂物间 · 想法：短笔记
  { date: "2026-12-27", text: "一句话想法", tags: ["随想"] }
*/
window.IDEAS = [];

/* 杂物间 · 设计：作品 / 设计稿卡片
  {
    id: "design-id",
    title: "设计名称",
    badge: "2026",
    desc: "一两句说明",
    tags: ["Web", "CSS"],
    accent: { bg: "#e8f0fe", ink: "#173a64" },  // 卡片底色与文字色
    icon: "palette"                              // Material Symbols 图标名
  }
*/
window.DESIGNS = [];

/* 讨论区默认话题（已清空）。访客在本机发的新帖保存在 localStorage。
  {
    id: "t-xxx", title: "话题标题", author: "昵称", time: "2026-12-27",
    pinned: false, tags: [], body: "正文", replies: [{ name, time, text }]
  }
*/
window.TOPICS = [];
