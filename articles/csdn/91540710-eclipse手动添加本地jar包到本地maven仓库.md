---
id: "csdn-91540710"
title: "eclipse手动添加本地jar包到本地maven仓库"
date: "2019-06-12"
createdAt: "2019-06-12"
category: "Maven"
tags: ["Maven"]
excerpt: "在使用maven进行构建项目时，有时候中央仓库不包含所需的jar包，就需要下载到本地后手动添加到本地仓库中。这里介绍下利用eclipse进行本地jar安装到maven本地仓库。在Eclipse项目中点击右键，选择import，如图：选中Maven下的Install or deply an artifact to a Maven reposeitory，然后点击Next按钮。如下图：这里安装..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/91540710"
---

# eclipse手动添加本地jar包到本地maven仓库
在使用maven进行构建项目时，有时候中央仓库不包含所需的jar包，就需要下载到本地后手动添加到本地仓库中。这里介绍下利用eclipse进行本地jar安装到maven本地仓库。

 在Eclipse项目中点击右键，选择import，如图：

 选中Maven下的Install or deply an artifact to a Maven reposeitory，然后点击Next按钮。

 如下图：

 这里安装的是百度Ueditor.jar包，Artifact file选择本地的jar包路径，group id、Artifact Id、Version要和jar本身对应pom.xml也需要匹配。

 最后点击Finish按钮完成配置。
 ---------------------  
 作者：凡梦_  
 来源：CSDN  
 原文：https://blog.csdn.net/mpegfour/article/details/79514079  
 版权声明：本文为博主原创文章，转载请附上博文链接！

参考： https://blog.csdn.net/weixin_39758376/article/details/83030212

命令方式安装 https://blog.csdn.net/moxiong3212/article/details/78767480
