---
id: "csdn-163701962"
title: "vscode配置python的formatter"
date: "2026-08-12"
category: "vscode"
tags: ["vscode","python"]
excerpt: "【代码】vscode配置python的formatter。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163701962"
---

# vscode配置python的formatter
## 1.安装插件

Name: Black Formatter
 Id: ms-python.black-formatter
 Description: Formatting support for Python files using the Black formatter.
 Version: 2026.6.0
 Publisher: Microsoft
 VS Marketplace Link: https://marketplace.visualstudio.com/items?itemName=ms-python.black-formatter

## 2.配置

settings.json

```json
{
    "python-envs.defaultEnvManager": "ms-python.python:system",
    "[python]": {
        "editor.defaultFormatter": "ms-python.black-formatter",
        "editor.formatOnSave": true
    }
}
```
