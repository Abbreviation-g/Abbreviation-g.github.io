# Abbreviation-g 的个人博客

基于 GitHub Pages 的纯静态个人博客，保留项目导航，同时提供文章检索、分类浏览、阅读和在线编辑。

## 本地维护文章

打开仓库根目录的 `posts.json`，在 `posts` 数组中新增或修改文章：

```json
{
  "id": "my-first-post",
  "title": "文章标题",
  "date": "2026-12-03",
  "category": "开发",
  "tags": ["GitHub Pages", "随笔"],
  "excerpt": "文章摘要",
  "content": "# 正文标题\n\n这里写 Markdown 正文。",
  "source": "site",
  "sourceUrl": ""
}
```

提交到 `main` 后，GitHub Pages 会发布更新。

## 网页在线编辑

首页右上角选择“写文章”，连接 GitHub 后即可创建、修改文章。需要创建一个只授权此仓库的 Fine-grained personal access token，并授予 **Contents: Read and write**。令牌仅保存在当前页面内存中，刷新或关闭页面后需要重新连接。

在线保存通过 GitHub Contents API 修改 `posts.json`，因此保存后的文章会作为仓库提交发布。请勿在公共设备输入令牌。

## CSDN 初始内容

`posts.json` 收录了 CSDN RSS 提供的 20 篇近期文章元数据（标题、日期、分类、标签、摘要和原文链接）。RSS 没有提供正文；完整文章仍保留在 [CSDN 博客](https://blog.csdn.net/ASDQWE09876?type=blog)。

## 部署

仓库使用 GitHub Pages，从 `main` 分支根目录发布。页面由 `index.html`、`assets/site.css`、`assets/site.js` 和 `posts.json` 组成，无需安装依赖或构建。
