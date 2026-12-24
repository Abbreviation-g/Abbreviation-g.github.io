---
id: "csdn-161836083"
title: "jenkins报错解决 java.net.UnknownHostException: updates.jenkins.io"
date: "2026-06-09"
createdAt: "2026-06-09"
category: "Jenkins"
tags: ["jenkins"]
excerpt: "解决方法，修改hosts。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/161836083"
---

# jenkins报错解决 java.net.UnknownHostException: updates.jenkins.io
解决方法，修改hosts

```bash
vim /etc/hosts
```

添加如下行
 ` 127.0.0.1 updates.jenkins.io`
