---
id: "csdn-91044541"
title: "配置maven项目使之生成html报告"
date: "2019-06-06"
createdAt: "2019-06-06"
category: "Maven"
tags: ["Maven"]
excerpt: "<reporting> <plugins> <plugin> <groupId>org.apache.maven.plugins</groupId> <artifactId>maven-javadoc-plugin</artifactId> <version>2.10.4&lt..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/91044541"
---

# 配置maven项目使之生成html报告
```
<reporting>
	<plugins>
		<plugin>
			<groupId>org.apache.maven.plugins</groupId>
			<artifactId>maven-javadoc-plugin</artifactId>
			<version>2.10.4</version>
		</plugin>
		<plugin>
			<groupId>org.apache.maven.plugins</groupId>
			<artifactId>maven-project-info-reports-plugin</artifactId>
			<version>2.9</version>
		</plugin>
	</plugins>
</reporting>

<build>
	<plugins>
		<plugin>
			<groupId>org.apache.maven.plugins</groupId>
			<artifactId>maven-site-plugin</artifactId>
			<configuration>
				<!-- 设置语言 -->
				<locales>zh_CN</locales>
			</configuration>
		</plugin>
	</plugins>
</build>
```

再执行mvn site命令即可在target/site文件夹下生成项目报告html了

![](/assets/csdn/images/f4e2ab5d294776594bc77ad7.png)
