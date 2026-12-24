---
id: "csdn-163726659"
title: "在vscode中配置clangd结合clang-tidy实现静态代码检查"
date: "2026-08-13"
createdAt: "2026-08-13"
category: "VS Code"
tags: ["vscode","clang","clang-tidy"]
excerpt: "clangd准备步骤clang-tidy 是 LLVM 官方出品的 C++ 静态代码分析工具‌，基于 Clang 构建，用于自动检测代码中的风格问题、潜在错误和性能隐患，并支持自动修复建议。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163726659"
---

准备步骤 [cmake项目配置使用clangd做语法支持](https://blog.csdn.net/ASDQWE09876/article/details/163275371)

> clang-tidy 是 LLVM 官方出品的 C++ 静态代码分析工具‌，基于 Clang 构建，用于自动检测代码中的风格问题、潜在错误和性能隐患，并支持自动修复建议 
> 参考文档[Clang-Tidy](https://clang.llvm.org/extra/clang-tidy/)
# 1.在`clangd`启动命令中加上`--clang-tidy`
```json
 "clangd.arguments": [
     "--compile-commands-dir=build/mingw",
     "--query-driver=C:/msys64/ucrt64/bin/g++.exe",
     "--clang-tidy"
 ],
```
说明：

	--clang-tidy：让 clangd 在编辑器里运行 clang-tidy 检查，结果会以诊断形式显示在 Problems/Errors 面板。
	--clang-tidy-checks=-*：默认关闭所有检查，仅当有显式请求（如 // NOLINT、// NOLINTNEXTLINE）时才报告。这避免了 clangd 内嵌 clang-tidy 产生大量噪音。
	同时保留了此前的 --compile-commands-dir=build/mingw 和 --query-driver（指向你的 MSYS2/UCRT64 编译器）。

其中`--clang-tidy-checks`时可选项。如果你的 .clang-tidy 已经配置了你想要的检查集合，可以把 --clang-tidy-checks=-* 这行去掉，让 clangd 直接使用 .clang-tidy 中的规则
# 2. 在项目根目录下新建`.clang-tidy`

```yaml
---
---
# clang-tidy configuration for this project
# A practical, moderate set of checks covering correctness, performance
# and modern C++ style. Disables the noisy identifier-length default so
# short loop variables (i, n, v) are allowed.
Checks: >-
  -*,
  clang-analyzer-*,
  bugprone-*,
  performance-*,
  modernize-*,
  readability-*,
  cppcoreguidelines-*,
  hicpp-*,
  -modernize-use-trailing-return-type,
  -readability-identifier-length

# Treat no warnings as errors by default (empty means none).
WarningsAsErrors: ''

# Run checks on all headers under the project root.
HeaderFilterRegex: '.*'

# Use the project's .clang-format if present, otherwise default style.
FormatStyle: file

CheckOptions:
  - key: modernize-use-trailing-return-type.IgnoreMacros
    value: 'true'
  - key: readability-identifier-naming.StrictMode
    value: 'false'
  - key: readability-identifier-length.MinimumVariableNameLength
    value: '3'
...


```

# 3. 重启 clangd
修改后需要重启 clangd才能生效。
Ctrl+Shift+P → clangd: Restart language server。
重启clangd后，即可实现自动检查
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/b5499fbdd93b4e469bfaf239195f36ec.png)

# 4.执行手动检查
在`tasks.json`中增加一个task，该task的作用是执行clang-tidy命令
```json
{
    "label": "clang-tidy: check all sources",
    "type": "process",
    "command": "clang-tidy",
    "args": [
        "-p",
        "build/mingw",
        "${workspaceFolder}/src/main.cpp",
        "${workspaceFolder}/cpp17_lambda/main.cpp",
        "${workspaceFolder}/cpp17_if_switch/main.cpp",
        "${workspaceFolder}/cpp17_structured_binding/main.cpp",
        "${workspaceFolder}/cpp17_byte/main.cpp",
        "${workspaceFolder}/cpp17_charconv/main.cpp",
        "${workspaceFolder}/cpp20_span/main.cpp",
        "${workspaceFolder}/cpp20_syncstream/main.cpp",
        "${workspaceFolder}/cpp20_jthread/main.cpp",
        "${workspaceFolder}/cpp20_ranges/main.cpp",
        "${workspaceFolder}/cpp20_source_location/main.cpp",
        "--",
        "-std=c++23",
        "--target=x86_64-w64-mingw32",
        "--gcc-toolchain=C:/msys64/ucrt64"
    ],
    "options": {
        "cwd": "${workspaceFolder}"
    },
    "problemMatcher": []
}
```

	用 clang-tidy 检查项目所有源文件：
	使用编译数据库：-p build/mingw
	传入标准库解析参数：-std=gnu++2b --gcc-toolchain=C:/msys64/ucrt64
	类型为 process（不经过 PowerShell 包装）

在 VS Code 里：
- Ctrl+Shift+P → "Tasks: Run Task"
- 选择 "clang-tidy: check all sources"

之后即可在终端中看到每个文件的检查告警。
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/4d8b154df6294e67a9427623373f271f.png)
