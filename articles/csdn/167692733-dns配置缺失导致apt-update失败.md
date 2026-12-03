---
id: "csdn-167692733"
title: "dns配置缺失导致apt update失败"
date: "2026-10-12"
category: "Linux"
tags: ["Linux"]
excerpt: "是 DNS 配置缺失，不是镜像站单独故障：resolvectl status 显示 eth0 没有 DNS scope，也没有默认 DNS 路由；/etc/resolv.conf 也显示 No DNS servers known。因此官方源和两个镜像都无法解析。然后执行DNS 解析测试，可以查看到这两个域名解析出了相应的ip地址。再次执行，可以发现不报错了。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/167692733"
---
# dns配置缺失导致apt update失败

> 本文由 CSDN RSS 导入。RSS 提供了文章元数据和摘要，完整正文请阅读[ CSDN 原文 ](https://blog.csdn.net/ASDQWE09876/article/details/167692733)。

## 摘要

是 DNS 配置缺失，不是镜像站单独故障：resolvectl status 显示 eth0 没有 DNS scope，也没有默认 DNS 路由；/etc/resolv.conf 也显示 No DNS servers known。因此官方源和两个镜像都无法解析。然后执行DNS 解析测试，可以查看到这两个域名解析出了相应的ip地址。再次执行，可以发现不报错了。
