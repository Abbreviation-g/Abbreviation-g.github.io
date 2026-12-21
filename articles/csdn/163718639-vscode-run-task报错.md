---
id: "csdn-163718639"
title: "vscode run task报错"
date: "2026-08-13"
category: "vscode"
tags: ["vscode"]
excerpt: "我在中配置了默认terminal为pwsh.exe，为了保证中文不乱码，还配置了chcp 65001。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163718639"
---

# vscode run task报错
## 1.配置如下

我在`settings.json`中配置了默认terminal为`pwsh.exe`，为了保证中文不乱码，还配置了

- chcp 65001  chcp 是 Change Code Page（更改代码页）的缩写，65001 代表 UTF-8 编码标准。‌‌
- [Console]::OutputEncoding = [System.Text.Encoding]::UTF8;  设置输出编码
- [Console]::InputEncoding = [System.Text.Encoding]::UTF8  设置输入编码

### 1.

settings.json

```json
{
    "C_Cpp.intelliSenseEngine": "disabled",
    "terminal.integrated.profiles.windows": {
        "PowerShell 7": {
            "args": [
                "-NoExit",
                "-Command",
                "chcp 65001 | Out-Null;",
                "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8;",
                "[Console]::InputEncoding = [System.Text.Encoding]::UTF8"
            ],
            "path": "C:\\sw\\PowerShell-7.4.17\\pwsh.exe"
        }
    },
    "terminal.integrated.defaultProfile.windows": "PowerShell 7"
}
```

### 2.

tasks.json

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "CMake: clean (mingw build)",
            "type": "shell",
            "command": "cmake",
            "args": [
                "--build",
                "--preset",
                "mingwbuild",
                "--target",
                "clean"
            ],
            "options": {
                "cwd": "${workspaceFolder}"
            },
            "problemMatcher": []
        }
    ]
}
```

## 2.报错内容

然后我在ctrl+shift+p -> tasks: run task -> CMake: clean (mingw build)时，terminal输出错误如下

```bash
 *  Executing task: cmake --build --preset mingwbuild --target clean 

ParserError: 
Line |
   1 |  … nsole]::InputEncoding = [System.Text.Encoding]::UTF8 -Command cmake - …
     |                                                         ~~~~~~~~
     | Unexpected token '-Command' in expression or statement.
```

## 3.报错原因

> 根因不在 tasks.json ，而是在 settings.json 里，PowerShell 7 的启动参数被写成了 -Command，导致 VS Code 任务在启动终端时被错误地当成了可执行命令参数，出现了：The term ‘-Command’ is not recognized…

## 4.问题解决

为了保证pwsh这个terminal中文不乱码，因此不能修改`settings.json`。

## 1.方法一(推荐)

修改task，将 “type” 从 “shell” 改为 “process”，避免使用默认 shell（PowerShell）导致的 -Command 包装。
 `tasks.json`

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "CMake: clean (mingw build)",
            "type": "process",
            "command": "cmake",
            "args": [
                "--build",
                "--preset",
                "mingwbuild",
                "--target",
                "clean"
            ],
            "options": {
                "cwd": "${workspaceFolder}"
            },
            "problemMatcher": []
        }
    ]
}
```

## 2.方法二

指定shell的启动方式
 在options下增加shell的启动方式启动参数，规避`settings.json`的默认terminal的启动参数
 `tasks.json`

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "CMake: clean (mingw build)",
            "type": "shell",
            "command": "cmake",
            "args": [
                "--build",
                "--preset",
                "mingwbuild",
                "--target",
                "clean"
            ],
            "options": {
                "cwd": "${workspaceFolder}",
                "shell": {
                    "executable": "C:\\sw\\PowerShell-7.4.17\\pwsh.exe",
                    "args": [
                        "-NoLogo",
                        "-NoProfile"
                    ]
                }
            },
            "problemMatcher": []
        }
    ]
}
```
