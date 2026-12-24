---
id: "csdn-162012537"
title: "卸载用户目录下安装的程序再在/usr/local目录下安装程序，报错问题解决。No such file or directory"
date: "2026-06-15"
createdAt: "2026-06-15"
category: "Linux/系统"
tags: ["linux"]
excerpt: "我使用root用户在/usr/local/bin/目录下安装好了，也能通过绝对路径运行，但我不使用绝对路径运行时，就会报错，报错内容是报错内容这是 bash 命令哈希缓存导致的问题。bash 会记住之前执行过的命令路径，旧的缓存指向（已不存在），而新安装路径是 /usr/local/bin/。hash -r或者直接重新哈希stc-smi之后再运行就会自动找到。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162012537"
---

# 卸载用户目录下安装的程序再在/usr/local目录下安装程序，报错问题解决。No such file or directory
卸载用户目录下安装的程序，再使用root用户在/usr/local/bin/目录下安装好了`{my-package}`，也能通过绝对路径`/usr/local/bin/{my-package}`运行`{my-package}`，但我不使用绝对路径运行`{my-package}`时，就会报错，报错内容是
 报错内容

```bash
-bash: /home/{username}/.local/bin/{my-package}: No such file or directory
```

这是 bash 命令哈希缓存导致的问题。bash 会记住之前执行过的命令路径，旧的缓存指向 `/home/{username}/.local/bin/{my-package}`（已不存在），而新安装路径是 /usr/local/bin/`{my-package}`。

清除 bash 哈希缓存即可解决：

```bash
hash -r
```

或者直接重新哈希 `stc-smi`：

```bash
hash -d {my-package}
```

之后再运行 `{my-package}` 就会自动找到 `{my-package}`。

#### 原因说明

bash 维护一个内部哈希表来记录已执行命令的完整路径。当你第一次运行 `{my-package}` 时，它找到了 `/home/{username}/.local/bin/{mypackage}` 并缓存了下来。之后你用 root 在 bin 重新安装后，旧路径已不存在，但 bash 仍然优先查哈希表，于是报错 `No such file or directory`。

`hash -r` 会清空这个哈希表，让 bash 重新在 `$PATH` 中查找。
