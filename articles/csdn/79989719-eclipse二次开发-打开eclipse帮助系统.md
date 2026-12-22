---
id: "csdn-79989719"
title: "Eclipse二次开发：打开Eclipse帮助系统"
date: "2018-04-18"
createdAt: "2018-04-18"
category: "Eclipse"
tags: ["Eclipse"]
excerpt: "BusyIndicator.showWhile(null, new Runnable() { @Override public void run() { PlatformUI.getWorkbench().getHelpSystem().displayHelpResource(\"https://cn.bing.com/search?q=rcp+get+default+image..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/79989719"
---

# Eclipse二次开发：打开Eclipse帮助系统
```java
BusyIndicator.showWhile(null, new Runnable() {
			@Override
			public void run() {
				PlatformUI.getWorkbench().getHelpSystem().displayHelpResource("https://cn.bing.com/search?q=rcp+get+default+image&qs=n&form=QBRE&sp=-1&pq=rcp+get+default+image&sc=0-21&sk=&cvid=51261F7FF90F4F8CBFFCBF9EA27D0CBC");
			}
		});
```
