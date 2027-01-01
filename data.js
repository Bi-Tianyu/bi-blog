/* ============================================================
  站点数据 — 改这里就能换成你自己的内容
   ============================================================ */

window.SITE = {
  name: "我的小站",
  nick: "站长",
  tagline: "只是一个臭打游戏的",
  note: '最近读了cubk的文章"AI不会说人话是因为AI患上了疯牛病"看到了结语 于是有感而发 借助工具创作了这个博客 发一发自己的想法 仅此而已',
  email: "Bi_Tianyu@outlook.com",
  location: "河北",
  birth: "2008年",
  languages: "普通话（母语）",
  social: [
    { label: "QQ", text: "2774726945" },
    { label: "B站", url: "https://space.bilibili.com/641302197" },
    { label: "抖音", text: "21629885729" }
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
window.ARTICLES = [
  {
    id: "obs-wayland-hotkeys",
    title: "解决linux中 OBS 在 Wayland 下无法在后台捕获全局快捷键的问题",
    date: "2026-08-24",
    tags: ["OBS", "Linux", "Wayland"],
    excerpt: "一款 OBS Studio 插件，用于将 OBS 热键与 Wayland 全局快捷键门户集成。",
    content: `
<p><a href="https://github.com/leia-uwu/obs-wayland-hotkeys" target="_blank" rel="noopener">项目链接</a></p>
<p>一款 OBS Studio 插件，用于将 OBS 热键与 Wayland 全局快捷键门户集成。</p>
<h2>安装方法</h2>
<p>1 打开软件管理器或终端。</p>
<p>2 安装 <strong>OBS Studio</strong> Flatpak 版本。</p>
<p>3 在插件/扩展列表中查找 <strong>OBS Wayland Hotkeys</strong> 并安装它。</p>
<p><img src="assets/articles/obs-wayland-hotkeys/img1.png" alt="Wayland Hotkeys 插件安装界面"></p>
<p>Flatpak的安装请参考: <a href="https://flathub.org/en/setup" target="_blank" rel="noopener">https://flathub.org/en/setup</a></p>
<p><strong>OBS Studio</strong> Flatpak 版本 安装命令：<code>flatpak install flathub com.obsproject.Studio</code></p>
<p>插件安装命令：<code>flatpak install flathub com.obsproject.Studio.Plugin.WaylandHotkeys</code></p>
<h2>注意</h2>
<p>快捷键的添加应从</p>
<p><strong>系统设置 → 键盘 → 快捷键 → OBS Studio</strong> 进行修改。</p>
<p>如图示</p>
<p><img src="assets/articles/obs-wayland-hotkeys/img2.png" alt="系统设置 → 键盘 → 快捷键 → OBS Studio"></p>`
  }
];

/* 杂物间 · 想法：短笔记
  { date: "2026-12-27", text: "一句话想法", tags: ["随想"] }
  可选字段：title（标题）、html（受信任 HTML，例如嵌入视频的 iframe）
*/
window.IDEAS = [
  {
    date: "2027-01-02",
    title: "今年的穷小子",
    text: "这张图最狠的地方不是穷 是那只橘猫的表情 上句还在给自己立牌坊 下句就亲手拆台 中间连个过渡都懒得给 半睁的眼睛配一只白瓷杯 松弛到近乎敷衍 像月底查完余额还端着咖啡的我 黑底白字土得坦荡 画质糊得像偷拍 恰恰把假装体面四个字砸得稀碎 文案一正一反 节奏快到不给人喘气 自嘲拉满 笑完只剩沉默 比喊穷高级一百倍",
    tags: ["表情包"],
    html: '<p><img src="assets/ideas/cat-poor/cat.jpg" alt="我已经不是当年的穷小子了 我是今年的穷小子"></p>'
  },
  {
    date: "2026-12-27",
    title: "穷途末录",
    text: "",
    tags: ["视频"],
    html: '<div class="video-embed"><iframe src="//player.bilibili.com/player.html?isOutside=true&aid=117193585008429&bvid=BV1C8tg66Ezg&cid=41481079752&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe></div>'
  }
];

/* 杂物间 · 设计：作品 / 设计稿卡片
  {
    id: "design-id",
    title: "设计名称",
    badge: "2026",
    desc: "一两句说明",
    tags: ["Web", "CSS"],
    accent: { bg: "#e8f0fe", ink: "#173a64" },  // 卡片底色与文字色
    icon: "palette",                             // Material Symbols 图标名
    body: `<p>详情页文字（可选，HTML）</p>`,
    images: [                                    // 详情页图片（可选，显示在文字之后）
      { src: "assets/designs/xxx/a.png", alt: "说明", caption: "图注" }
    ]
  }
*/
window.DESIGNS = [
  {
    id: "anw",
    title: "ANW — 行政通告与仓储网",
    badge: "设定",
    desc: "Administrator Notice Warehouse 行政通告与仓储网 / Ascendant Nexus Worldwide 次级 升腾枢纽全球，以及 CSS、SOF、EPI 三个部门的标识。",
    tags: ["ANW", "设定", "标识"],
    accent: { bg: "#e3f3fc", ink: "#0a3a52" },
    icon: "grid_view",
    body: `
<p>Administrator Notice Warehouse 行政通告与仓储网</p>
<p>Ascendant Nexus Worldwide 次级 升腾枢纽全球</p>
<p>ANW Registered Asset / ANW Network | ANW 注册资产 / ANW 网络</p>
<p>Ethan Cole</p>
<ul>
  <li>ANW-CSS：战勤保障与物流管理部（战勤保障部）— CSS / 战保 / 后勤</li>
  <li>ANW-SOF：特勤安保与武器科研部（特勤武研部）— SOF / 武保 / 特勤</li>
  <li>ANW-EPI：多维度远征科考部（远征科考部）— EPI / 科考队 / 远征组</li>
</ul>
<p>联合授权的交战规则（ROE）：CSS（物流）、EPI（科学）和 SOF（安全）</p>`,
    images: [
      { src: "assets/designs/anw/ANW-CSS.png", alt: "ANW-CSS 标识", caption: "ANW-CSS · 战勤保障与物流管理部" },
      { src: "assets/designs/anw/ANW-EPI.png", alt: "ANW-EPI 标识", caption: "ANW-EPI · 多维度远征科考部" },
      { src: "assets/designs/anw/ANW-SOF.png", alt: "ANW-SOF 标识", caption: "ANW-SOF · 特勤安保与武器科研部" }
    ]
  }
];

/* 讨论区已改用 Giscus 留言板（挂在 GitHub Discussions），不再使用本地话题数据 */
window.TOPICS = [];
