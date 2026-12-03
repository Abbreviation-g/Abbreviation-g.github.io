# 创建 GitHub Pages 个人主页：完整步骤

> 记录本次实际创建与发布过程。更新时间：2026-12-03。

## 最终结果

- GitHub 仓库：[Abbreviation-g/Abbreviation-g.github.io](https://github.com/Abbreviation-g/Abbreviation-g.github.io)
- 个人主页：[https://abbreviation-g.github.io](https://abbreviation-g.github.io/)
- 发布方式：GitHub Pages 从 `main` 分支的仓库根目录部署。
- 页面实现：纯 HTML 与 CSS，不需要前端框架或构建命令。
- 页面目前收录三个公开学习仓库：`learning`、`learning2`、`learning_cpp_vscode`。

## 1. 确认站点类型和命名

GitHub Pages 的用户站点仓库使用 `<GitHub用户名>.github.io` 命名。账号是 `Abbreviation-g`，所以仓库名为：

```text
Abbreviation-g.github.io
```

用户站点直接发布到 `https://abbreviation-g.github.io/`。本次选择公开仓库，以便主页访客能够访问页面及其中链接的公开代码。

## 2. 盘点学习类仓库并整理简介

先查看账号拥有的仓库，核对仓库名称、可见性、说明和 README，再判断是否属于个人学习项目。页面文案根据仓库内容归纳，并链接到原仓库。

本次页面收录：

| 仓库 | 页面简介 |
| --- | --- |
| [learning](https://github.com/Abbreviation-g/learning) | Java、Maven、Eclipse PDE、WebSocket 等学习笔记与实验集合。 |
| [learning2](https://github.com/Abbreviation-g/learning2) | Eclipse PDE / OSGi 插件实验，包含 PDE 插件工程结构。 |
| [learning_cpp_vscode](https://github.com/Abbreviation-g/learning_cpp_vscode) | 按 C++11、C++14、C++17、C++20 和 C++23 整理标准特性示例，并附 VS Code 工程指南。 |

主页是公开页面，因此本次只列出公开仓库，没有公开私有仓库的名称或简介。若要把私有项目也展示出来，应先确认这些信息可以公开。

## 3. 创建用户站点仓库

在 GitHub 右上角选择 **New repository**，填写：

1. Owner：`Abbreviation-g`
2. Repository name：`Abbreviation-g.github.io`
3. Visibility：**Public**
4. Description：`个人学习项目索引 · GitHub Pages`

本次先创建空仓库，随后通过 GitHub 文件提交接口添加首页；第一次提交建立了 `main` 分支。也可以在创建仓库时勾选 Add a README，再继续添加首页。

## 4. 编写主页

在仓库根目录添加 `index.html)。GitHub Pages 会将它作为站点首页。

本次主页包括：

- 中文页面标题、摘要和分享元数据。
- 个人主页导航、项目总览和学习项目卡片。
- 每个项目的简介、主题标签、仓库链接；C++ 项目还链接到现有项目指南。
- 内嵌 CSS 布局，支持窄屏显示、语义化标题和减少动态效果偏好。
- 不依赖外部字体、图片、JavaScript 或前端构建工具。

同时添加 `README.md)，说明仓库用途、收录项目和 Pages 发布来源。页面内容与 README 均可在仓库中直接查看和维护。

## 5. 设置 GitHub Pages 发布来源

打开仓库 **Settings → Pages**，在 **Build and deployment** 下设置：

1. Source：**Deploy from a branch**
2. Branch：`main`
3. Folder：`/(root)`
4. 选择 **Save**（若设置已显示为 `main` 和 `/(root)`，无需重复保存）。

本次打开设置时，GitHub 已显示从 `main` 分支根目录构建，因此无需再改动设置。

## 6. 等待部署并检查页面

提交文件后访问 `https://abbreviation-g.github.io/`。首次部署或后续更新可能需要几分钟；GitHub 快速入门提示，推送后最多可能需要 10 分钟。

本次已在浏览器中确认：

- 网站可通过 HTTPS 打开，页面标题正确。
- 三个项目的名称、简介和链接均已显示。
- 页面布局正常，窄屏样式由 CSS 媒体查询处理。

## 7. 后续更新方式

新增公开学习项目时，在 `index.html` 中增加一张项目卡片，并同步更新 `README.md` 的收录清单。提交到 `main` 后，Pages 会自动重新部署。

使用 Git Bash 更新时可按以下流程操作：

```bash
git clone https://github.com/Abbreviation-g/Abbreviation-g.github.io.git
cd Abbreviation-g.github.io

# 编辑 index.html、README.md 或本说明文档
git add index.html README.md create_pages.md
git commit -m "Update learning archive"
git push origin main
```

如果页面没有更新，先确认提交已进入 `main`、`index.html` 位于仓库根目录，并在仓库的 Pages / Actions 页面检查最新部署状态；再等待缓存和构建完成后刷新站点。

## 参考

- [GitHub Pages 快速入门（中文）](https://docs.github.com/zh/pages/quickstart)：用户站点仓库命名、从分支发布以及检查站点的官方步骤。
