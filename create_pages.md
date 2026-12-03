# GitHub Pages 个人博客

## 站点

- 仓库：<https://github.com/Abbreviation-g/Abbreviation-g.github.io>
- 网站：<https://abbreviation-g.github.io/>
- 发布来源：`main` 分支的仓库根目录（GitHub Pages）。
- 实现：纯 HTML、CSS 和 JavaScript，无需安装依赖或运行构建命令。

## 博客功能

首页支持按关键词搜索、按分类筛选、标签展示、文章阅读、深浅色主题，以及在线创建和编辑文章。文章数据保存在根目录的 `posts.json`。正文使用 Markdown，阅读器支持标题、段落、列表、引用、代码块、行内代码、粗体、斜体和 HTTP/HTTPS 链接。

功能布局参考了常见的 GitHub 博客项目：

- [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy)：分类、标签、搜索、主题切换和文章阅读体验。
- [Hexo](https://github.com/hexojs/hexo)：以 Markdown 组织和维护文章。

本站保持免构建的 GitHub Pages 结构，文章保存在 JSON 文件中。

## 在线创建和修改文章

1. 在首页点击“写文章”。
2. 粘贴一个 Fine-grained personal access token，并连接仓库。
3. 编辑标题、日期、分类、标签、摘要和 Markdown 正文。
4. 保存后，GitHub 会把更新写入 `posts.json` 并创建提交；Pages 完成部署后即可看到更新。

创建 token 时仅选择 `Abbreviation-g/Abbreviation-g.github.io` 仓库，并只授予 **Contents: Read and write**。令牌只保存在当前页面的内存中；页面刷新或关闭时会清除。也可以直接编辑 `posts.json` 并提交到 `main`。

## CSDN 初始文章

`posts.json` 导入了 CSDN RSS 返回的 20 篇近期文章元数据，包括标题、日期、分类、标签、摘要和原文链接。RSS 未返回正文，完整文章仍在 [CSDN 博客](https://blog.csdn.net/ASDQWE09876?type=blog)。打开导入文章可跳转原文；也可在编辑器中补充正文并保存到本站。
