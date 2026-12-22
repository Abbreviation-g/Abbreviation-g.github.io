---
id: "csdn-79989606"
title: "Eclipse二次开发：打开web 浏览器"
date: "2018-04-18"
createdAt: "2018-04-18"
category: "Eclipse"
tags: ["Eclipse"]
excerpt: "try { IWorkbenchBrowserSupport workbenchBrowserSupport = PlatformUI.getWorkbench().getBrowserSupport(); IWebBrowser webBrowser = workbenchBrowserSupport.createBrowser(IWorkbenchBrowserSupport...."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/79989606"
---

# Eclipse二次开发：打开web 浏览器
```java
		try {
			IWorkbenchBrowserSupport workbenchBrowserSupport = PlatformUI.getWorkbench().getBrowserSupport();
			IWebBrowser webBrowser = workbenchBrowserSupport.createBrowser(IWorkbenchBrowserSupport.AS_EDITOR, "org.eclipse.ui.defaultBrowser", "name", "tooltip");
			if (webBrowser != null) {
				webBrowser.openURL(new URL("https://www.csdn.net/"));
			}
		} catch (Exception e) {
		}
```
