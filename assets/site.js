(function () {
"use strict";
const repository = "Abbreviation-g/Abbreviation-g.github.io";
const apiRoot = "https://api.github.com/repos/" + repository;
const rawRoot = "https://raw.githubusercontent.com/" + repository + "/main/";
const one = function (selector) { return document.querySelector(selector); };
let posts = [], group = "全部", category = "全部", query = "", editing = null, activePost = null, token = "", toastTimer;

function esc(value) {
  return String(value == null ? "" : value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function dateLabel(value) {
  const parts = String(value || "").split("-");
  return parts.length === 3 ? parts[0] + " 年 " + Number(parts[1]) + " 月 " + Number(parts[2]) + " 日" : esc(value || "");
}
function normalize(post) {
  return { id:String(post.id || post.path || ""), path:String(post.path || ""), title:String(post.title || ""),
    date:String(post.date || post.createdAt || ""), createdAt:String(post.createdAt || post.date || ""), category:String(post.category || "随笔"),
    tags:Array.isArray(post.tags) ? post.tags.map(String) : [], excerpt:String(post.excerpt || ""),
    content:String(post.content || ""), source:String(post.source || "site"), sourceUrl:String(post.sourceUrl || "") };
}
function articleGroup(post) {
  return String(post.path || "").indexOf("articles/cpp-feature-guides/") === 0 ? "cpp_feature_guides" : "csdn";
}
function parseValue(value) {
  const raw = value.trim();
  if (!raw) return "";
  try { return JSON.parse(raw); } catch (error) { return raw; }
}
function parseArticle(path, source) {
  const cleanSource = String(source || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = cleanSource.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  const meta = {};
  let body = cleanSource;
  if (match) {
    match[1].split("\n").forEach(function (line) {
      const split = line.indexOf(":");
      if (split <= 0) return;
      meta[line.slice(0, split).trim()] = parseValue(line.slice(split + 1));
    });
    body = cleanSource.slice(match[0].length);
  }
  const filename = path.split("/").pop().replace(/\.md$/i, "");
  const heading = body.match(/^#\s+(.+)$/m);
  const standard = filename.match(/^cpp(11|14|17|20|23)_/i);
  const inferredCategory = standard ? "C++" + standard[1] : (path.indexOf("articles/csdn/") === 0 ? "CSDN" : "随笔");
  return normalize({ id:meta.id || path, path:path, title:meta.title || (heading ? heading[1] : filename),
    date:meta.date || meta.createdAt || "", createdAt:meta.createdAt || meta.date || "", category:meta.category || inferredCategory, tags:meta.tags || [],
    excerpt:meta.excerpt || "", content:body.trim(), source:meta.source || "site", sourceUrl:meta.sourceUrl || "" });
}
function frontMatter(post) {
  return ["---",
    "id: " + JSON.stringify(post.id),
    "title: " + JSON.stringify(post.title),
    "date: " + JSON.stringify(post.date),
    ...(post.source === "csdn" ? ["createdAt: " + JSON.stringify(post.createdAt || post.date)] : []),
    "category: " + JSON.stringify(post.category),
    "tags: " + JSON.stringify(post.tags),
    "excerpt: " + JSON.stringify(post.excerpt),
    "source: " + JSON.stringify(post.source),
    "sourceUrl: " + JSON.stringify(post.sourceUrl),
    "---", "", post.content.trim(), ""].join("\n");
}
function render() {
  const groups = ["全部", "cpp_feature_guides", "csdn"];
  const groupPosts = group === "全部" ? posts : posts.filter(function (post) { return articleGroup(post) === group; });
  const cats = ["全部"].concat(Array.from(new Set(groupPosts.map(function (post) { return post.category; }))).sort());
  one("#categoryFilters").innerHTML = '<div class="filter-group" aria-label="文章大类">' + groups.map(function (item) {
    return '<button class="filter' + (group === item ? " active" : "") + '" data-group-filter="' + esc(item) + '" type="button">' + esc(item) + "</button>";
  }).join("") + '</div><div class="filter-group filter-subgroups" aria-label="文章小类">' + cats.map(function (item) {
    return '<button class="filter' + (category === item ? " active" : "") + '" data-filter="' + esc(item) + '" type="button">' + esc(item) + "</button>";
  }).join("") + "</div>";
  one("#categoryFilters").querySelectorAll("[data-group-filter]").forEach(function (button) {
    button.addEventListener("click", function () { group = button.dataset.groupFilter; category = "全部"; render(); });
  });
  one("#categoryFilters").querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () { category = button.dataset.filter; render(); });
  });
  const counts = new Map();
  posts.forEach(function (post) { counts.set(post.category, (counts.get(post.category) || 0) + 1); });
  one("#categoryStats").innerHTML = groups.slice(1).map(function (groupName) {
    const groupCount = posts.filter(function (post) { return articleGroup(post) === groupName; }).length;
    const items = Array.from(counts.entries()).filter(function (pair) { return posts.some(function (post) { return articleGroup(post) === groupName && post.category === pair[0]; }); }).sort(function (a,b) { return b[1] - a[1]; });
    return '<li class="category-group"><div class="category-group-label"><span>' + esc(groupName) + '</span><span>' + groupCount + '</span></div><ul>' + items.map(function (pair) {
      return '<li><button data-side="' + esc(pair[0]) + '" data-side-group="' + esc(groupName) + '" type="button"><span>' + esc(pair[0]) + "</span><span>" + pair[1] + "</span></button></li>";
    }).join("") + '</ul></li>';
  }).join("");
  one("#categoryStats").querySelectorAll("[data-side]").forEach(function (button) {
    button.addEventListener("click", function () { group = button.dataset.sideGroup; category = button.dataset.side; render(); one("#articles").scrollIntoView({behavior:"smooth"}); });
  });
  one("#importedCount").textContent = String(posts.filter(function (post) { return post.source === "csdn"; }).length);
  const q = query.trim().toLowerCase();
  const list = posts.filter(function (post) {
    const groupOk = group === "全部" || articleGroup(post) === group;
    const categoryOk = category === "全部" || post.category === category;
    const text = [post.title,post.excerpt,post.category,post.tags.join(" "),post.content].join(" ").toLowerCase();
    return groupOk && categoryOk && (!q || text.includes(q));
  }).sort(function (a,b) { return (b.createdAt || b.date).localeCompare(a.createdAt || a.date) || a.path.localeCompare(b.path); });
  one("#postList").innerHTML = list.map(function (post) {
    const tags = post.tags.slice(0,3).map(function (tag) { return '<span class="tag">' + esc(tag) + "</span>"; }).join("");
    return '<button class="post-card" data-id="' + esc(post.id) + '" type="button"><span class="post-top"><span class="post-category">' + esc(post.category) + '</span><span class="post-date">' + dateLabel(post.date) + "</span></span><strong class=\"post-title\">" + esc(post.title) + '</strong><span class="post-excerpt">' + esc(post.excerpt || "打开文章查看正文与相关链接。") + '</span><span class="post-bottom"><span class="tags">' + tags + '</span><span class="post-arrow">↗</span></span></button>';
  }).join("");
  one("#postList").hidden = list.length === 0;
  one("#emptyState").hidden = list.length !== 0;
  one("#postsSummary").textContent = "显示 " + list.length + " / " + posts.length + " 篇文章";
  one("#postList").querySelectorAll("[data-id]").forEach(function (button) {
    button.addEventListener("click", function () { const post = posts.find(function (item) { return item.id === button.dataset.id; }); if (post) openReader(post); });
  });
}
function renderMarkdown(source) {
  if (!window.marked || !window.DOMPurify) return '<pre class="markdown-error">Markdown 渲染组件加载失败，请刷新页面重试。</pre>';
  const html = window.marked.parse(String(source), {gfm:true, breaks:false});
  return window.DOMPurify.sanitize(html, {ADD_ATTR:["target","rel","loading"]});
}
function highlightMarkdownCode(root) {
  if (!window.hljs) return;
  root.querySelectorAll("pre code").forEach(function (block) {
    window.hljs.highlightElement(block);
  });
}
function openReader(post) {
  activePost = post;
  const source = post.sourceUrl ? '<a class="button outline" href="' + esc(post.sourceUrl) + '" target="_blank" rel="noopener noreferrer">阅读原文 ↗</a>' : "";
  const body = post.content.trim() ? '<div class="reader-body">' + renderMarkdown(post.content) + "</div>" : '<div class="reader-note">这篇文章还没有正文，可以使用“编辑这篇文章”补充 Markdown 内容。</div>';
  one("#readerContent").innerHTML = '<div class="reader-meta"><span class="reader-category">' + esc(post.category) + "</span><span>" + dateLabel(post.date) + '</span></div><h2 id="readerTitle">' + esc(post.title) + "</h2>" + (post.excerpt && !post.content.includes(post.excerpt) ? '<div class="reader-excerpt">' + esc(post.excerpt) + "</div>" : "") + body + '<div class="reader-actions">' + source + '<button class="button outline" id="editCurrent" type="button">编辑这篇文章</button></div>';
  one("#readerModal").hidden = false;
  highlightMarkdownCode(one("#readerContent"));
  one("#readerModal").querySelectorAll(".reader-body pre").forEach(function (pre) {
    const button = document.createElement("button");
    button.type = "button"; button.className = "copy-code"; button.textContent = "复制代码";
    button.addEventListener("click", async function () {
      try { await navigator.clipboard.writeText(pre.querySelector("code")?.innerText || pre.innerText); button.textContent = "已复制"; }
      catch (error) { button.textContent = "复制失败"; }
      setTimeout(function () { button.textContent = "复制代码"; }, 1600);
    });
    pre.appendChild(button);
  });
  history.replaceState(null,"","#" + encodeURIComponent(post.id));
  one("#editCurrent").addEventListener("click",function () { closeReader(false); openEditor(post); });
}
function closeReader(clear) {
  one("#readerModal").hidden = true; activePost = null;
  if (clear !== false && location.hash) history.replaceState(null,"",location.pathname + location.search);
}
function message(text, kind) { one("#editorStatus").textContent = text || ""; one("#editorStatus").className = kind || ""; }
function setConnected(value) {
  one("#savePostButton").disabled = !value;
  one("#githubToken").hidden = value; one("#connectButton").hidden = value; one("#disconnectButton").hidden = !value;
  one("#connectionLabel").textContent = value ? "已连接到 GitHub" : "连接 GitHub 仓库";
  one("#tokenHelp").textContent = value ? "令牌只保存在当前页面内存；刷新或关闭页面后自动清除。" : "输入仅授予此仓库 Contents 读写权限的 Fine-grained token。令牌只保存在当前页面内存。";
}
function openEditor(post) {
  editing = post || null;
  one("#editorTitle").textContent = post ? "编辑文章" : "写一篇技术笔记";
  one("#postTitle").value = post ? post.title : "";
  one("#postDate").value = post ? post.date : new Date().toISOString().slice(0,10);
  one("#postCategory").value = post ? post.category : "";
  one("#postTags").value = post ? post.tags.join(", ") : "";
  one("#postExcerpt").value = post ? post.excerpt : "";
  one("#postContent").value = post ? post.content : "";
  message(post && post.source === "csdn" ? "保存后会更新 articles/csdn 下的 Markdown 文件。" : "", "");
  one("#editorModal").hidden = false;
  if (token) one("#postTitle").focus(); else one("#githubToken").focus();
}
function apiHeaders() {
  const headers = {"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"};
  if (token) headers.Authorization = "Bearer " + token;
  return headers;
}
function contentsUrl(path) {
  return apiRoot + "/contents/" + path.split("/").map(encodeURIComponent).join("/");
}
async function connect() {
  const value = one("#githubToken").value.trim();
  if (!value) { message("请先粘贴 Fine-grained token。","error"); one("#githubToken").focus(); return; }
  one("#connectButton").disabled = true; message("正在验证仓库访问权限…","");
  try {
    const response = await fetch(apiRoot + "/contents/articles?ref=main", {headers:{"Accept":"application/vnd.github+json","Authorization":"Bearer " + value,"X-GitHub-Api-Version":"2022-11-28"},cache:"no-store"});
    if (!response.ok) throw new Error("permission");
    token = value; one("#githubToken").value = ""; setConnected(true); message("连接成功。新文章将保存为 articles 下的 Markdown 文件。","success");
  } catch (error) { message("连接失败。请确认 token 授予本仓库 Contents 读写权限。","error"); }
  finally { one("#connectButton").disabled = false; }
}
function encode64(value) {
  const bytes = new TextEncoder().encode(value); let binary = "";
  for (let i=0;i<bytes.length;i+=0x8000) binary += String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
  return btoa(binary);
}
function slugify(value) {
  return String(value || "article").normalize("NFKC").trim().toLowerCase()
    .replace(/[\/\\]+/g, "-").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "").slice(0,80) || "article";
}
async function ensureArticleIndexed(filePath) {
  const indexPath = "articles/index.json", url = contentsUrl(indexPath);
  const read = await fetch(url + "?ref=main", {headers:apiHeaders(),cache:"no-store"});
  if (!read.ok) throw new Error("index-read");
  const entry = await read.json();
  const binary = atob(String(entry.content || "").replace(/\s/g, ""));
  const bytes = Uint8Array.from(binary, function (character) { return character.charCodeAt(0); });
  const manifest = JSON.parse(new TextDecoder().decode(bytes));
  const files = Array.isArray(manifest.files) ? manifest.files.slice() : [];
  if (files.includes(filePath)) return;
  files.push(filePath);
  files.sort();
  const payload = {message:"更新文章索引",content:encode64(JSON.stringify(Object.assign({},manifest,{files:files}),null,2)+"\n"),branch:"main",sha:entry.sha};
  const write = await fetch(url, {method:"PUT",headers:Object.assign(apiHeaders(),{"Content-Type":"application/json"}),body:JSON.stringify(payload)});
  if (!write.ok) throw new Error("index-write");
}
async function save(event) {
  event.preventDefault();
  if (!token) { message("先连接 GitHub，再保存文章。","error"); one("#githubToken").focus(); return; }
  const title = one("#postTitle").value.trim(), cat = one("#postCategory").value.trim();
  if (!title || !cat) { message("请填写文章标题和分类。","error"); return; }
  const date = one("#postDate").value || new Date().toISOString().slice(0,10);
  const filePath = editing && editing.path ? editing.path : "articles/" + date + "-" + slugify(title) + "-" + Math.random().toString(36).slice(2,7) + ".md";
  const post = normalize({id:editing ? editing.id : filePath, path:filePath, title:title, date:date, category:cat,
    tags:one("#postTags").value.split(/[,，]/).map(function (x) { return x.trim(); }).filter(Boolean),
    excerpt:one("#postExcerpt").value.trim(), content:one("#postContent").value,
    source:editing ? editing.source : "site", sourceUrl:editing ? editing.sourceUrl : ""});
  one("#savePostButton").disabled = true; message("正在提交 Markdown 到 GitHub…","");
  let indexWarning = false;
  try {
    const url = contentsUrl(filePath);
    let sha = "";
    if (editing) {
      const read = await fetch(url + "?ref=main", {headers:apiHeaders(),cache:"no-store"});
      if (!read.ok) throw new Error("read");
      sha = (await read.json()).sha || "";
    }
    const payload = {message:(editing ? "更新博客：" : "新增博客：") + title, content:encode64(frontMatter(post)), branch:"main"};
    if (sha) payload.sha = sha;
    const write = await fetch(url, {method:"PUT",headers:Object.assign(apiHeaders(),{"Content-Type":"application/json"}),body:JSON.stringify(payload)});
    if (!write.ok) {
      if (write.status === 409 || write.status === 422) throw new Error("conflict");
      throw new Error("write");
    }
    await write.json();
    try { await ensureArticleIndexed(filePath); } catch (error) { indexWarning = true; }
    const index = posts.findIndex(function (item) { return item.path === filePath; });
    if (index >= 0) posts[index] = post; else posts.unshift(post);
    posts.sort(function (a,b) { return b.date.localeCompare(a.date); });
    category = "全部"; query = ""; one("#searchInput").value = ""; render(); one("#editorModal").hidden = true;
    showToast(indexWarning ? "文章已保存，但文章索引更新失败；请稍后重新保存。" : "Markdown 已写入 articles/。Pages 部署后即可看到更新。");
  } catch (error) {
    message(error.message === "conflict" ? "保存冲突：同名文件已存在或远端内容已变化，请刷新后重试。" : "保存失败。请检查仓库权限和网络后重试。","error");
    one("#savePostButton").disabled = false;
  }
}
async function loadArticles() {
  if (location.protocol === "file:" && window.LOCAL_ARTICLES) {
    const localFiles = Object.keys(window.LOCAL_ARTICLES);
    updateScanProgress(0, localFiles.length);
    posts = localFiles.map(function (path, index) {
      updateScanProgress(index + 1, localFiles.length);
      return parseArticle(path, window.LOCAL_ARTICLES[path]);
  }).sort(function (a,b) { return (b.createdAt || b.date).localeCompare(a.createdAt || a.date) || a.path.localeCompare(b.path); });
    render();
    finishScanProgress(posts.length);
    return;
  }
  const indexResponse = await fetch(new URL("articles/index.json", document.baseURI), {cache:"no-store"});
  if (!indexResponse.ok) throw new Error("index");
  const manifest = await indexResponse.json();
  const files = Array.isArray(manifest.files) ? manifest.files : [];
  if (!files.length) throw new Error("index");
  updateScanProgress(0, files.length);
  let next = 0;
  const loaded = new Array(files.length), failures = [];
  async function worker() {
    while (next < files.length) {
      const index = next++, path = files[index];
      if (typeof path !== "string" || !/^articles\/.*\.md$/i.test(path)) { failures.push(String(path || "invalid index entry")); updateScanProgress(index + 1, files.length); continue; }
      try {
        const encodedPath = path.split("/").map(encodeURIComponent).join("/");
        const response = await fetch(rawRoot + encodedPath, {cache:"no-store"});
        if (!response.ok) throw new Error("markdown");
        loaded[index] = parseArticle(path, await response.text());
      } catch (error) { failures.push(path); }
      updateScanProgress(index + 1, files.length);
    }
  }
  await Promise.all(Array.from({length:Math.min(8,files.length)},worker));
  posts = loaded.filter(Boolean).sort(function (a,b) { return b.date.localeCompare(a.date); });
  render();
  finishScanProgress(posts.length);
  if (failures.length) showToast(failures.length + " 篇 Markdown 暂时无法读取，请刷新重试。");
}
function updateScanProgress(done, total) {
  const wrap = one("#scanProgressWrap"), bar = one("#scanProgress"), label = one("#scanProgressLabel");
  if (!wrap || !bar || !label) return;
  wrap.hidden = false; bar.max = Math.max(1, total); bar.value = done;
  label.textContent = total ? Math.round(done / total * 100) + "%（" + done + "/" + total + "）" : "0%";
}
function finishScanProgress(count) {
  const wrap = one("#scanProgressWrap"), label = one("#scanProgressLabel");
  if (!wrap || !label) return;
  label.textContent = "扫描完成 · " + count + " 篇";
  setTimeout(function () { wrap.hidden = true; }, 1200);
}
function showToast(text) {
  const node = one("#toast"); node.textContent = text; node.hidden = false; clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { node.hidden = true; },3600);
}
function closeEditor() { one("#editorModal").hidden = true; message("",""); }
function setup() {
  const savedTheme = localStorage.getItem("blog-theme");
  document.documentElement.dataset.theme = savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  one("#currentYear").textContent = String(new Date().getFullYear());
  one("#themeToggle").addEventListener("click",function () { const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = next; localStorage.setItem("blog-theme",next); });
  one("#writeButton").addEventListener("click",function () { openEditor(null); });
  one("#connectButton").addEventListener("click",connect);
  one("#disconnectButton").addEventListener("click",function () { token = ""; setConnected(false); message("已断开连接。",""); });
  one("#postForm").addEventListener("submit",save);
  one("#searchInput").addEventListener("input",function () { query = this.value; render(); });
  one("#resetFilters").addEventListener("click",function () { group = "全部"; category = "全部"; query = ""; one("#searchInput").value = ""; render(); });
  document.querySelectorAll("[data-close-reader]").forEach(function (b) { b.addEventListener("click",function () { closeReader(); }); });
  document.querySelectorAll("[data-close-editor]").forEach(function (b) { b.addEventListener("click",closeEditor); });
  document.addEventListener("keydown",function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); one("#searchInput").focus(); }
    if (event.key === "Escape") { if (!one("#readerModal").hidden) closeReader(); if (!one("#editorModal").hidden) closeEditor(); }
  });
  one("#postsSummary").textContent = "正在扫描 articles/ 下的 Markdown…";
  loadArticles().catch(function () { posts = []; render(); showToast("文章列表暂时无法加载，请稍后刷新。"); });
}
setup();
})();
