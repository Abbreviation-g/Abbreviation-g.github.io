---
id: "csdn-162493621"
title: "Eclipse LSP服务的代码分析"
date: "2026-07-01"
createdAt: "2026-07-01"
category: "eclipse"
tags: ["eclipse","里氏替换原则","java"]
excerpt: "LanguageServerWrapper.start()方法会调用lspStreamProvider.start()，lspStreamProvider.start()会读取cdt-clangd插件配置的clangd路径和clangd的启动参数，然后启动一个Process。为了往Process的标准输入里面写入一个json对象，创建了一个StreamMessageConsumer对象，该对象的作用是将RequestMessage写入到Process的标准输入。处理获取的message对象。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162493621"
---

# Eclipse LSP服务的代码分析
Eclipse的c/c++语法服务组件分为三部分插件，从顶层到底层依次是cdt-lsp，lsp4e，lsp4j。其中 lsp4j是lsp协议的java实现，是可以脱离eclipse运行的。lsp4e主要作用是将eclipse的编辑器与lsp4j绑定，cdt-lsp的主要作用是配置clangd的路径。Lsp4j是基础，lsp4e是核心，cdt-lsp是用于配置lsp4e。

org.eclipse.lsp4e.LanguageServerWrapper类是启动clangd可执行程序，多线程监听输入输出的核心。
 LanguageServerWrapper的启动

1. LanguageServerWrapper.start  HandlerProxy.setEnabled(Object) line: 229方法会在编辑器打开的时候调用  ![在这里插入图片描述](/assets/csdn/images/c3ab069051475aa9a14e5514.png)
2. 创建lspStreamProvider  LanguageServerWrapper.start()方法会调用lspStreamProvider.start()，lspStreamProvider.start()会读取cdt-clangd插件配置的clangd路径和clangd的启动参数，然后启动一个Process。  ![在这里插入图片描述](/assets/csdn/images/e6aa7fa554e8cb6ae1c5c3f3.png)  ![在这里插入图片描述](/assets/csdn/images/75c9628f96f7a68e5e4a9c09.png)
3. 创建LanguageServer对象  启动lspStreamProvider之后，LanguageServerWrapper会创建一个org.eclipse.lsp4j.jsonrpc.Launcher.Builder对象，通过此对象用于配置和创建LanguageServer对象。  ![在这里插入图片描述](/assets/csdn/images/0e05b049e0f81fb438d1b777.png)
4. 创建StreamMessageProducer对象  为了实现从Process的标准输出里读取jsonrpc的返回值，创建了一个StreamMessageProducer对象，该对象是读取jsonrpc返回值创建ResponseMessage对象的核心方法。  ![在这里插入图片描述](/assets/csdn/images/a9b7b3f138687f7688a607b0.png)
5. 创建StreamMessageConsumer对象  为了往Process的标准输入里面写入一个json对象，创建了一个StreamMessageConsumer对象，该对象的作用是将RequestMessage写入到Process的标准输入。  ![在这里插入图片描述](/assets/csdn/images/43f56dbb99c2d8f3700d11bc.png)
6. 创建ConcurrentMessageProcessor对象  为了持续读取Process的标准输入输出，使用MessageProducer, MessageConsumer作为参数创建了一个ConcurrentMessageProcessor的Runable类并将其放在线程池里面执行。  ![在这里插入图片描述](/assets/csdn/images/bf972cc3286af7b572e658c0.png)  ![在这里插入图片描述](/assets/csdn/images/d6da222f4e903fd27f0e352e.png)

RequestMessage和ResponseMessage
 以鼠标覆盖代码以获得api提示为例介绍，lsp4e插件是如何与clangd可执行程序交互的。

1. 配置LSPTextHover  将LSPTextHover与编辑器绑定，使得编辑器获取鼠标覆盖事件时调用LSPTextHover。  ![在这里插入图片描述](/assets/csdn/images/8b718cc15df1935e1751685c.png)
2. 调用getHoverInfo  ![在这里插入图片描述](/assets/csdn/images/78726955fdcc3b910ae4dd01.png)
3. 创建RequestMessage对象  ![在这里插入图片描述](/assets/csdn/images/58f4643931f381f1a333d791.png)

![在这里插入图片描述](/assets/csdn/images/05c6e2a37498761b4bb1dc18.png)

4. 发送RequestMessage

![在这里插入图片描述](/assets/csdn/images/8fa372273922077c570ba342.png)![在这里插入图片描述](/assets/csdn/images/6ab2c6e9696712fbc37dba04.png)

5. 调用StreamMessageConsumer，将RequestMessage对象写入到Process的标准输入  ![在这里插入图片描述](/assets/csdn/images/b2a488631ceda0a240b57e93.png)  ![在这里插入图片描述](/assets/csdn/images/a86fef86eaf7c060f1908e73.png)
6. 接收clangd的输出  发送了RequestMessage对象之后，clangd会输出一些字符串，此时另一个线程的int c = input.read();语句解除等待。  ![在这里插入图片描述](/assets/csdn/images/c70ddbedd27c9a5a5ee4e658.png)

从input里面读取字符串，将该字符串使用GSON解析为ResponseMessage对象
 ![在这里插入图片描述](/assets/csdn/images/bcde9d028498e8e5e67a4e64.png)

处理获取的message对象。callback.consume(message);
 ![在这里插入图片描述](/assets/csdn/images/5fb821b7e4fab87895047937.png)
 ![在这里插入图片描述](/assets/csdn/images/e7c79d46e92562e7c8c2e72c.png)

在创建RequestMessage对象时，需要为其赋予一个ID，clangd输出的字符串也有哟个ID，该ID与RequestMessage的ID一致，因此就可以确定ResponseMessage与RequestMessage的一一对应关系。
 ![在这里插入图片描述](/assets/csdn/images/e5e4bb810beb98bf25399887.png)

7. 将ResponseMessage返回到getHoverInfo方法  ![在这里插入图片描述](/assets/csdn/images/14dd86cd4cc783d4e2d220f1.png)
8. 编辑器展示string的提示  ![在这里插入图片描述](/assets/csdn/images/cac8fc1b888014660b26090d.png)
