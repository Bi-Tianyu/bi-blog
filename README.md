# 我的小站

仿 cubk.cn 风格的个人博客：Material 3（azure 配色）、零构建、纯静态 HTML/CSS/JS。
站点已部署在 GitHub Pages：<https://bi-tianyu.github.io/bi-blog/>。

> 当前内容状态：文章、想法、讨论区默认话题为空；设计板块有 `anw` 一条（文字 + 3 张图片）；讨论区和文章评论都已改用 Giscus。

## 五个板块

| 板块 | 路由 | 说明 |
| --- | --- | --- |
| 主页 | `#/` | 顶部说明文字 + 最近文章 / 想法 |
| 文章 | `#/articles`、`#/articles/<id>` | 长文列表、标签筛选、文章详情、底部 Giscus 评论 |
| 杂物间 | `#/study/ideas`、`#/study/designs`、`#/study/designs/<id>` | 顶部下拉二级菜单：想法（短笔记）、设计（作品卡片 → 详情页，先文字后图片） |
| 讨论区 | `#/forum` | Giscus 留言板（GitHub Discussions，term 固定为「留言板」） |
| 简介 | `#/about` | 昵称、一句话简介、信息、社交媒体 |

## 文件结构

```
index.html   页面骨架（顶栏、抽屉、搜索弹层、页脚）
style.css    全部样式（含浅色/深色主题变量）
fonts/       本地图标字体（Material Symbols 子集，31KB，离线可用）
data.js      站点配置、文章、想法、设计
app.js       Hash 路由、页面渲染、搜索、Giscus 挂载
assets/      设计图片（assets/designs/anw/）
```

## 改成你自己的

1. 打开 `data.js`，修改 `SITE`（昵称、简介、邮箱、社交链接等）后面的内容。
2. `ARTICLES` 增删文章：`id` 用于链接，`content` 直接写 HTML。
3. `IDEAS` 写短想法；`DESIGNS` 写设计卡片（`accent` 控制卡片底色和文字色；可选 `body` 详情文字和 `images` 图片列表，点击卡片进入 `#/study/designs/<id>` 详情页，先文字后图片，图片放 `assets/designs/<slug>/`）。
4. 讨论区用的是 Giscus 留言板，不需要在 `data.js` 里维护话题；在 GitHub Discussions 里管理留言即可。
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

> 讨论区（`#/forum`）是同一个 Giscus 组件的留言板：固定 `data-term="留言板"`，首次有人评论时 giscus bot 会在 `Announcements` 分类创建标题为「留言板」的 Discussion。Giscus 只支持 GitHub 账号登录，不支持匿名留言。

## 部署到 GitHub Pages（Bi-Tianyu/bi-blog）

仓库 `Bi-Tianyu/bi-blog` 是项目仓库，页面地址为 `https://bi-tianyu.github.io/bi-blog/`；所有资源都用相对路径，放在子路径下可直接工作。

已配置 GitHub Actions（`.github/workflows/pages.yml`）：`git push` 到 `main` 即自动部署，约 20–30 秒生效。首次需要在仓库 Settings → Pages → Source 选择 **GitHub Actions**。

## 当前限制

- 讨论区和文章评论区都基于 Giscus：访客必须有 GitHub 账号并登录才能发言；内容保存在仓库的 Discussions 中。
- 搜索是纯前端索引：索引在页面加载时建立，只搜文章、想法、设计。
- 文章和内容用 `data.js` 管理，内容多了之后建议迁移到 Markdown 文件 + 静态站点生成器。

## 下一步可选

- 接入静态站点生成器（Astro / Hugo）或保留零构建、加一个 Markdown 转 HTML 的构建脚本。
- 给留言板单独建一个 Discussion 分类（如 Comments），和文章讨论分开。
- 绑定自己的域名并开启 RSS。
