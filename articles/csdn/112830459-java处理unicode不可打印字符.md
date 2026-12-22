---
id: "csdn-112830459"
title: "java处理unicode不可打印字符"
date: "2021-01-19"
createdAt: "2021-01-19"
category: "正则表达式"
tags: ["正则表达式","字符串"]
excerpt: "方法一找到特殊字符对应的unicode编码，直接替换字符串即可line = line.replace(String.valueOf((char)61557), \"\");line = line.replace(String.valueOf((char)61656), \"\");line = line.replace(String.valueOf((char)61550), \"\");line = line.replace(String.valueOf((char)61599), \"\");line ="
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/112830459"
---

# java处理unicode不可打印字符
方法一
 找到特殊字符对应的unicode编码，直接替换字符串即可

```java
		String line = "\uf075\uf0d8\uf06e\uf09f\uf06c\uf0e8\u2022\u200b\u00A0";
		char[] charArray = line.toCharArray();
		for (char c : charArray) {
			System.out.println(c + ": " + (int) c);
		}
		System.out.println(line.length()); // 9
		line = line.replace(String.valueOf((char) 61557), "");
		line = line.replace(String.valueOf((char) 61656), "");
		line = line.replace(String.valueOf((char) 61550), "");
		line = line.replace(String.valueOf((char) 61599), "");
		line = line.replace(String.valueOf((char) 61548), "");
		line = line.replace(String.valueOf((char) 61672), "");
		line = line.replace(String.valueOf((char) 8226), "");
		line = line.replace(String.valueOf((char) 8203), "");
		line = line.replace(String.valueOf((char) 160), "");
		System.out.println(line.length()); // 0
```

方法二
 正则匹配替换
 ![在这里插入图片描述](/assets/csdn/images/f18fa9122225f61f3928a88e.png)

```java
String line = "\uf075\uf0d8\uf06e\uf09f\uf06c\uf0e8\u2022\u200b\u00A0";
char[] charArray = line.toCharArray();
for (char c : charArray) {
	System.out.println(c + ": " + (int) c);
}

System.out.println(line.length()); // 9
line = line.replaceAll("[\\pP]", ""); // “P”表示Unicode 字符集七个字符属性之一：标点字符
line = line.replaceAll("[\\pL]", ""); // L：字母；
line = line.replaceAll("[\\pM]", ""); // M：标记符号（一般不会单独出现）；
line = line.replaceAll("[\\pZ]", "");// Z：分隔符（比如空格、换行等）；
line = line.replaceAll("[\\pS]", "");// S：符号（比如数学符号、货币符号等）；
line = line.replaceAll("[\\pN]", "");// N：数字（比如阿拉伯数字、罗马数字等）；
line = line.replaceAll("[\\pC]", "");// C：其他字符。

System.out.println(line.length()); // 0
char[] charArray2 = line.toCharArray();
for (char c : charArray2) {
	System.out.println(c + ": " + (int) c);
}
```
