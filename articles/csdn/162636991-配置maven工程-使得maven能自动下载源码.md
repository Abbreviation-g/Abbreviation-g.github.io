---
id: "csdn-162636991"
title: "配置maven工程，使得maven能自动下载源码"
date: "2026-07-06"
createdAt: "2026-07-06"
category: "maven"
tags: ["maven","java"]
excerpt: "【代码】配置maven工程，使得maven能自动下载源码。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162636991"
---

# 配置maven工程，使得maven能自动下载源码
在 pom.xml 里加：

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-dependency-plugin</artifactId>
    <version>3.6.1</version>
</plugin>
```

然后以后执行：

```bash
mvn dependency:sources
```
