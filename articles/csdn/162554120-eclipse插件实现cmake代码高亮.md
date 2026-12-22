---
id: "csdn-162554120"
title: "eclipse插件实现cmake代码高亮"
date: "2026-07-03"
createdAt: "2026-07-03"
category: "eclipse"
tags: ["eclipse","java","lsp","lsp4e"]
excerpt: "插件id为local.cmake.editor。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162554120"
---

# eclipse插件实现cmake代码高亮
TM4E 是 Eclipse 里的 TextMate 语法高亮引擎。
 简单说：
 LSP 负责“语言智能”
 比如补全、hover、跳转、诊断、格式化。

TM4E 负责“文本怎么上色”
 它读取 .tmLanguage / .tmLanguage.json 这种 TextMate grammar，然后告诉 Eclipse 哪些是注释、字符串、变量、函数名、关键字。

所以你现在做 CMake 支持时：
 CMakeLists.txt
 -> content type: local.cmake.contentType
 -> Generic Editor 打开
 -> TM4E 读取 source.cmake grammar 做高亮
 -> LSP4E 启动 CMake Language Server 做补全/hover
 也就是说，TM4E 不提供补全，不懂 CMake 语义；它只负责按语法规则染色。
 之前只配了 cmake-language-server，没有高亮，就是因为这个 LSP server 不提供 semantic tokens，而 Eclipse 也没有 CMake grammar。

## 1.创建一个eclipse插件

插件id为local.cmake.editor
 plugin.xml 告诉 Eclipse：哪些文件是 CMake、用哪个编辑器打开、用哪个高亮规则。
 cmake.tmLanguage.json 告诉 TM4E：CMake 语法里哪些文本应该被标成注释、字符串、变量、命令等。
 插件整体链路是：

```
CMakeLists.txt
 -> local.cmake.contentType
 -> Generic Editor
 -> TMPresentationReconciler
 -> source.cmake
 -> cmake.tmLanguage.json
 -> 高亮显示
```

### 1.plugin.xml

1. contentTypes 这一段定义一个稳定的 CMake 文件类型：

```xml
<content-type
      id="local.cmake.contentType"
      name="CMake"
      base-type="org.eclipse.core.runtime.text"
      file-names="CMakeLists.txt"
      file-extensions="cmake">
</content-type>
```

意思是：

- local.cmake.contentType 是这个文件类型的 id
- 它属于普通文本类型
- 文件名为 CMakeLists.txt 的文件会匹配
- 扩展名为 .cmake 的文件也会匹配

2. tm4e.registry.grammars 这一段把 TextMate grammar 注册进 TM4E：

```xml
<grammar
      scopeName="source.cmake"
      path="syntaxes/cmake.tmLanguage.json">
</grammar>
```

意思是：有一种语法叫 source.cmake，规则文件在 syntaxes/cmake.tmLanguage.json。

3. 然后这段把文件类型和语法规则绑起来：

```xml
<scopeNameContentTypeBinding
      contentTypeId="local.cmake.contentType"
      scopeName="source.cmake">
</scopeNameContentTypeBinding>
```

也就是：凡是 local.cmake.contentType 的文件，就用 source.cmake 这套高亮规则。

4. editorContentTypeBinding 指定用 Generic Editor 打开：

```xml
<editorContentTypeBinding
      contentTypeId="local.cmake.contentType"
      editorId="org.eclipse.ui.genericeditor.GenericEditor">
</editorContentTypeBinding>
```

5. 最后这段是真正把 TM4E 高亮接到 Generic Editor 上：

```xml
<presentationReconciler
      class="org.eclipse.tm4e.ui.text.TMPresentationReconciler"
      contentType="local.cmake.contentType">
</presentationReconciler>
```

没有它，即使 grammar 注册了，Generic Editor 也未必会用 TM4E 来给文本上色。

