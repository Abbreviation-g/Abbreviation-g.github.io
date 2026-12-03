# Abbreviation-g 的个人博客

基于 GitHub Pages 的纯静态个人博客，保留项目导航，并支持文章搜索、分类浏览、阅读和在线编辑。

## 文章文件

博客以 `articles/` 下的 Markdown 文件作为文章来源，会递归扫描所有 `.md` 文件。前端通过 GitHub 仓库树接口发现文章，再读取对应的原始 Markdown；不再从 `posts.json` 加载文章。

每篇文章在文件开头用 YAML front matter 保存分类和展示信息：

```markdown
---
id: "my-first-post"
title: "文章标题"
date: "2026-12-03"
category: "开发"
tags: ["GitHub Pages", "随笔"]
excerpt: "文章摘要"
source: "site"
sourceUrl: ""
---

# 正文标题

这里写 Markdown 正文。
```

当前目录：

- `articles/cpp-feature-guides/`：C++11、C++14、C++17、C++20、C++23 特性文档。
- `articles/csdn/`：从原有 `posts.json` 迁移的 20 篇 CSDN 文章摘要和元数据。

分类筛选和侧栏分类数量从 Markdown front matter 的 `category` 字段自动生成。

## 网页在线编辑

首页点击“写文章”，连接 GitHub 后即可创建或修改文章。需要一个只授权此仓库的 Fine-grained personal access token，并授予 **Contents: Read and write**。新文章会保存为 `articles/` 下的 Markdown 文件；编辑已有文章会更新对应文件。令牌只保存在当前页面内存中，刷新或关闭页面后需要重新连接。

## CSDN 初始内容

原先 `posts.json` 中的 20 篇 CSDN 记录已迁移到 `articles/csdn/`。每篇 Markdown 包含原有标题、日期、分类、标签、摘要和原文链接。CSDN RSS 没有提供完整正文，完整文章仍在 [CSDN 博客](https://blog.csdn.net/ASDQWE09876?type=blog)。

## 部署

仓库使用 GitHub Pages，从 `main` 分支根目录发布。页面由 `index.html`、`assets/site.css`、`assets/site.js` 和 `articles/**/*.md` 组成，无需本地构建。
