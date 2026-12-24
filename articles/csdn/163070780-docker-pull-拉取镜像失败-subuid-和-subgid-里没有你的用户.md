---
id: "csdn-163070780"
title: "docker pull 拉取镜像失败，subuid 和 subgid 里没有你的用户"
date: "2026-07-21"
createdAt: "2026-07-21"
category: "Linux/系统"
tags: ["docker","容器"]
excerpt: "docker pull 拉取镜像失败报错主要内容是。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163070780"
---

# docker pull 拉取镜像失败，subuid 和 subgid 里没有你的用户
## 报错

docker pull 拉取镜像失败
 报错主要内容是

> Check /etc/subuid and /etc/subgid: lchown /etc/gshadow: invalid argument

```bash
docker pull docker.io/library/nginx
Emulate Docker CLI using podman. Create /etc/containers/nodocker to quiet msg.
Trying to pull docker.io/library/nginx:latest...
Getting image source signatures
Copying blob b6698f04e005 done
Copying blob 2bedaf25031a done
Copying blob cacfcdd01f30 done
Copying blob 062e450697fa done
Copying blob 3c7ab7949321 done
Copying blob 82454cdbf456 done
Copying blob d26f27cc8c41 done
Error: writing blob: adding layer with blob "sha256:062e450697faa5f02a3a74eba9864ee4d79bc9cfbd65769fc6cdff2c05c6a053": Error processing tar file(exit status 1): potentially insufficient UIDs or GIDs available in user namespace (requested 0:42 for /etc/gshadow): Check /etc/subuid and /etc/subgid: lchown /etc/gshadow: invalid argument
```

## 解决方法

> 将当前用户添加到`/etc/subuid`和·`/etc/subgid`即可

1. 检查一下所有已使用的subordinate UID段

```bash
awk -F: '{print $2, $2+$3-1}' /etc/subuid | sort -n
```

会输出如下

```bash
10000 75535
10000 75535
10000 75535
100000 165535
165536 231071
231072 296607
296608 362143
362144 427679
427680 493215
493216 558751
558752 624287
624288 689823
```

根据这段输出挑选出一个未被使用的subordinate UID段，例如
 可以这样分析一段空闲范围：

| 已用范围 | 结束 |
| --- | --- |
| 10000～75535 | ← 已用 |
| 75536～99999 | 空闲（但不够 65536） |
| 100000～755359 | ← 已用 |
| 755360～820895 | 完全空闲 |

因此我选择使用755360:65536段

2. 添加到 /etc/subuid 和· /etc/subgid

```bash
sudo sh -c 'echo "{username}:755360:65536" >> /etc/subuid && echo "{username}:755360:65536" >> /etc/subgid'
```

3. 刷新 Podman 配置并清理残留

```bash
podman system migrate
```
