# GitHub Pages 个人博客

## 站点

- 仓库：<https://github.com/Abbreviation-g/Abbreviation-g.github.io>
- 网站：<https://abbreviation-g.github.io/>
- 发布来源：`main` 分支仓库根目录（GitHub Pages）。
- 实现：纯 HTML、CSS 和 JavaScript，无需安装依赖或运行构建。

## 文章与分类

文章来源是 `articles/` 目录中的所有 Markdown 文件。前端通过 GitHub Git Trees API 递归发现 `.md` 文件，并从原始文件读取 Markdown 正文和 YAML front matter；`posts.json` 不再参与文章加载。

每篇文章的 front matter 至少包含 `category`，并可包含标题、日期、标签、摘要及原文链接。首页分类筛选和侧栏分类计数会按这些 Markdown 元数据自动生成。

- `articles/cpp-feature-guides/` 保存 C++ 标准特性文章。
- `articles/csdn/` 保存从旧 `posts.json` 迁移的 20 篇 CSDN 文章元数据与摘要。

CSDN RSS 不含完整正文，迁移文章保留摘要和 CSDN 原文链接。

## 在线创建和修改文章

1. 在首页点击“写文章”。
2. 粘贴仅授权当前仓库的 Fine-grained personal access token，并连接仓库。
3. 编辑标题、日期、分类、标签、摘要和 Markdown 正文。
4. 新文章保存为 `articles/` 下的 Markdown 文件；编辑文章会覆盖对应文件。
5. GitHub Pages 部署完成后即可看到更新。

创建 token 时仅选择 `Abbreviation-g/Abbreviation-g.github.io` 仓库，并只授予 **Contents: Read and write**。令牌只保存在当前页面内存中；页面刷新或关闭时会清除。
