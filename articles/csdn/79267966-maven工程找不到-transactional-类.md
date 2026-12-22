---
id: "csdn-79267966"
title: "Maven工程找不到@Transactional 类"
date: "2018-02-06"
createdAt: "2018-02-06"
category: "JavaWeb"
tags: ["JavaWeb"]
excerpt: "错误提示如下The import org.springframework.transaction.annotation.Transactional cannot be resolved原因分析：选择的spring版本改为4.3.2.RELEASE<dependency> <groupId>org.springframework</gro..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/79267966"
---

# Maven工程找不到@Transactional 类
错误提示如下

```html
The import org.springframework.transaction.annotation.Transactional cannot be resolved
```

原因分析：

选择的spring版本改为4.3.2.RELEASE

```html
   <dependency>
			<groupId>org.springframework</groupId>
			<artifactId>spring-webmvc</artifactId>
			<version>4.3.2.RELEASE</version>
		</dependency>
		<dependency>
			<groupId>org.springframework</groupId>
			<artifactId>spring-tx</artifactId>
			<version>4.3.2.RELEASE</version>
		</dependency>  <dependency>
			<groupId>org.springframework</groupId>
			<artifactId>spring-webmvc</artifactId>
			<version>4.3.2.RELEASE</version>
		</dependency>
		<dependency>
			<groupId>org.springframework</groupId>
			<artifactId>spring-tx</artifactId>
			<version>4.3.2.RELEASE</version>
		</dependency>
```
