---
id: "csdn-84951084"
title: "Windows下安装Redis"
date: "2018-12-11"
createdAt: "2018-12-11"
category: "Redis"
tags: ["Redis"]
excerpt: "一、Redis简单介绍： Redis是一个Key-value的数据结构存储系统，可以以数据库的形式，缓存系统，消息处理器使用，它支持的存储value类型很多，例如，string、list(链表)、set(集合)、zset(sorted set--有序集合)、hash(哈希类型)等。 二、Windows下安装Redis: 这里本人使用的是3.2版本的Redis,此..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/84951084"
---

# Windows下安装Redis
一、Redis简单介绍：

Redis是一个Key-value的数据结构存储系统，可以以数据库的形式，缓存系统，消息处理器使用，它支持的存储value类型很多，例如，string、list(链表)、set(集合)、zset(sorted set--有序集合)、hash(哈希类型)等。

二、Windows下安装Redis:

这里本人使用的是3.2版本的Redis,此版本只能安装在64位的操作系统中，此版本安装压缩包云盘连接：http://pan.baidu.com/s/1skQUB3R，密码：xcst

下载Redis-x64-3.2.100.rar文件之后直接解压到指定目录就完成了Redis的安装了，解压成功后，在解压后的文件夹中有几个可执行文件如下：

redis-server.exe:服务程序；

redis-check-aof.exe:更新日志检查；

redis-benchmark.exe:性能测试，用于模拟同时由N个客户端发送M个set/get查询；

redis-cli.exe:服务端开启后，我们的客户端就可以输入各种命令测试。

三、使用命令窗口运行redis服务：

1、进入解压好的文件

![](/assets/csdn/images/376e58462e0670aeccab520d.png)

2、运行redis-server redis.windows.conf，启动redis服务，此时当关闭命令窗口redis服务也回关闭

![](/assets/csdn/images/46e8cd43fdd60d70d501d0e9.png)

3、可以将redis服务安装成windows服务，在命令窗口输入：redis-server --service-install redis.windows.conf即可

![](/assets/csdn/images/f0de098a3dff18eb26917e69.png)

4、windows下安装好redis后，启动redis服务：redis-server --service-start

![](/assets/csdn/images/75eec9c2ca8aad7378198099.png)

已经启动redis的windows服务，如下图所示：

![](/assets/csdn/images/c0143b9462e5a864a7b7c180.png)

四、Redis可视化管理工具：RedisStudio，百度云连接：http://pan.baidu.com/s/1gfIbLar  密码：mpne

![](/assets/csdn/images/1aeb3841ac01011ede34018e.png)

[转载自 https://www.cnblogs.com/panter/p/6801210.html](https://www.cnblogs.com/panter/p/6801210.html)
