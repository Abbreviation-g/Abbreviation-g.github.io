---
id: "csdn-85231566"
title: "将java swing写的用程序打包exe可执行程序"
date: "2018-12-24"
createdAt: "2018-12-24"
category: "Java"
tags: ["Java"]
excerpt: "下面的文章是介绍如何将自己编写的swing应用程序打包为.exe的可执行程序，进而编译为.exe的安装程序。相信有这样经历的朋友肯定可以理解我为什么还要将已经编译好的.exe程序更进一步的编译为安装程序，因为一般而言本机打包的是基本不会出现什么问题的，但是一旦拿到服务器上使用或者在其他机器上使用的时候很容易出现jre或者版本问题导致程序不能正常运行，那么最简单的办法就是让程序自己附带jre运行，那..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/85231566"
---

# 将java swing写的用程序打包exe可执行程序
**下面的文章是介绍如何将自己编写的swing应用程序打包为.exe的可执行程序，进而编译为.exe的安装程序。相信有这样经历的朋友肯定可以理解我为什么还要将已经编译好的.exe程序更进一步的编译为安装程序，因为一般而言本机打包的是基本不会出现什么问题的，但是一旦拿到服务器上使用或者在其他机器上使用的时候很容易出现jre或者版本问题导致程序不能正常运行，那么最简单的办法就是让程序自己附带jre运行，那样在什么地方运行他都是使用自己附带的jre来运行，这样就可以大大降低故障率了。**

**需要注意的地方，我当前使用的IDE为MyEclipse8.6，编译环境为jdk1.6，系统编码UTF-8**

![](/assets/csdn/images/f6fb5ef60dec7949be6b5dd4.png)

![](/assets/csdn/images/601f6d5b8084ad6bcfeb0c3a.png)

**新建java Project   命名为SwingTest，选择jre为1.6，然后直接finish**

**![](/assets/csdn/images/e0e731ac5d63b6ca78165368.png)**

**在src下建立包com.swing.test   **

**并且在该包下新建类Start**

**![](/assets/csdn/images/551f300c45f70999a9458568.png)**

**然后书写如下代码：**

![](/assets/csdn/images/8d1ee265e747832f697b7f73.png)

**然后右键 Run as-------Java Application**

**![](/assets/csdn/images/285ef05c4861c2739e0c7601.png)**

**可以看到，这个简单的例子是可以跑起来的**

![](/assets/csdn/images/8f6b985b9609dbdbe9e2f6d1.png)

**接下来将此项目导出为可执行jar,**

**在项目名上右键---Export..**

**![](/assets/csdn/images/42287a71a48899db159c2b40.png)**

**然后选择java--Runnable JAR file  然后选择next**

![](/assets/csdn/images/d57d6603c477881929c376cd.png)

**然后在Launch configuration下选择当前的项目，这里显示的格式是[包含有main函数的类名 - 项目名]**

**然后在下面选择输出文件夹，这里我们选择Browse..**

**然后选择桌面，在桌面上新建一个文件夹src1**

**将生成的可执行jar输出到此文件夹**

![](/assets/csdn/images/174dd0a3b22342ec8c19f4b0.png)

**其他保持不变，finish即可**

**这个时候src1下面就有了可运行jar文件**

**=======================**

接下来打开exe4j(我的版本是4.5.2，文章末尾我会附加改版本软件下载地址)，如果是未注册的话建议注册一下，百度exe4j注册码,然后点击change license，

公司和姓名都可以随便填，将注册码放入最后一行，如果不注册会有讨厌的弹框。

我这里附上一组注册码

A-XVK258563F-1p4lv7mg7sav

A-XVK209982F-1y0i3h4ywx2h1

A-XVK267351F-dpurrhnyarva

A-XVK204432F-1kkoilo1jy2h3r

A-XVK246130F-1l7msieqiwqnq

A-XVK249554F-pllh351kcke50

A-XVK238729F-25yn13iea25i

A-XVK222711F-134h5ta8yxbm0

A-XVK275016F-15wjjcbn4tpj

A-XVK275016F-15wjjcbn4tpj

**打开后直接选择Next**

![](/assets/csdn/images/633a9766306807480aeeab71.png)

**这里选择“JAR in EXE" mode**

**如果选择regular mode会导致最终的结果报java.lang.ClassNotFoundException: com.swing.test.Start**

**![](/assets/csdn/images/2829279049bfc764f2a4ddee.png)**

**这里填写本次相对于exe4j的项目名称，随意了，这时在桌面新建文件夹src2**

**然后这里选择src2,这个是你EXE程序生成的文件夹。**

![](/assets/csdn/images/0c130b35af2fc639e6cd1ad7.png)

**接下来只需要在Executable name中填写你生成好之后，后缀名为.exe的程序叫什么名字**

**我这里写Start，即会生成Start.exe**

**其他均不改动，保持默认，下面的一项Icon File可以定义程序图标，不能将其他图片直接**

**更改后缀名后选择，必须使用图标软件生成后缀名为ico的文件，或者选择本来就是ico的文件，**

**这里暂且不选**

![](/assets/csdn/images/6610a25e1d95aa29a945f8a6.png)

**然后点击右侧小加号，**

**Entry type选择为Archive**

**Detail选择为src1下面的start1.jar**

**然后ok**

![](/assets/csdn/images/35f7fc398fb9328f68702fd1.png)

**在Main class这里栏选择启动类，这里当然是com.swing.test.Start**

