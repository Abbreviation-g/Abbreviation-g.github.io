---
id: "csdn-162906356"
title: "使用msys2在windows上安装make"
date: "2026-07-15"
createdAt: "2026-07-15"
category: "windows"
tags: ["windows","make"]
excerpt: "MSYS2提供完整的Unix-like开发环境，包含GCC编译器和make工具链。打开MSYS2 UCRT64。偏好Linux式开发体验。需要完整GCC工具链。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162906356"
---

# 使用msys2在windows上安装make
> MSYS2提供完整的Unix-like开发环境，包含GCC编译器和make工具链。
>  适用场景
>  需要完整GCC工具链
>  跨平台开发需求
>  偏好Linux式开发体验

## 安装MSYS2

参考[使用msys2安装mingw](https://blog.csdn.net/asdqwe09876/article/details/162705300)

## 配置流程

打开MSYS2 UCRT64

1. 更新库

```bash
pacman -Syu
```

2. 安装make工具

```bash
pacman -S make
```

3. 环境变量配置（可选）  将 C:\msys64\usr\bin 添加至系统PATH变量
