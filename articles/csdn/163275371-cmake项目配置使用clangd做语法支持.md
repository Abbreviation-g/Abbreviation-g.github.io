---
id: "csdn-163275371"
title: "cmake项目配置使用clangd做语法支持"
date: "2026-07-28"
createdAt: "2026-07-28"
category: "C++"
tags: ["cpp","clangd"]
excerpt: "禁用cpp工程默认的intelliSenseEngine。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163275371"
---

# 1.安装
## 1.安装clangd
1. 下载llvm [llvm-project/releases](https://github.com/llvm/llvm-project/releases)
2. 安装到操作系统，默认安装路径为`C:\Program Files\LLVM\bin\`
3. 并配置环境变量，将`C:\Program Files\LLVM\bin\`添加到path环境变量中
4. 测试
```bash
C:\>where clangd
C:\Program Files\LLVM\bin\clangd.exe

C:\>clangd --version
clangd version 15.0.1
Features: windows
Platform: x86_64-pc-windows-msvc
```
## 2.vscode中安装clangd插件
Name: clangd
Id: llvm-vs-code-extensions.vscode-clangd
Description: C/C++ completion, navigation, and insights
Version: 0.6.0
Publisher: LLVM
VS Marketplace Link: https://marketplace.visualstudio.com/items?itemName=llvm-vs-code-extensions.vscode-clangd

# 2.配置
指定clangd查询路径的两种方法
参考文档[Clang 24.0.0git documentation
](https://clang.llvm.org/docs/genindex.html)
## 2.1 方法一 在`settings.json`中指定
在`settings.json`中指定`compile-commands-dir`和`query-driver`
### 2.1.1.`settings.json`
```json
{
    "C_Cpp.intelliSenseEngine": "disabled"
    "clangd.arguments": [
        "--compile-commands-dir=build/mingw",
        "--query-driver=C:/msys64/ucrt64/bin/g++.exe"
    ],
}
```
如果环境变量中没有`clangd`，或者你想使用指定版本的`clangd`，那么你可以使用`clangd.path`参数指定`clangd`的路径
```json
"clangd.path": "C:\\sw\\clang+llvm-22.1.0-x86_64-pc-windows-msvc\\bin\\clangd.exe",
```
### 2.1.2.`.clangd`
```config
CompileFlags:
  Add:
    - "-std=c++23"
  #   - "-IC:/install/my_sort_static_lib/include"

Index:
  # 启用后台索引，以便提供跨文件跳转和补全。
  Background: Build
```
> 其中-std=c++23表示使用的c++版本为c++23
> -I是添加附加的头文件搜索路径，相当于gcc的-I参数
> - -I的内容是从`build\mingw\compile_commands.json`获取到的
> - `build\mingw\compile_commands.json`里面包含了`includes_CXX.rsp`，对应着一个文件，
> - `includes_CXX.rsp`的文件内容就是-I参数，把`includes_CXX.rsp`的里面的头文件搜索路径复制下来，放到`.clangd的Add里面即可`


## 2.2 方法二：在 `.clangd` 中指定 `toolchain`

### 2.2.1. 配置 `.clangd` 文件
在项目根目录下创建 `.clangd` 文件，并添加以下配置：

```config
CompileFlags:
  CompilationDatabase: build/mingw/compile_commands.json
  Add:
    - "-std=c++23"
    - "--target=x86_64-w64-mingw32"
  #  - "--gcc-toolchain=C:/msys64/ucrt64"
  #   - "-IC:/install/my_sort_static_lib/include"
  # Compiler: C:/msys64/ucrt64/bin/g++.exe

Index:
  # 启用后台索引，以便提供跨文件跳转和补全。
  Background: Build
```

> **关于 `--target` 参数**：
> - 其值 `x86_64-w64-mingw32` 由 `g++ -dumpmachine` 命令输出。它是 Clang/LLVM 的“目标三元组”（target triple），一种标准化的平台标识字符串，并非随意编写或从某个文件手动提取。其格式通常为：`<架构>-<厂商>-<操作系统>-<运行环境/ABI>`。
> - 若未正确配置 `--target`，clangd 可能无法正确解析标准库头文件（如 `<stdio.h>` 或 `<vector>`），导致代码跳转失败或智能补全错误。
> - 正确配置 `--target` 后，通常可以不再单独指定 `compiler` 和 `--gcc-toolchain` 参数。

> **关于 `Add` 指令**：
> - `Add` 用于添加额外的头文件搜索路径，其作用相当于 GCC 的 `-I` 参数。
> - 这些 `-I` 路径信息来源于 `build/mingw/compile_commands.json` 文件。
> - `compile_commands.json` 文件中可能包含对 `includes_CXX.rsp` 文件的引用，该文件的内容即为一系列 `-I` 参数。
> - 您可以将 `includes_CXX.rsp` 文件中的头文件搜索路径复制出来，并逐一添加到 `.clangd` 文件的 `Add` 列表中。

### 2.2.2. 配置 `.vscode\settings.json` 文件
在 VS Code 中，需要禁用其默认的 C/C++ IntelliSense 引擎，以避免与 clangd 冲突：

```json
{
    "C_Cpp.intelliSenseEngine": "disabled"
}
```
## 3.重启language server
`ctrl+shift+p `执行`clangd: restart language server`即可
如果还不行，那么
`ctrl+shift+p `执行`Developer: Reload window`即可
