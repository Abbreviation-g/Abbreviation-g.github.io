---
id: "csdn-162668664"
title: "使用mingw下载器安装配置mingw"
date: "2026-07-07"
createdAt: "2026-07-07"
category: "CMake/构建"
tags: ["mingw"]
excerpt: "【代码】使用mingw下载器安装配置mingw。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162668664"
---

# 使用mingw下载器安装配置mingw
> MinGW.org 旧工具链，mingw-get update/upgrade 只能升级到它仓库里提供的最新版本。你本机的 mingw-get catalog 里 GCC 最高就是 6.3.0-1
>  如果你想用新的 GCC，建议安装 MSYS2 / MinGW-w64

## 1.下载

1. 下载mingw-get-setup.exe mingw project  点击Download ![在这里插入图片描述](/assets/csdn/images/ecc0b0467dfc0f756cc53143.png)  下载完成后，打开 mingw-get-setup.exe
2. 使用 mingw-get-setup.exe  点击Install ![在这里插入图片描述](/assets/csdn/images/edd6b44da37c8addb973aee2.png)  点击Continue ![在这里插入图片描述](/assets/csdn/images/b0b5fe65ea2bf034ff6c5e59.png)  由于我已经安装了旧版本的mingw，因此会有提示我如何处理旧版本，此处我选择卸载旧版本 ![在这里插入图片描述](/assets/csdn/images/46770f3d7d715ee996481530.png)  即会开始安装 ![在这里插入图片描述](/assets/csdn/images/7338e6bd76bb846e7a2fdbde.png)  下载完成后，点击Continue ![在这里插入图片描述](/assets/csdn/images/101e63463baa50515f02fd85.png)  即会打开组件选择，勾选mingw32-base, mingw32-gcc-g++, msys-base三个组件，然后点击Instllation->Update Catalogue ![在这里插入图片描述](/assets/csdn/images/2520fec293954f7c6b4cb71a.png)  等待进度条走完 ![在这里插入图片描述](/assets/csdn/images/f27db6241161aeaac8ed595d.png)

## 3.配置环境变量

将`C:\MinGW\bin`配置到PATH环境变量
