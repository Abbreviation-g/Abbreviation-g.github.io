---
id: "csdn-162543573"
title: "eclipse lsp4e的安装和使用"
date: "2026-07-03"
createdAt: "2026-07-03"
category: "eclipse"
tags: ["eclipse","java","ide"]
excerpt: "参考文档。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162543573"
---

# eclipse lsp4e的安装和使用
参考文档 [Eclipse LSP4E - Language Server Protocol client for Eclipse IDE](https://github.com/eclipse-lsp4e/lsp4e/blob/main/README.md)

## 1.安装

1. 选择你想要的的workspace打开eclipse
2. 点击Help -> Install New Software
3. Add Repository  在打开的Install界面点击Add…按钮  在Add Repository输入如下  Name: Eclipse LSP4E - Language Server Protocol client for Eclipse IDE  Location: https://github.com/eclipse-lsp4e/lsp4e/blob/main/README.md  点击Add
4. 勾选全部组件，点击Next，然后继续点击Next，再同意Licenses，点击Finish
5. 等待安装完成，然后点击Restart Now  `http://download.eclipse.org/lsp4e/releases/latest/`

## 2. 使用

1. 打开eclipse，创建一个Project，创建一个app.xml文件  如图所示，点击Alt+/会有代码提示 ![在这里插入图片描述](/assets/csdn/images/bd91036d609dcb64ac45d34d.png)

如图所示，hover到xml文件上，会有提示。
 ![在这里插入图片描述](/assets/csdn/images/89b6dfb7302eef295b24c32a.png)

2. 显示lsp的控制台输出  打开Preferences -> Language Servers -> Logs，勾选LemMix的Log to Console，点击Apply And Close，然后等待Restart完成 ![在这里插入图片描述](/assets/csdn/images/02265f268009ea1ee44502b9.png)  然后在控制台就可以看到lsp的日志输出了 ![在这里插入图片描述](/assets/csdn/images/316c87c3daa8a2aaa08f2079.png)
