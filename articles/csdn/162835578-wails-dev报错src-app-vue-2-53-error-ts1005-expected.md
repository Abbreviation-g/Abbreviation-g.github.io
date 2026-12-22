---
id: "csdn-162835578"
title: "wails dev报错src/App.vue(2,53): error TS1005: ‘；‘ expected."
date: "2026-07-13"
createdAt: "2026-07-13"
category: "vue.js"
tags: ["vue.js","golang","wails"]
excerpt: "wails初始化的项目报错，初始化之后的如下importfrom</</#logodisplay;width;height;margin;padding;;;;;"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162835578"
---

# wails dev报错src/App.vue(2,53): error TS1005: ‘；‘ expected.
## 1.报错

wails初始化的项目报错，

1. 初始化命令如下

```bash
wails init -n wails_study -t vue-ts
```

初始化之后的`src/App.vue`如下

```html
<script lang="ts" setup>
import HelloWorld from './components/HelloWorld.vue'</script>

<template>
  <img id="logo" alt="Wails logo" src="./assets/images/logo-universal.png"/>
  <HelloWorld/>
</template>

<style>
#logo {
  display: block;
  width: 50%;
  height: 50%;
  margin: auto;
  padding: 10% 0 0;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-origin: content-box;
}
</style>
```

2. 运行

```bash
wails dev
```

![在这里插入图片描述](/assets/csdn/images/97197dc2a8e421e806d2f901.png)

## 2.原因

已经找到直接原因： 被紧贴在 import 语句末尾，TypeScript 实际看到类似 …‘HelloWorld.vue’ 的连续语法，于是在 < 处报告“应有分号”。正常结构应让结束标签单独换行。
 修改`src/App.vue`如下

```html
<script lang="ts" setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <img id="logo" alt="Wails logo" src="./assets/images/logo-universal.png"/>
  <HelloWorld/>
</template>

<style>
#logo {
  display: block;
  width: 50%;
  height: 50%;
  margin: auto;
  padding: 10% 0 0;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-origin: content-box;
}
</style>
```
