---
id: "csdn-91044260"
title: "配置maven项目的java版本"
date: "2019-06-06"
createdAt: "2019-06-06"
category: "Maven"
tags: ["Maven"]
excerpt: "<build> <plugins> <plugin> <groupId>org.apache.maven.plugins</groupId> <artifactId>maven-compiler-plugin</artifactId> ..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/91044260"
---

# 配置maven项目的java版本
```html
<build>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-compiler-plugin</artifactId>
            <configuration>
                <source>1.8</source>
                <target>1.8</target>
            </configuration>
        </plugin>
    </plugins>
</build>
```
