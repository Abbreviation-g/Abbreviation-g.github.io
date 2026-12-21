---
id: "csdn-167692733"
title: "dns配置缺失导致apt update失败"
date: "2026-10-12"
category: "dns"
tags: ["dns","linux","ubuntu"]
excerpt: "是 DNS 配置缺失，不是镜像站单独故障：resolvectl status 显示 eth0 没有 DNS scope，也没有默认 DNS 路由；/etc/resolv.conf 也显示 No DNS servers known。因此官方源和两个镜像都无法解析。然后执行DNS 解析测试，可以查看到这两个域名解析出了相应的ip地址。再次执行，可以发现不报错了。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/167692733"
---

# dns配置缺失导致apt update失败
## 报错内容

```bash
$sudo apt update

Err:2 https://mirrors.tuna.tsinghua.edu.cn/ubuntu-ports noble InRelease                                                   
  Temporary failure resolving 'mirrors.tuna.tsinghua.edu.cn'
Err:8 http://ports.ubuntu.com/ubuntu-ports noble-security InRelease                                                       
  Temporary failure resolving 'ports.ubuntu.com'
Err:5 https://mirrors.ustc.edu.cn/ubuntu-ports noble InRelease                                                            
  Temporary failure resolving 'mirrors.ustc.edu.cn'
Err:3 https://mirrors.tuna.tsinghua.edu.cn/ubuntu-ports noble-updates InRelease                                           
  Temporary failure resolving 'mirrors.tuna.tsinghua.edu.cn'
Err:6 https://mirrors.ustc.edu.cn/ubuntu-ports noble-updates InRelease                                                    
  Temporary failure resolving 'mirrors.ustc.edu.cn'
Err:4 https://mirrors.tuna.tsinghua.edu.cn/ubuntu-ports noble-backports InRelease                                         
  Temporary failure resolving 'mirrors.tuna.tsinghua.edu.cn'
Err:7 https://mirrors.ustc.edu.cn/ubuntu-ports noble-backports InRelease                                                  
  Temporary failure resolving 'mirrors.ustc.edu.cn'
Reading package lists... Done                                                                                             
Building dependency tree... Done
Reading state information... Done
574 packages can be upgraded. Run 'apt list --upgradable' to see them.
W: Failed to fetch https://mirrors.tuna.tsinghua.edu.cn/ubuntu-ports/dists/noble/InRelease  Temporary failure resolving 'mirrors.tuna.tsinghua.edu.cn'
W: Failed to fetch https://mirrors.tuna.tsinghua.edu.cn/ubuntu-ports/dists/noble-updates/InRelease  Temporary failure resolving 'mirrors.tuna.tsinghua.edu.cn'
W: Failed to fetch https://mirrors.tuna.tsinghua.edu.cn/ubuntu-ports/dists/noble-backports/InRelease  Temporary failure resolving 'mirrors.tuna.tsinghua.edu.cn'
W: Failed to fetch https://mirrors.ustc.edu.cn/ubuntu-ports/dists/noble/InRelease  Temporary failure resolving 'mirrors.ustc.edu.cn'
W: Failed to fetch https://mirrors.ustc.edu.cn/ubuntu-ports/dists/noble-updates/InRelease  Temporary failure resolving 'mirrors.ustc.edu.cn'
W: Failed to fetch https://mirrors.ustc.edu.cn/ubuntu-ports/dists/noble-backports/InRelease  Temporary failure resolving 'mirrors.ustc.edu.cn'
W: Failed to fetch http://ports.ubuntu.com/ubuntu-ports/dists/noble-security/InRelease  Temporary failure resolving 'ports.ubuntu.com'
W: Some index files failed to download. They have been ignored, or old ones used instead.
```

## 原因

是 DNS 配置缺失，不是镜像站单独故障：resolvectl status 显示 eth0 没有 DNS scope，也没有默认 DNS 路由；/etc/resolv.conf 也显示 No DNS servers known。因此官方源和两个镜像都无法解析。

## 解决方法

配置dns

```bash
sudo resolvectl dns eth0 <DNS_IP>
sudo resolvectl domain eth0 '~.'
sudo resolvectl flush-caches
```

然后执行DNS 解析测试，可以查看到这两个域名解析出了相应的ip地址

```bash
getent hosts ports.ubuntu.com
getent hosts mirrors.ustc.edu.cn
```

再次执行，可以发现不报错了

```bash
sudo apt update
```