```xml
<?xml version="1.0" encoding="UTF-8"?>
<?eclipse version="3.4"?>
<plugin>
   <extension point="org.eclipse.core.contenttype.contentTypes">
      <content-type
            id="local.cmake.contentType"
            name="CMake"
            base-type="org.eclipse.core.runtime.text"
            file-names="CMakeLists.txt"
            file-extensions="cmake">
      </content-type>
   </extension>

   <extension point="org.eclipse.tm4e.registry.grammars">
      <grammar
            scopeName="source.cmake"
            path="syntaxes/cmake.tmLanguage.json">
      </grammar>
      <scopeNameContentTypeBinding
            contentTypeId="local.cmake.contentType"
            scopeName="source.cmake">
      </scopeNameContentTypeBinding>
   </extension>

   <extension point="org.eclipse.ui.editors">
      <editorContentTypeBinding
            contentTypeId="local.cmake.contentType"
            editorId="org.eclipse.ui.genericeditor.GenericEditor">
      </editorContentTypeBinding>
   </extension>

   <extension point="org.eclipse.ui.genericeditor.presentationReconcilers">
      <presentationReconciler
            class="org.eclipse.tm4e.ui.text.TMPresentationReconciler"
            contentType="local.cmake.contentType">
      </presentationReconciler>
   </extension>
</plugin>
```

### 2.META-INF/MANIFEST.MF

```
Manifest-Version: 1.0
Bundle-ManifestVersion: 2
Bundle-Name: Local CMake Editor Support
Bundle-SymbolicName: local.cmake.editor;singleton:=true
Bundle-Version: 1.0.0
Bundle-Vendor: Local
Bundle-RequiredExecutionEnvironment: JavaSE-21
Require-Bundle: org.eclipse.core.runtime,
 org.eclipse.ui,
 org.eclipse.ui.genericeditor,
 org.eclipse.tm4e.registry,
 org.eclipse.tm4e.ui
 
```

### 3.syntaxes/cmake.tmLanguage.json

1. 最外层：

```json
"name": "CMake",
"scopeName": "source.cmake"
```

scopeName 必须和 plugin.xml 里的 source.cmake 对上。

2. patterns 是顶层匹配顺序：

```json
"patterns": [
  { "include": "#comments" },
  { "include": "#bracketComments" },
  { "include": "#strings" },
  { "include": "#variables" },
  { "include": "#commands" },
  { "include": "#constants" },
  { "match": "[()]", "name": "punctuation.section.parens.cmake" }
]
```

它依次尝试识别注释、字符串、变量、命令、常量、括号。

3. 几个重要规则：

- #.*$  匹配普通单行注释，比如 # hello
- #\[= \[ 到 \]= \]  匹配 CMake bracket comment，比如 #[[ … ]]
- 双引号字符串：

```json
"begin": "\"",
"end": "\"",
"name": "string.quoted.double.cmake"
```

里面还继续识别 ${…} 变量和转义字符。

4. CMake 变量：

- "\\$\\{[^}]+\\}"  匹配 ${PROJECT_NAME}。
- "\\$ENV\\{[^}]+\\}|\\$CACHE\\{[^}]+\\}"  匹配 $ENV{PATH} 和 $CACHE{…}。
- 常见命令： "cmake_minimum_required|project|add_executable|..."  这些会标成： "support.function.cmake"  比如： project(hellocmake) add_executable(${PROJECT_NAME} hellocmake.cpp)  project 和 add_executable 会被识别成 CMake 函数。

