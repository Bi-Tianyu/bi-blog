/* ============================================================
  站点数据 — 改这里就能换成你自己的内容
   ============================================================ */

window.SITE = {
  name: "我的小站",
  nick: "站长",
  tagline: "这里是一名编程爱好者的个人主页，持续记录技术笔记、逆向分析、项目经验与随想。",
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

/* 文章：id / title / date / tags / excerpt / content(HTML) */
window.ARTICLES = [
  {
    id: "why-i-rewrote-my-blog",
    title: "为什么我又重写了一遍博客",
    date: "2026-12-22",
    tags: ["随笔", "前端"],
    excerpt: "旧博客用了三年，样式越来越沉。这次只保留五个板块，用回最朴素的 HTML/CSS/JS。",
    content: `
<p>这大概是第五次重写博客了。每次重写的理由都不太一样：第一次是刚学 HTML，第二次是换了框架，第三次是嫌框架太重，而这一次的理由很简单——旧站打开了半年没写一个字。</p>
<p>所以我决定把标准降到最低：<strong>五天之内能动笔</strong>。于是就有了现在这个站。</p>

<h2>只留五个板块</h2>
<ul>
  <li><strong>主页</strong>：一句话介绍 + 最近文章，够了。</li>
  <li><strong>文章</strong>：长内容，按时间倒序。</li>
  <li><strong>杂物间</strong>：想法和设计，两个二级菜单，装那些不成篇的东西。</li>
  <li><strong>讨论区</strong>：不让读者去别处吵架。</li>
  <li><strong>简介</strong>：我是谁。</li>
</ul>
<p>砍掉归档、标签页、友链瀑布流之后，导航栏一行就放得下了。以前总觉得少了什么，现在发现少的只是维护成本。</p>

<h2>技术选型：回到原点</h2>
<p>这次没有用构建工具。一个 <code>index.html</code>，一个样式表，一个数据文件，一个脚本，加起来不到 1500 行。</p>
<pre><code>index.html
style.css
data.js    ← 所有文章和想法的数据
app.js     ← 路由与渲染</code></pre>
<p>好处是改完刷新就能看到，不需要等构建；坏处是内容多了以后可能会手动到烦——那就等它真的多起来再说。</p>

<blockquote>
  <p>过度工程的问题不在于复杂，而在于它让你把时间花在博客上，而不是写作上。</p>
</blockquote>

<h2>风格上的一点坚持</h2>
<p>配色参照了 Material 3 的 azure 主题：白底、细分割线、圆角胶囊导航、克制的蓝色强调。深色模式跟着系统走，也可以手动切。正文宽度压在 720px 左右，中文一行的字数刚好。</p>
<p>就这样吧。下一个目标：先把这篇不要删掉。</p>`
  },
  {
    id: "java-obfuscator-notes",
    title: "逆向笔记：一次 Java 混淆器结构分析",
    date: "2026-12-15",
    tags: ["逆向", "Java"],
    excerpt: "记录一次对 Java 混淆器的拆解：反调试、字符串加密、控制流混淆各是怎么实现的。",
    content: `
<p>最近花了几天时间分析一个 Java 混淆器，把过程整理成笔记。内容以思路为主，不贴具体项目代码。</p>

<h2>反调试</h2>
<p>第一层是反调试。常见套路无非几种：检查 <code>java.lang.instrument</code> 是否加载、检测线程名、读取系统属性、用 <code>ManagementFactory</code> 遍历 VM 参数。</p>
<p>绕过方法也很朴素：在 <code>ClassLoader</code> 层面把相关调用重定向，或者干脆在 debug 环境里让这些检查返回假值。</p>

<h2>字符串加密</h2>
<p>字符串是静态分析里最直接的线索，所以混淆器会把它全加密。观察下来通常是这两类：</p>
<ul>
  <li><strong>全局查找表</strong>：所有字符串集中存放在一个静态数组里，调用处按索引取。</li>
  <li><strong>按方法加密</strong>：每个方法的字符串用独立的密钥解密，密钥和常量参数绑在一起，必须完整追踪参数传递链。</li>
</ul>
<p>第二类明显更麻烦，因为解密函数往往还混着整数常量混淆，需要先把常量计算还原成常量折叠。</p>

<h2>控制流混淆</h2>
<p>控制流部分主要看到了两种：一种是把顺序代码拆成状态机，用 <code>switch</code> 驱动；另一种是插入不透明的谓词，让反编译器推导出错误的跳转。</p>
<pre><code>// 还原前（示意）
int state = 0;
while (true) {
  switch (state) {
    case 0: ...; state = 3; break;
    case 3: ...; state = 7; break;
  }
}</code></pre>
<p>处理方式：先用常量传播和死代码消除简化，再做模式匹配，把状态机折叠回顺序执行。人工做的时候其实靠眼睛也行，就是慢。</p>

<h2>小结</h2>
<p>整个拆解过程最有用的习惯是：<strong>先找出哪些东西“不应该出现在正常代码里”</strong>，再顺着这些异常点看调用链。混淆器越激进，留下的痕迹反而越多。</p>`
  },
  {
    id: "browser-extension-pitfalls",
    title: "写浏览器扩展时踩过的几个坑",
    date: "2026-12-08",
    tags: ["前端", "笔记"],
    excerpt: "Manifest V3 下的 service worker 生命周期、消息传递与跨域请求，记几个真踩过的坑。",
    content: `
<p>前阵子写了一个小扩展，把几个容易忘的坑记下来。</p>

<h2>Service Worker 会随时休眠</h2>
<p>MV3 里后台脚本不再是常驻页面，而是事件驱动的 service worker。30 秒没有事件就挂了，内存里的变量全部清零。所以任何需要持久化的状态都得放进 <code>chrome.storage</code>，不能指望全局变量。</p>

<h2>消息传递的回调地狱</h2>
<p>popup、content script、background 三方通信，一定要统一消息格式，并且每个 <code>sendMessage</code> 都要处理“接收方不存在”的情况——比如 popup 已经关闭了。</p>
<pre><code>const res = await chrome.tabs.sendMessage(tab.id, { type: "PING" })
  .catch(() => null);
if (!res) { /* 页面可能没注入脚本 */ }</code></pre>

<h2>跨域请求要走后台</h2>
<p>content script 发请求受页面 CORS 限制。稳妥做法是把请求放在 background 里做，content script 只负责 DOM 和消息转发。</p>

<h2>还有权限</h2>
<p>权限能少给就少给。申请 <code>&lt;all_urls&gt;</code> 当然方便，但商店审核和用户信任都会打折扣。能用 <code>activeTab</code> 解决的，就不要动全站权限。</p>`
  },
  {
    id: "taste-of-toolchain",
    title: "论工具链的品味",
    date: "2026-11-30",
    tags: ["杂谈", "评论"],
    excerpt: "工具的好坏不只看功能表，更看它在不打扰你的时候有多安静。",
    content: `
<p>最近换了几套工具，发现评价一个工具链，功能清单只占一半，另一半是“脾气”。</p>

<h2>安静是一种功能</h2>
<p>好的工具在你不叫它的时候不出现：没有弹窗、没有自动更新打断、没有遥测请求、没有每次启动都提醒你登录。这些东西单看都很小，加在一起就是注意力税。</p>

<h2>可预测比聪明重要</h2>
<p>命令行工具尤其如此。输入同样的参数，应该得到同样的结果；报错要具体；不要自作主张地“帮你优化”。一个偶尔聪明但经常猜错意图的工具，用起来比一个笨但稳定的工具累得多。</p>

<h2>退出成本也要算进去</h2>
<p>数据是不是开放的格式？配置能不能版本管理？换机器的时候能不能只拷一个目录就恢复？这些问题在选型第一天最容易忽略，但在你要走的那天最要命。</p>
<blockquote><p>你选择的不是工具，而是三年后你能不能顺利地离开它。</p></blockquote>
<p>所以现在我的默认答案是：文本配置、标准格式、少一层是一层。</p>`
  },
  {
    id: "protocol-analysis-log",
    title: "一次协议分析的完整记录",
    date: "2026-11-21",
    tags: ["逆向", "协议"],
    excerpt: "从抓包到还原字段含义，再到写一个最小可用的客户端，记录一遍完整的分析流程。",
    content: `
<p>这次分析的是一个客户端与服务器之间的私有协议，流程比较典型，记录下来给以后参考。</p>

<h2>第一步：抓包与分层</h2>
<p>先按连接看流量，把长连接和短请求分开。长连接里通常是帧结构：长度前缀 + 消息类型 + 负载。先确认长度字段的字节序，再找消息类型字段的位置。</p>

<h2>第二步：字段猜义</h2>
<p>把同一类消息的包并排放在一起，变与不变一目了然。时间戳一般是 4 或 8 字节的整数，自增 ID 每次 +1，字符串前面跟着长度。剩下的可疑字段就构造输入做差分。</p>
<ul>
  <li>改一个字段值，看服务器有没有不同响应。</li>
  <li>删掉字段，看是报错还是被忽略。</li>
  <li>重复发送同一个包，看有没有幂等校验。</li>
</ul>

<h2>第三步：最小客户端</h2>
<p>协议摸清之后就写一个最小的客户端把登录和一次主要请求跑通。这一步能验证之前所有猜测，也是后续写自动化测试的基础。</p>
<pre><code>frame = len(payload).to_bytes(4, "big") + type_byte + payload
sock.sendall(frame)</code></pre>

<h2>提醒自己</h2>
<p>所有分析记录要随手写，尤其是失败的尝试——过两周你就会忘记为什么排除了那条路。</p>`
  },
  {
    id: "material3-design-notes",
    title: "Material 3 的留白与层级",
    date: "2026-11-10",
    tags: ["设计", "前端"],
    excerpt: "为什么 M3 看起来“松”？记几个 tokens 层面的理解：表面容器、色调层级和圆角。",
    content: `
<p>参考 Material 3 做这个站的时候，重新看了一遍它的色彩和层级体系，有几个点挺有意思。</p>

<h2>用“色调”代替阴影</h2>
<p>M3 更倾向于用 surface container 的不同明度来表达层级，而不是一味叠阴影。浅色模式下白色卡片放在略灰的底上，深色模式下则是越靠前的容器越亮。阴影只在浮层（菜单、对话框）上出现。</p>

<h2>圆角是有语法的</h2>
<ul>
  <li>按钮和导航项：全圆角（pill）。</li>
  <li>卡片：16–24px。</li>
  <li>输入框：12px 左右。</li>
</ul>
<p>统一之后界面会安静很多，不需要靠描边把每个东西圈起来。</p>

<h2>留白是内容的一部分</h2>
<p>正文行高给到 1.7–1.8，段落之间 16px，标题上下留足空隙。中文排版尤其吃行高和段距，挤一点就变成说明书。</p>
<p>另外，强调色只用在真正需要引导点击的地方：链接、当前导航项、主按钮。其余全部用中性色。</p>`
  }
];

/* 杂物间 · 想法：短笔记 */
window.IDEAS = [
  {
    date: "2026-12-23",
    text: "关于「完成度」：一个能跑起来的 60 分版本，比一个构思精妙的 0 分方案有价值，因为它可以被修改。",
    tags: ["随想"]
  },
  {
    date: "2026-12-18",
    text: "工具应该消失。用着顺手的时候你根本不会注意到它；只有当它开始刷存在感，你才会开始怀念另一把锤子。",
    tags: ["工具", "随想"]
  },
  {
    date: "2026-12-10",
    text: "读代码比写代码难。写的时候你只需要说服编译器，读的时候要说服自己相信一个陌生人的全部犹豫。",
    tags: ["随想", "编程"]
  },
  {
    date: "2026-11-29",
    text: "专注不是一种美德，是一种基础设施：需要没有被随时打断的环境，需要身体状态在线，也需要一点无聊的自由。",
    tags: ["随想"]
  },
  {
    date: "2026-11-15",
    text: "笔记的密度比长度重要。一条能被三个月后的自己直接复制走的命令，胜过十页抄来的教程。",
    tags: ["笔记"]
  }
];

/* 杂物间 · 设计：作品/设计稿卡片 */
window.DESIGNS = [
  {
    id: "material-blog-theme",
    title: "Material 3 个人博客主题",
    badge: "2026",
    desc: "就是你现在看到的这个站：白底、细分割线、胶囊导航，支持深浅色自动切换。",
    tags: ["Web", "CSS"],
    accent: { bg: "#e8f0fe", ink: "#173a64" },
    icon: "palette"
  },
  {
    id: "desktop-organizer",
    title: "桌面整理工具界面稿",
    badge: "2025",
    desc: "给本地文件整理工具做的界面探索：左侧分类、右侧磁贴，强调快速键盘操作。",
    tags: ["UI", "工具"],
    accent: { bg: "#fff3dc", ink: "#5c3d00" },
    icon: "grid_view"
  },
  {
    id: "cli-dashboard",
    title: "命令行仪表盘配色",
    badge: "2025",
    desc: "一套在深色终端下长时间看也不累的配色方案，用于日志检索与状态监控。",
    tags: ["配色", "CLI"],
    accent: { bg: "#1d2228", ink: "#d6e2ee" },
    icon: "terminal"
  }
];

/* 讨论区默认话题 */
window.TOPICS = [
  {
    id: "t-1",
    title: "大家现在的博客都用什么方案？",
    author: "路人甲",
    time: "2026-12-23",
    pinned: true,
    tags: ["站点", "闲聊"],
    body: "最近想把荒废很久的个人博客捡起来，看了看静态站点生成器、手写 HTML、还有无头 CMS，有点挑花眼。\n\n想问问大家现在都在用什么，为什么选它？",
    replies: [
      { name: "站长", time: "2026-12-23", text: "我现在用的是纯静态 HTML + 一个数据文件，改完刷新就能看。内容少的时候最省心。" },
      { name: "路过", time: "2026-12-24", text: "用 Hugo，主要是快，而且不用维护 Node 环境。" }
    ]
  },
  {
    id: "t-2",
    title: "有没有顺手的图片压缩工具推荐？",
    author: "青椒",
    time: "2026-12-19",
    pinned: false,
    tags: ["工具"],
    body: "写文章配图经常太大，想找一个批量压缩、能保留 EXIF 或者明确去掉 EXIF 的工具，最好命令行可用。",
    replies: [
      { name: "站长", time: "2026-12-19", text: "命令行可以试试 ImageMagick，批量用 mogrify；要更现代一点的也有基于 Rust 的小工具。" }
    ]
  },
  {
    id: "t-3",
    title: "个人博客还有必要保留 RSS 吗？",
    author: "一只猫",
    time: "2026-12-12",
    pinned: false,
    tags: ["站点"],
    body: "订阅器用户越来越少，但每次看后台还是有几十个订阅请求。留着吧觉得没人用，删了又觉得可惜。",
    replies: []
  }
];
