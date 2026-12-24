---
id: "csdn-161678737"
title: "在ubuntu上安装harbor"
date: "2026-06-04"
createdAt: "2026-06-04"
category: "Linux/系统"
tags: ["ubuntu","linux","运维"]
excerpt: "【代码】在ubuntu上安装harbor。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/161678737"
---

# 在ubuntu上安装harbor
## 1.下载 harbor 安装包

```bash
wget https://github.com/goharbor/harbor/releases/download/v2.14.1/harbor-offline-installer-v2.14.1.tgz
```

## 2. 解压

```bash
tar -xf harbor-offline-installer-v2.14.1.tgz
```

## 3. 修改harbor.yml

```bash
cd harbor
cp harbor.yml.tmpl harbor.yml
```

1. 修改hostname为当前ip
2. 修改http.port 为可用端口
3. 注释掉https
4. 修改harbor_admin_password: mypassword

## 4. 安装

```bash
./prepare
./install.sh
```

## 5. 登录harbor

```
url: http://{ip}:{port}/
username: admin 
password: mypassword
```

## 6. 再次运行harbor只需要 使用docker 启动

```bash
docker compose up -d
```

## 7. 添加harbor镜像仓库

```bash
vim /etc/docker/daemon.json
{
  "insecure-registries":["{ip}:{port}"]
}
```

## 8. 重启docker

```bash
systemctl restart docker
```

## 9. 测试

```bash
docker login -uadmin {ip}:{port}
```
