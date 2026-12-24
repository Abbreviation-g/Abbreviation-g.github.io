---
id: "csdn-160136716"
title: "ubuntu使用apt安装nfs"
date: "2026-04-14"
createdAt: "2026-04-14"
category: "Linux/系统"
tags: ["ubuntu","linux","服务器"]
excerpt: "【代码】ubuntu使用apt安装nfs。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/160136716"
---

# ubuntu使用apt安装nfs
## 1.更新软件包列表：

```bash
sudo apt update
```

## 2.安装NFS服务器和客户端软件包：

```bash
sudo apt install nfs-kernel-server nfs-common
```

## 3.配置NFS服务器：

- 创建共享目录

```bash
mkdir -p /data/nfs
cd /data/nfs
mkdir rw
mkdir ro
```

- 设置共享目录 export

```bash
vim /etc/exports
```

```
/data/nfs/rw 192.168.113.0/24(rw,sync,no_subtree_check,no_root_squash)
/data/nfs/ro 192.168.113.0/24(ro,sync,no_subtree_check,no_root_squash)
```

## 4.启动 nfs

```bash
systemctl start nfs-server
```

## 5.查看 nfs 版本

```bash
cat /proc/fs/nfsd/versions
```

## 6.重新加载

```bash
systemctl reload nfs-server
```

## 到其他测试节点安装 nfs客户端 并加载测试

```bash
sudo apt install nfs-common
```

```bash
mkdir -p /mnt/nfs/rw
mount -t nfs 192.168.113.121:/data/nfs/rw /mnt/nfs/rw
```
