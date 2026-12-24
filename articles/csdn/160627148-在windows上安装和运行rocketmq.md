---
id: "csdn-160627148"
title: "在windows上安装和运行rocketmq"
date: "2026-04-29"
createdAt: "2026-04-29"
category: "Windows"
tags: ["windows","rocketmq"]
excerpt: "解压到本地，例如本次的解压路径为。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/160627148"
---

# 在windows上安装和运行rocketmq
## 下载rocketmq

[下载地址](https://rocketmq.apache.org/download/)
 ![在这里插入图片描述](/assets/csdn/images/63df3ec7a83cae652929e731.png)
 解压到本地，例如本次的解压路径为`C:\1\rocketmq-all-5.3.1-bin-release`

## 修改启动配置

### 1. mqnamesrv.cmd

```bash
set ROCKETMQ_HOME=C:\1\rocketmq-all-5.3.1-bin-release
```

### 2. runserver.cmd

```bash
set JAVA_HOME=C:\sw\jdk-21.0.2
```

### 3. mqbroker.cmd

```bash
set ROCKETMQ_HOME=C:\1\rocketmq-all-5.3.1-bin-release
set "NAMESRV_ADDR=localhost:9876"
```

### 4. runbroker.cmd

```bash
set JAVA_HOME=C:\sw\jdk-21.0.2
```

## 启动mq

### 1. 先启动mqnamesrv.cmd

![在这里插入图片描述](/assets/csdn/images/1d2f1d26fdfa6330cfa163f1.png)
 The Name Server boot success. serializeType=JSON, address 0.0.0.0:9876

### 2. 再启动mqbroker.cmd

![在这里插入图片描述](/assets/csdn/images/b986c989dce3b6a7aac14168.png)
 boot success. serializeType=JSON and name server is localhost:9876

## 验证 RocketMQ 功能

RocketMQ 自带了发送与接收消息的脚本 `tools.cmd`，用来验证 RocketMQ 的功能是否正常。

### 1. 修改

tools.cmd

```bash
set JAVA_HOME=C:\sw\jdk-21.0.2
set "NAMESRV_ADDR=localhost:9876"
```

### 2. 启动消费者

```
tools.cmd org.apache.rocketmq.example.quickstart.Consumer
```

![在这里插入图片描述](/assets/csdn/images/ce400db9ed93274f8def49a1.png)

### 3. 启动生产者

```
tools.cmd org.apache.rocketmq.example.quickstart.Producer
```

启动成功后，生产者会发送1000个消息，然后自动退出。

![在这里插入图片描述](/assets/csdn/images/cdbfc3ba2c5e1576fed3ee7e.png)
 此时，在消费者界面就会收到刚刚生产者发出的消息。
 ![在这里插入图片描述](/assets/csdn/images/f9a1c6a9d296847928939c57.png)

## RocketMQ官方控制台: rocketmq-dashboard

### 1. 先clone代码

```bash
git clone https://github.com/apache/rocketmq-dashboard.git
```

### 2. 在idea中打开

### 3. 修改java级别

File->Project Structure
 ![在这里插入图片描述](/assets/csdn/images/e0205d4a98d88bef403b4624.png)
 修改Run/Debug Configurations
 ![在这里插入图片描述](/assets/csdn/images/d68d88853629bccfbb513792.png)

### 4. 运行java后端 App

![在这里插入图片描述](/assets/csdn/images/3de5b27e63aabdf337f27e74.png)

### 5. 运行前端

![在这里插入图片描述](/assets/csdn/images/6dffac58b62df4e8ac3ee24c.png)
 如果运行`npm run start`时出现 `'cross-env' 不是内部或外部命令,也不是可运行的程序 或批处理文件。`，那么需要安装cross-env

```bash
npm install --save-dev cross-env
```

### 前端运行成功后，浏览器会自动打开

![在这里插入图片描述](/assets/csdn/images/776e8ee3930ad36e10accd10.png)