**![](/assets/csdn/images/5069d40fd2dffac8892e87a9.png)**

**接下来配置程序运行要求最低jre版本和最高jre版本**

![](/assets/csdn/images/e37ee6f248070325e4229ce6.png)

**这个时候需要准备一个jre，之所以单独准备jre是为了考虑有些用户点上可能没有jre，**

**也为了程序具备最高兼容性，所以我们让我们的程序使用自己的jre**

**将准备好的jre文件夹放入src2文件夹**

**选择下面的Advanced Options---Search sequence**

![](/assets/csdn/images/d17e5c4fa3f552107f8560a3.png)

**默认会看到一些配置，将这些配置全部删除，一个都不留**

**![](/assets/csdn/images/ee426ba1a3b47bcc30c518aa.png)**

**然后点击右边的加号，**

**Entry type选择Directory**

**然后选择src2下的jre7**

**![](/assets/csdn/images/9e4d08ccc102afcb542abefe.png)**

**结果如下**

![](/assets/csdn/images/896a66651378a75da72369ae.png)

**然后选择Next--选择VM不管，默认即可--Next--下一个界面继续Next----**

![](/assets/csdn/images/9b917c454b5b040c4ee29d7c.png)

**这个时候再点击next就开始将jar打包为exe了**

![](/assets/csdn/images/82821841cd4d1436c0211f7b.png)

**完成后选择exit,弹出的框选NO**

**![](/assets/csdn/images/d964b002168e38355b593abc.png)**

**这个时候EXE程序就可以直接运行了，继续下一步**

**==================**

**打开 Inno Setup 5(我的版本是5.5.2，文章末尾我会附加该版本的下载链接)**

![](/assets/csdn/images/5b3fcf7c9ba8868066fe816a.png)

**选择  下一步**

![](/assets/csdn/images/6bca308f020f2f2e85023c9d.png)

**这里我只更改了”应用程序名称“为Start，**

**其他信息随自己喜好，这里暂不更改，选择下一步**

![](/assets/csdn/images/dd9a23053e4a92a7a05df384.png)

**接下来的这一步不做任何更改，继续选择下一步**

![](/assets/csdn/images/4dd602e7f33d932fa733f983.png)

这一步应用主执行文件选择刚刚生成在src2下的Start.exe,  然后添加文件夹，

选择src2，会询问你是否包含子文件夹，选择是，包含所有文件夹，继续下一步

![](/assets/csdn/images/4483ce54e23f74f9f0743b8c.png)

**这里我不做什么更改**

**继续下一步**

![](/assets/csdn/images/7efa856d5ede340fc201e94a.png)

**一般程序在安装的时候都会有一些安装提示、或者版权声明，用户同意才继续安装程序，**

**这里就是用来将你想要显示的信息打包进程序，我在src1下面新建了三个文本文档**

**1.txt**

**2.txt**

**3.txt**

**里面随便写一句话即可，继续下一步**

![](/assets/csdn/images/83219fbff56f65ad7a299c04.png)

**这一步默认不做改变，继续下一步**，

![](/assets/csdn/images/be7aa33b70d51ad836669eb6.png)

**在桌面新建文件夹 outexe**

**然后将编译器输出文件夹选择为outexe**

**其他不做改变，**

**对下面三个参数稍作说明：**

**编译器输出基本文件名，即本次打包后在outexe文件夹中生成的文件名**

**自定义安装图标，这里跟前面一样，要ico文件,当然你选了就会是你这个图标，如果你不选生成**

**后的图标也不会是你在exe4j里选的图标**

**安装密码一般不使用，设置了的话，要想安装本程序就需要输入安装密码**

**继续下一步**

![](/assets/csdn/images/2b728c91f99eaee5b6af6ce8.png)

**这一步默认选中，继续下一步**

![](/assets/csdn/images/158404e0c5d576b617318696.png)

**这里选择完成**

![](/assets/csdn/images/7b28a058049c77a7bcf72bcf.png)

**这里选择是**

![](/assets/csdn/images/2526a610ee03eba1f9fc97ba.png)

**这里我一般选选择 否**

**![](/assets/csdn/images/a81f46000cb0c64ec0f90ec6.png)**

**现在就开始打包安装程序了**

![](/assets/csdn/images/ab12e1695e1fca52897d6523.png)

**等待一会，安装程序就制作好了，就跟你平时见到的那些安装程序一样。**

![](/assets/csdn/images/2aa9f791e902dfdc5295629b.png)

**看到这个说明打包完成，好了，去看看自己制作的安装程序吧！**

================================================

**PS：**

**1、JRE的大小一般在80M左右，打完包后大概有20多M，我个人还算是可以忍受，网上有很多精简JRE的教程，**

**        可以尝试精简自己的JRE来缩小最终程序的大小，我比较笨，就不精简了。**

**2、EXE4J下载地址：[http://pan.baidu.com/s/1j9d7a](http://pan.baidu.com/s/1j9d7a)**

3、Inno Setup 5下载地址：[http://pan.baidu.com/s/1y2kgW](http://pan.baidu.com/s/1y2kgW)

PS：

这篇文章原文也发布在我的个人博客上面，所以有兴趣的也可以去我的原文博客查看跟多相关文章！

**>>>>>>>>>[点击进入个人博客地址](http://atnoce.com/)
 一切痛苦，本质上都是对自己的无能的愤怒。**
