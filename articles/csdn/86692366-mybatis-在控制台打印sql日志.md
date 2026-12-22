---
id: "csdn-86692366"
title: "mybatis 在控制台打印sql日志"
date: "2019-01-29"
createdAt: "2019-01-29"
category: "Mybatis"
tags: ["Mybatis"]
excerpt: "在application.yml（.properties）中增加配置，在控制台打印sql：mybatis configuration: log-impl: org.apache.ibatis.logging.stdout.StdOutImpl"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/86692366"
---

# mybatis 在控制台打印sql日志
在application.yml（.properties）中增加配置，在控制台打印sql：

```
mybatis
  configuration:
    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl 
```
