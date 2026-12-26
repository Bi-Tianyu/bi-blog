# 我的小站

仿 cubk.cn 风格的个人博客：Material 3（azure 配色）、零构建、纯静态 HTML/CSS/JS。
站点已部署在 GitHub Pages：<https://bi-tianyu.github.io/bi-blog/>。

> 当前内容状态：文章、想法、设计卡片和讨论区默认话题均为空（示例内容已全部删除），`data.js` 里保留了各内容类型的填写格式示例。

## 五个板块

| 板块 | 路由 | 说明 |
| --- | --- | --- |
| 主页 | `#/` | 个人介绍 + 最近文章 / 想法 / 讨论 |
| 文章 | `#/articles`、`#/articles/<id>` | 长文列表、标签筛选、文章详情 |
| 杂物间 | `#/study/ideas`、`#/study/designs` | 顶部下拉二级菜单：想法（短笔记）、设计（作品卡片） |
| 讨论区 | `#/forum`、`#/forum/<id>` | 话题列表、发帖、帖子详情与回复 |
| 简介 | `#/about` | 个人信息、社交链接、站点说明 |

## 文件结构

```
index.html   页面骨架（顶栏、抽屉、搜索弹层、页脚）
style.css    全部样式（含浅色/深色主题变量）
fonts/       本地图标字体（Material Symbols 子集，31KB，离线可用）
data.js      站点配置、文章、想法、设计、默认话题
app.js       Hash 路由、页面渲染、搜索、讨论区交互
```

## 改成你自己的

1. 打开 `data.js`，修改 `SITE`（昵称、简介、邮箱、社交链接等）后面的内容。
2. `ARTICLES` 增删文章：`id` 用于链接，`content` 直接写 HTML。
3. `IDEAS` 写短想法；`DESIGNS` 写设计卡片（`accent` 控制卡片底色和文字色；可选 `body` 详情文字和 `images` 图片列表，点击卡片进入 `#/study/designs/<id>` 详情页，先文字后图片）。
4. `TOPICS` 是讨论区默认话题（现已清空；访客在本机发帖或回复会存进 localStorage）。
5. 站点名称出现在 `index.html` 的 `brandName` / `footerName` 占位，`app.js` 加载时会用 `SITE.name` 覆盖。

## 本地预览

直接双击 `index.html` 即可（Hash 路由不依赖服务器）。也可以：

```bash
cd /home/bit/ai-home/work/blog
python3 -m http.server 8765 --bind 127.0.0.1
# 打开 http://127.0.0.1:8765/
```

## 评论区（Giscus）

文章页底部已接入 Giscus 挂载逻辑（`app.js` 的 `mountGiscus` + `style.css` 的 `.comments`）：

- 每篇文章以文章 `id` 作为 term（`data-mapping="specific"`），对应一个 GitHub Discussion 线程。
- 主题切换时会向 iframe 发送 `setConfig.theme`，深浅色跟随站点。
- 配置在 `data.js` 的 `window.GISCUS`，`repo / repoId / category / categoryId` 任一为空时不显示评论区。
- 当前已配置：`Bi-Tianyu/bi-blog`，分类 `Announcements`（仓库 ID `R_kgDOWiq19A`，分类 ID `DIC_kwDOWiq19M4DObVU`）。
- 深色模式下使用 giscus 的 `transparent_dark` 主题，和页面背景融合。

启用步骤：

1. 在 GitHub 建一个**公开**仓库（如 `username.github.io` 或 `blog`），上传本目录的静态文件。
2. 仓库 Settings → Features 勾选 **Discussions**。
3. 安装 giscus app：<https://github.com/apps/giscus> → 选择该仓库。
4. 打开 <https://giscus.app/zh-CN>，填入仓库并选择 Discussion 分类（如 `Announcements` 或新建 `Comments`），页面会生成带 `data-repo` / `data-repo-id` / `data-category` / `data-category-id` 的脚本，把这四个值填进 `data.js` 的 `GISCUS`。
5. 推送到 GitHub Pages 后，用户在文章底部用 GitHub 账号登录即可评论。

> 注意：Giscus 只负责「每个页面/每篇文章」的评论区。现在的「讨论区」板块是多话题列表，仍只存在访问者浏览器本地；要公开互发帖需要 Waline / Supabase / Workers 之类后端。

## 部署到 GitHub Pages（Bi-Tianyu/bi-blog）

仓库 `Bi-Tianyu/bi-blog` 是项目仓库，页面地址为 `https://bi-tianyu.github.io/bi-blog/`；所有资源都用相对路径，放在子路径下可直接工作。

1. 把 `index.html`、`style.css`、`data.js`、`app.js`、`README.md` 和整个 `fonts/` 目录上传到仓库根目录（GitHub 仓库页 Add file → Upload files，或 `git push`）。
2. 仓库 Settings → Pages → Build and deployment：Source 选 `Deploy from a branch`，Branch 选 `main` + `/ (root)`，Save。
3. 等 1–2 分钟，访问 `https://bi-tianyu.github.io/bi-blog/`。
4. 文章评论区已接好 Giscus，部署后直接用 GitHub 账号登录即可评论；首次评论时 giscus bot 会在 `Announcements` 分类自动创建 Discussion。

## 当前限制（原型阶段）

- 讨论区和搜索都是纯前端：讨论内容存在各自浏览器的 localStorage，换设备/换浏览器不同步；搜索索引在页面加载时建立。
- 没有真正的 RSS / 后台管理；RSS 链接目前只是占位。
- 文章用 `data.js` 管理，内容多了之后建议迁移到 Markdown 文件 + 静态站点生成器。

## 下一步可选

- 接入静态站点生成器（Astro / Hugo）或保留零构建、加一个 Markdown 转 HTML 的构建脚本。
- 讨论区接真实后端（Cloudflare Workers + D1 / Supabase / 自建 API）。
- 部署到 Cloudflare Pages 或 GitHub Pages，绑定自己的域名并开启 RSS。
