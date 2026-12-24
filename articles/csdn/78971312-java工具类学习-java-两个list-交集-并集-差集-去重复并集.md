---
id: "csdn-78971312"
title: "JAVA工具类学习-java 两个list 交集 并集 差集 去重复并集"
date: "2018-01-04"
createdAt: "2018-01-04"
category: "Java"
tags: ["java","工具类"]
excerpt: "java学习"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/78971312"
---

# JAVA工具类学习-java 两个list 交集 并集 差集 去重复并集
List<String> list1 =new ArrayList

<String>

();

list1.add("A");

list1.add("B);

List<String> list2 =new ArrayList

<String>

();

list2.add("B");

list2.add("C");

1.并集

list1.addAll(list2);

运行结果：A, B, B, C

2.无重复并集
 list2.removeAll(list1);
 list1.addAll(list2);

运行结果：A, B, C

3.交集

list1.retainAll(list2);

System.out.println(list1);

运行结果： B

4.差集
 list1.removeAll(list2);

运行结果：A