5. 兜底命令： "\\b[A-Za-z_][A-Za-z0-9_]*\\b(?=\\s*\\()"  意思是：只要是 xxx( 这种形态，即使命令不在常见列表里，也标成函数名。

```json
{
  "$schema": "https://raw.githubusercontent.com/martinring/tmlanguage/master/tmlanguage.json",
  "name": "CMake",
  "scopeName": "source.cmake",
  "patterns": [
    {
      "include": "#comments"
    },
    {
      "include": "#bracketComments"
    },
    {
      "include": "#strings"
    },
    {
      "include": "#variables"
    },
    {
      "include": "#commands"
    },
    {
      "include": "#constants"
    },
    {
      "match": "[()]",
      "name": "punctuation.section.parens.cmake"
    }
  ],
  "repository": {
    "bracketComments": {
      "patterns": [
        {
          "begin": "#\\[=*\\[",
          "end": "\\]=*\\]",
          "name": "comment.block.cmake"
        }
      ]
    },
    "comments": {
      "patterns": [
        {
          "match": "#.*$",
          "name": "comment.line.number-sign.cmake"
        }
      ]
    },
    "constants": {
      "patterns": [
        {
          "match": "\\b(ON|OFF|TRUE|FALSE|YES|NO|Y|N|IGNORE|NOTFOUND|COMMAND|POLICY|TARGET|TEST|EXISTS|IS_NEWER_THAN|IS_DIRECTORY|IS_SYMLINK|IS_ABSOLUTE|DEFINED|MATCHES|LESS|GREATER|EQUAL|LESS_EQUAL|GREATER_EQUAL|STRLESS|STRGREATER|STREQUAL|VERSION_LESS|VERSION_GREATER|VERSION_EQUAL|VERSION_LESS_EQUAL|VERSION_GREATER_EQUAL|AND|OR|NOT)\\b",
          "name": "constant.language.cmake"
        }
      ]
    },
    "commands": {
      "patterns": [
        {
          "match": "\\b(cmake_minimum_required|project|add_executable|add_library|target_link_libraries|target_include_directories|target_compile_definitions|target_compile_options|target_sources|target_link_options|set|unset|option|include|find_package|find_library|find_path|find_file|find_program|configure_file|install|if|elseif|else|endif|foreach|endforeach|while|endwhile|function|endfunction|macro|endmacro|message|list|string|file|execute_process|add_custom_command|add_custom_target|enable_testing|add_test|set_property|get_property|set_target_properties|get_target_property)\\b(?=\\s*\\()",
          "name": "support.function.cmake"
        },
        {
          "match": "\\b[A-Za-z_][A-Za-z0-9_]*\\b(?=\\s*\\()",
          "name": "entity.name.function.cmake"
        }
      ]
    },
    "strings": {
      "patterns": [
        {
          "begin": "\"",
          "end": "\"",
          "name": "string.quoted.double.cmake",
          "patterns": [
            {
              "include": "#variables"
            },
            {
              "match": "\\\\.",
              "name": "constant.character.escape.cmake"
            }
          ]
        },
        {
          "begin": "\\[=*\\[",
          "end": "\\]=*\\]",
          "name": "string.quoted.bracket.cmake",
          "patterns": [
            {
              "include": "#variables"
            }
          ]
        }
      ]
    },
    "variables": {
      "patterns": [
        {
          "match": "\\$\\{[^}]+\\}",
          "name": "variable.other.cmake"
        },
        {
          "match": "\\$ENV\\{[^}]+\\}|\\$CACHE\\{[^}]+\\}",
          "name": "variable.other.special.cmake"
        }
      ]
    }
  }
}
```

## 2.安装

因为local.cmake.editor插件只有配置文件，没有源代码，因此不需要编译，可以直接安装

1. 在eclipse目录下创建 dropins 文件夹，将 local.cmake.editor 文件夹放入
2. 使用clean模式重启eclipse

```bash
eclipse.exe -clean
```

3. 修改lsp4e映射 ![在这里插入图片描述](/assets/csdn/images/85dc45ea9bfac86476478404.png)
4. 重新打开CMakeLists.txt  可以看到CMakeLists.txt编辑器不仅实现了代码提示还实现了代码高亮 ![在这里插入图片描述](/assets/csdn/images/f68b85e2ab28369e5c3d6d05.png)
