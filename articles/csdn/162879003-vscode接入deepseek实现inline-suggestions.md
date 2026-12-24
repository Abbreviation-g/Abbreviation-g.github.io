---
id: "csdn-162879003"
title: "vscode接入deepseek实现inline suggestions"
date: "2026-07-14"
createdAt: "2026-07-14"
category: "VS Code"
tags: ["vscode","编辑器"]
excerpt: "【代码】vscode接入deepseek实现inline suggestions。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162879003"
---

# vscode接入deepseek实现inline suggestions
## 1.安装插件Continue - open-source AI code agent

Name: Continue - open-source AI code agent
 Id: Continue.continue
 Description: The leading open-source AI code agent
 Version: 2.0.0
 Publisher: Continue
 VS Marketplace Link: https://marketplace.visualstudio.com/items?itemName=Continue.continue

## 2.配置~.continue\config.json

```json
{
  "models": [
    {
	  "title": "deepseek-v4-flash",
	  "provider": "openai",
	  "model": "deepseek-v4-flash",
      "apiKey": "sk-",
      "apiBase": "https://api.deepseek.com/"
    }
  ],
  "tabAutocompleteModel": {
    "title": "deepseek-v4-flash",
    "provider": "openai",
    "model": "deepseek-v4-flash",
    "apiKey": "sk-",
    "apiBase": "https://api.deepseek.com/beta"
  },
  "tabAutocompleteOptions": {
    "useCache": true,
    "maxPromptTokens": 2048
  }
}
```

## 3.配置settings.json，开启continue的代码补全

1. 修改全局settings.json  将如下行加入到~\AppData\Roaming\Code\User\settings.json

```json
    "tabnine.experimentalAutoImports": true,
    "github.copilot.enable": {
        "*": true,
        "plaintext": false,
        "markdown": false,
        "scminput": false
    }
```

## 4.测试

![在这里插入图片描述](/assets/csdn/images/3975600cc9fbd83950d1837a.png)
