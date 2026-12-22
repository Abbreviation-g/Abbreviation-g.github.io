---
id: "csdn-79271992"
title: "int数组和Integer数组以及List＜Integer＞集合三者的相互转化"
date: "2018-02-06"
createdAt: "2018-02-06"
category: "Java"
tags: ["Java"]
excerpt: "jdk版本1.8及以上int[] src = {1,2,3,4,5,6,7,8,9,10};List<Integer> list = Arrays.stream( src ).boxed().collect(Collectors.toList());"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/79271992"
---

# int数组和Integer数组以及List＜Integer＞集合三者的相互转化
#### jdk版本1.8及以上

int数组转List<Integer>集合 以及 List<Integer>集合转int数组

```java
int[] intArr = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, };

// int[] -> List<Integer>
List<Integer> integerList = Arrays.stream(intArr).boxed().collect(Collectors.toList());
// List<Integer> -> int[]
intArr = integerList.stream().mapToInt(Integer::intValue).toArray();
```

int数组转Integer[] 数组 以及 Integer[] 转int 数组

```java
// int[] -> Integer[]
Integer[] integerArr = Arrays.stream(intArr).boxed().toArray(Integer[]::new);
// Integer[] -> int[]
intArr  = Arrays.stream(integerArr).mapToInt(Integer::valueOf).toArray();
```

Integer数组转List<Integer>集合 以及 List<Integer> 集合转Integer数组

```java
// Integer[] -> List<Integer>
integerList = Arrays.asList(integerArr);
// List<Integer> -> Integer[]
integerArr = integerList.toArray(new Integer[integerList.size()]);
```
