---
id: "csdn-167692073"
title: "git pull拉取失败UNPROTECTED PRIVATE KEY FILE"
date: "2026-10-12"
category: "git"
tags: ["git"]
excerpt: "修复 SSH 权限：~/.ssh 已设为 700，id_rsa 已设为 600。SSH 密钥认证测试通过，GitLab 已识别你的账号。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/167692073"
---

# git pull拉取失败UNPROTECTED PRIVATE KEY FILE
## 报错内容

```bash
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions 0750 for '/home/user/.ssh/id_rsa' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "/home/user/.ssh/id_rsa": bad permissions
git@code.xxx.com's password: 
```

## 修改权限即可

```bash
chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_rsa
```

修复 SSH 权限：~/.ssh 已设为 700，id_rsa 已设为 600。SSH 密钥认证测试通过，GitLab 已识别你的账号。
