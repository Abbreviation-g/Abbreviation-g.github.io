---
id: "csdn-110873956"
title: "eclipse 安装cef地址"
date: "2020-12-08"
createdAt: "2020-12-08"
category: "eclipse"
tags: ["eclipse"]
excerpt: "打开eclipsehelp->install new software点击Add按钮，将 https://equo-chromium-swt.ams3.digitaloceanspaces.com/rls/repository 地址输入到location地址栏，点击Add"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/110873956"
---

# eclipse 安装cef地址
chromium.swt 的官方地址如下[maketechnology / chromium.swt](https://github.com/maketechnology/chromium.swt)

根据readme向导，我们需要先安装chromium-swt，再安装chromium-cef。地址分别是[http://dl.maketechnology.io/chromium-swt/rls/repository](http://dl.maketechnology.io/chromium-swt/rls/repository) 和 [http://dl.maketechnology.io/chromium-cef/rls/repository](http://dl.maketechnology.io/chromium-cef/rls/repository)，这两个地址分别被重定向到 [https://equo-chromium-swt.ams3.digitaloceanspaces.com/rls/repository](https://equo-chromium-swt.ams3.digitaloceanspaces.com/rls/repository) 和 [https://equo-chromium-cef.ams3.digitaloceanspaces.com/rls/repository](https://equo-chromium-cef.ams3.digitaloceanspaces.com/rls/repository)

![](/assets/csdn/images/d42e629a4d75c4377c3b53df.png)

一，在线安装

1，安装chromium-swt

打开eclipse，点击Help->Install New Software，点击Add按钮，将 [https://equo-chromium-swt.ams3.digitaloceanspaces.com/rls/repository](https://equo-chromium-swt.ams3.digitaloceanspaces.com/rls/repository) 地址输入到location地址栏，点击Add，然后Next，等待下载安装即可

![](/assets/csdn/images/dfe8533fdffd9319e236e592.png)

![](/assets/csdn/images/57e90f3feb1b7cb2885e8743.png)

2，安装chromium-cef

与第一步一样，地址是[https://equo-chromium-cef.ams3.digitaloceanspaces.com/rls/repository](https://equo-chromium-cef.ams3.digitaloceanspaces.com/rls/repository)

在线安装成功后可以在Eclipse IDE Install History中查看到安装的两个feature

![](/assets/csdn/images/f53ecaeaaa6804386f21b243.png)

二，离线安装

1，chromium.swt官方地址提供了一个demo，地址为 [https://github.com/maketechnology/chromium.swt/releases/tag/example.win](https://github.com/maketechnology/chromium.swt/releases/tag/example.win) ，下载该demo

![](/assets/csdn/images/792e5c02d66cb67f977836d4.png)

解压org.eclipse.swt.chromium.example-0100.zip到本地，将lib文件夹下的三个jar复制到eclipse/plugins文件夹中即可

![](/assets/csdn/images/5a6dec0146a29d740774f7a8.png)

三，测试cef browser

1，新建一个plugin project，命名为cef-test，将org.eclipse.swt.chromium和org.eclipse.swt添加到required plugins中

注意：org.eclipse.swt.chromium要排在org.eclipse.swt前面，否则会导致报错

![](/assets/csdn/images/c865e36283de719baed736f5.png)

![](/assets/csdn/images/fc5a5f5f41518bec97b8471b.png)

2，创建一个CEFBrowserTest类

```java
import org.eclipse.swt.SWT;
import org.eclipse.swt.chromium.Browser;
import org.eclipse.swt.layout.GridData;
import org.eclipse.swt.layout.GridLayout;
import org.eclipse.swt.widgets.Display;
import org.eclipse.swt.widgets.Shell;

public class CEFBrowserTest {
	public static void main(String[] args) {
		Display display = new Display();
		Shell shell = new Shell(display);
		shell.setLayout(new GridLayout(1, false));
		
		Browser browser = new Browser(shell, SWT.NONE);
		browser.setLayoutData(new GridData(GridData.FILL_BOTH));
		browser.setUrl("https://www.baidu.com");
		
		shell.open();
		while(!shell.isDisposed()) {
			if(!display.readAndDispatch()) {
				display.sleep();
			}
		}
		display.dispose();
	}
}
```

3，运行main函数，打开如下网页则证明安装成功。

![](https://img-blog.csdnimg.cn/20201208155222269.png?x-oss-process=image/watermark,type_ZmFuZ3poZW5naGVpdGk,shadow_10,text_aHR0cHM6Ly9ibG9nLmNzZG4ubmV0L0FTRFFXRTA5ODc2,size_16,color_FFFFFF,t_70)
