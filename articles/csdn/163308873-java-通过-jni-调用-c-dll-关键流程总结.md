---
id: "csdn-163308873"
title: "Java 通过 JNI 调用 C++ DLL：关键流程总结"
date: "2026-07-29"
category: "java"
tags: ["java","c++","jni"]
excerpt: "JNI 的核心作用是建立两端共同遵守的二进制接口：Java 端的方法声明决定接口，javac -h生成 C/C++ 函数签名，DLL 必须导出完全匹配的函数，JVM 才能完成绑定。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163308873"
---

# Java 通过 JNI 调用 C++ DLL：关键流程总结
## Java 通过 JNI 调用 C++ DLL：关键流程总结

### 1. 项目目标

本项目演示了 Windows 下最基本的 JNI 调用链：

```text
Java 声明 native 方法
    → javac 生成 JNI 头文件
    → C++ 按头文件实现导出函数
    → CMake 将 C++ 编译为 DLL
    → Java 加载 DLL 并调用其中的函数
```

JNI 的核心作用是建立两端共同遵守的二进制接口：Java 端的方法声明决定接口，`javac -h` 生成 C/C++ 函数签名，DLL 必须导出完全匹配的函数，JVM 才能完成绑定。

### 2. 项目中的关键文件

| 文件 | 作用 |
| --- | --- |
| `java_call_cpp/pom.xml` | Maven 构建配置，设置 `Main-Class`，并在打包时复制 `hello.dll` 到 `target` |
| `java_call_cpp/src/main/java/com/App.java` | Java 程序入口，调用 `Hello.helloFromCPP()` |
| `java_call_cpp/src/main/java/com/Hello.java` | 声明 native 方法，并按 JAR 目录优先加载 DLL |
| `java_call_cpp/src/main/java/com/com_Hello.h` | `javac -h` 生成的 JNI 头文件副本 |
| `cpp_native/src/com_Hello.h` | C++ 工程使用的 JNI 头文件 |
| `cpp_native/src/com_Hello.cpp` | JNI 函数的 C++ 实现 |
| `cpp_native/CMakeLists.txt` | 查找 JNI 头文件并构建动态库 |
| `cpp_native/CMakePresets.json` | MinGW 配置和构建预设 |

### 3. Java 工程结构

`java_call_cpp` 是一个 Maven JAR 工程，入口类是 `com.App`。参照 `java_native_access/java_call_cpp` 后，当前工程结构改为：

- maven-jar-plugin  在 JAR 清单中写入 Main-Class: com.App ，因此可以直接使用 java -jar 。
- maven-resources-plugin  在 prepare-package  阶段把 java_call_cpp/hello.dll  复制到 target ，让 DLL 与 JAR 同级。
- Hello  加载 DLL 时优先查找类或 JAR 所在目录下的 hello.dll ；如果该位置不存在，则回退到 user.dir/hello.dll ，兼容原来的 classpath 运行方式。

打包后的关键结构如下：

```text
java_call_cpp/
    pom.xml
    hello.dll
    target/
        java_call_cpp-1.0-SNAPSHOT.jar
        hello.dll
```

### 4. 完整调用链

#mermaid-svg-DR08WsrEnxmZTxhD{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;fill:#333;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-svg-DR08WsrEnxmZTxhD .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-svg-DR08WsrEnxmZTxhD .error-icon{fill:#552222;}#mermaid-svg-DR08WsrEnxmZTxhD .error-text{fill:#552222;stroke:#552222;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-thickness-normal{stroke-width:1px;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-thickness-thick{stroke-width:3.5px;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-pattern-solid{stroke-dasharray:0;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-svg-DR08WsrEnxmZTxhD .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-svg-DR08WsrEnxmZTxhD .marker{fill:#333333;stroke:#333333;}#mermaid-svg-DR08WsrEnxmZTxhD .marker.cross{stroke:#333333;}#mermaid-svg-DR08WsrEnxmZTxhD svg{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;}#mermaid-svg-DR08WsrEnxmZTxhD p{margin:0;}#mermaid-svg-DR08WsrEnxmZTxhD .label{font-family:"trebuchet ms",verdana,arial,sans-serif;color:#333;}#mermaid-svg-DR08WsrEnxmZTxhD .cluster-label text{fill:#333;}#mermaid-svg-DR08WsrEnxmZTxhD .cluster-label span{color:#333;}#mermaid-svg-DR08WsrEnxmZTxhD .cluster-label span p{background-color:transparent;}#mermaid-svg-DR08WsrEnxmZTxhD .label text,#mermaid-svg-DR08WsrEnxmZTxhD span{fill:#333;color:#333;}#mermaid-svg-DR08WsrEnxmZTxhD .node rect,#mermaid-svg-DR08WsrEnxmZTxhD .node circle,#mermaid-svg-DR08WsrEnxmZTxhD .node ellipse,#mermaid-svg-DR08WsrEnxmZTxhD .node polygon,#mermaid-svg-DR08WsrEnxmZTxhD .node path{fill:#ECECFF;stroke:#9370DB;stroke-width:1px;}#mermaid-svg-DR08WsrEnxmZTxhD .rough-node .label text,#mermaid-svg-DR08WsrEnxmZTxhD .node .label text,#mermaid-svg-DR08WsrEnxmZTxhD .image-shape .label,#mermaid-svg-DR08WsrEnxmZTxhD .icon-shape .label{text-anchor:middle;}#mermaid-svg-DR08WsrEnxmZTxhD .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-svg-DR08WsrEnxmZTxhD .rough-node .label,#mermaid-svg-DR08WsrEnxmZTxhD .node .label,#mermaid-svg-DR08WsrEnxmZTxhD .image-shape .label,#mermaid-svg-DR08WsrEnxmZTxhD .icon-shape .label{text-align:center;}#mermaid-svg-DR08WsrEnxmZTxhD .node.clickable{cursor:pointer;}#mermaid-svg-DR08WsrEnxmZTxhD .root .anchor path{fill:#333333!important;stroke-width:0;stroke:#333333;}#mermaid-svg-DR08WsrEnxmZTxhD .arrowheadPath{fill:#333333;}#mermaid-svg-DR08WsrEnxmZTxhD .edgePath .path{stroke:#333333;stroke-width:2.0px;}#mermaid-svg-DR08WsrEnxmZTxhD .flowchart-link{stroke:#333333;fill:none;}#mermaid-svg-DR08WsrEnxmZTxhD .edgeLabel{background-color:rgba(232,232,232, 0.8);text-align:center;}#mermaid-svg-DR08WsrEnxmZTxhD .edgeLabel p{background-color:rgba(232,232,232, 0.8);}#mermaid-svg-DR08WsrEnxmZTxhD .edgeLabel rect{opacity:0.5;background-color:rgba(232,232,232, 0.8);fill:rgba(232,232,232, 0.8);}#mermaid-svg-DR08WsrEnxmZTxhD .labelBkg{background-color:rgba(232, 232, 232, 0.5);}#mermaid-svg-DR08WsrEnxmZTxhD .cluster rect{fill:#ffffde;stroke:#aaaa33;stroke-width:1px;}#mermaid-svg-DR08WsrEnxmZTxhD .cluster text{fill:#333;}#mermaid-svg-DR08WsrEnxmZTxhD .cluster span{color:#333;}#mermaid-svg-DR08WsrEnxmZTxhD div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:12px;background:hsl(80, 100%, 96.2745098039%);border:1px solid #aaaa33;border-radius:2px;pointer-events:none;z-index:100;}#mermaid-svg-DR08WsrEnxmZTxhD .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#333;}#mermaid-svg-DR08WsrEnxmZTxhD rect.text{fill:none;stroke-width:0;}#mermaid-svg-DR08WsrEnxmZTxhD .icon-shape,#mermaid-svg-DR08WsrEnxmZTxhD .image-shape{background-color:rgba(232,232,232, 0.8);text-align:center;}#mermaid-svg-DR08WsrEnxmZTxhD .icon-shape p,#mermaid-svg-DR08WsrEnxmZTxhD .image-shape p{background-color:rgba(232,232,232, 0.8);padding:2px;}#mermaid-svg-DR08WsrEnxmZTxhD .icon-shape .label rect,#mermaid-svg-DR08WsrEnxmZTxhD .image-shape .label rect{opacity:0.5;background-color:rgba(232,232,232, 0.8);fill:rgba(232,232,232, 0.8);}#mermaid-svg-DR08WsrEnxmZTxhD .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-svg-DR08WsrEnxmZTxhD .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-svg-DR08WsrEnxmZTxhD :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}

App.main()

new Hello().helloFromCPP()

Hello 静态初始化

System.load(JAR 同级或 user.dir 下的 hello.dll)

JVM 加载 DLL

查找 Java_com_Hello_helloFromCPP

执行 C++ printf()

实际运行顺序如下：

1. JVM 进入 com.App.main() 。
2. new Hello()  首次使用 Hello  类，触发其静态初始化块。
3. 静态初始化块优先加载 JAR 同级目录中的 hello.dll ，否则回退到当前工作目录中的 hello.dll 。
4. Java 调用 helloFromCPP() 。
5. JVM 在 DLL 中查找与该方法匹配的 JNI 导出符号。
6. JVM 进入 C++ 实现并输出 im from cpp 。

### 5. Java 端声明 native 方法

`Hello.java` 中的关键代码为：

```java
package com;

import java.net.URISyntaxException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Hello {

    public native void helloFromCPP();

    static {
        Path dllPath = resolveDllPath();
        System.out.println(dllPath);
        System.load(dllPath.toString());
    }

    private static Path resolveDllPath() {
        Path fallbackPath = Path.of(System.getProperty("user.dir"), "hello.dll").toAbsolutePath().normalize();
        try {
            Path codePath = Path.of(Hello.class.getProtectionDomain().getCodeSource().getLocation().toURI());
            Path baseDir = codePath.toFile().isFile() ? codePath.getParent() : codePath;
            Path jarSideDll = baseDir.resolve("hello.dll").toAbsolutePath().normalize();
            return Files.exists(jarSideDll) ? jarSideDll : fallbackPath;
        } catch (URISyntaxException e) {
            return fallbackPath;
        }
    }
}
```

关键点：

- native  表示该方法只有 Java 声明，具体实现位于本地动态库中。
- 当前方法是实例方法，没有业务参数，返回值为 void ，JNI 描述符是 ()V 。
- 项目使用 System.load(绝对路径) ，不是 System.loadLibrary("hello") 。
- 使用 java -jar target/java_call_cpp-1.0-SNAPSHOT.jar  时，DLL 应位于 JAR 同级目录，即 target/hello.dll 。
- 使用 java -cp target/classes com.App  时，如果 target/classes/hello.dll  不存在，会回退加载当前工作目录下的 hello.dll 。

`App.java` 发起实际调用：

```java
new Hello().helloFromCPP();
```

### 6. 生成 JNI 头文件

在 `java_call_cpp` 目录中执行：

```bash
mkdir -p target/jni-classes

javac -encoding UTF-8 \
    -h ./src/main/java/com \
    -d ./target/jni-classes \
    ./src/main/java/com/Hello.java

cp -f \
    ./src/main/java/com/com_Hello.h \
    ../cpp_native/src/com_Hello.h
```

`-h` 指定 JNI 头文件的输出目录，`-d` 将临时生成的 `.class` 文件放入 `target`，避免污染源码目录。

生成的核心声明为：

```cpp
JNIEXPORT void JNICALL Java_com_Hello_helloFromCPP
  (JNIEnv *, jobject);
```

函数名来自 Java 的包名、类名和方法名：

```text
Java_ + com + Hello + helloFromCPP
= Java_com_Hello_helloFromCPP
```

这里使用的是 Java 包名 `com`，与 Maven 的 `groupId` `com.example` 无关。

两个由 JVM 自动传入的参数分别是：

- JNIEnv * ：JNI 环境指针，用于字符串转换、对象访问、异常处理等 JNI 操作。
- jobject ：调用该非静态 native 方法的当前 Hello  对象；如果 Java 方法是 static native ，这里会改为 jclass 。

生成文件中的 `extern "C"` 用于关闭 C++ 名字改编，`JNIEXPORT` 负责导出符号，`JNICALL` 指定 JNI 调用约定。带有 `DO NOT EDIT THIS FILE` 标记的头文件不应手工修改。

### 7. C++ 实现 JNI 函数

`cpp_native/src/com_Hello.cpp` 按生成的声明实现函数：

```cpp
#include <jni.h>
#include <stdio.h>
#include "com_Hello.h"

JNIEXPORT void JNICALL Java_com_Hello_helloFromCPP
  (JNIEnv *, jobject) {

    printf("%s\n", "im from cpp");
}
```

C++ 函数名、返回值、参数顺序和调用约定必须与生成的头文件完全一致。本例没有 Java 业务参数和返回值，因此不涉及 `jstring`、`jint` 等类型转换。

### 8. 使用 CMake 构建 DLL

`CMakeLists.txt` 的核心配置是：

```cmake
add_library(hello SHARED
    src/com_Hello.cpp
)

find_package(JNI REQUIRED)

target_include_directories(hello PRIVATE
    ${JNI_INCLUDE_DIRS}
)
```

- add_library(hello SHARED ...)  创建动态库目标。
- find_package(JNI REQUIRED)  根据 JDK 环境查找 jni.h  和 Windows 平台的 jni_md.h 。
- JAVA_HOME  应指向有效的 JDK，Java 与 DLL 的体系结构必须一致，例如都为 x64。
- 本例的 DLL 由 JVM 加载，C++ 代码也没有主动创建 JVM，因此当前实现只需要 JNI 头文件，不需要显式链接 jvm.lib 。

项目提供了 MinGW 预设。正常情况下可在 `cpp_native` 目录执行：

```bash
cmake --preset mingw
cmake --build --preset mingwbuild
```

MinGW 构建的实际 DLL 名称是：

```text
cpp_native/build/mingw/libhello.dll
```

如果项目目录曾被移动或重命名，旧的 `CMakeCache.txt` 会记录失效的绝对路径。此时可使用一个新的构建目录重新配置：

```bash
cmake --preset mingw -B ./build/jni
cmake --build ./build/jni
```

对应产物为 `cpp_native/build/jni/libhello.dll`。

### 9. 将 DLL 交给 Java 工程

MinGW/CMake 生成的是 `libhello.dll`，但当前 Java 代码加载的文件名是 `hello.dll`，所以需要先复制并改名到 `java_call_cpp` 目录。

使用默认预设构建目录时，在 `cpp_native` 目录执行：

```bash
cp -f \
    ./build/mingw/libhello.dll \
    ../java_call_cpp/hello.dll
```

如果使用了上面的新构建目录，则源文件改为 `build/jni/libhello.dll`。

随后执行 `mvn package` 时，Maven 会再把 `java_call_cpp/hello.dll` 复制到 `java_call_cpp/target/hello.dll`，使它与可执行 JAR 同级。

`libhello.dll.a` 是供其他原生程序链接 DLL 时使用的导入库，Java 运行本例不需要它。项目的 Git 忽略规则也不会提交 DLL，因此新环境需要重新构建并执行复制步骤。

### 10. 打包并使用 java -jar 测试

在 `java_call_cpp` 目录执行：

```bash
mvn package
java -jar ./target/java_call_cpp-1.0-SNAPSHOT.jar
```

`mvn package` 会完成 Java 编译、生成 `target/java_call_cpp-1.0-SNAPSHOT.jar`，并把 `hello.dll` 复制到 `target` 目录。

也可以保留 classpath 方式做快速测试：

```bash
mvn compile
java -cp ./target/classes com.App
```

成功输出为：

```text
Hello World!
C:\source\learning_cpp_vscode\java_native_interface\java_call_cpp\target\hello.dll
im from cpp
```

最后一行来自 C++ DLL，说明以下环节均已成功：

1. Java 找到并加载 DLL。
2. JVM 找到正确的 JNI 导出符号。
3. Java 调用已经进入 C++ 实现。

### 11. 修改接口时必须同步的内容

只要修改以下任一内容，就必须重新执行 `javac -h`、同步头文件、重新构建 DLL：

- Java 包名；
- Java 类名；
- native 方法名；
- 方法是否为 static ；
- 参数类型或数量；
- 返回值类型；
- native 方法是否重载。

正确的依赖方向是：

```text
Hello.java 中的 native 声明
    → javac -h 重新生成 com_Hello.h
    → C++ 按新头文件修改实现
    → 重新构建并复制 DLL
    → 重新运行 Java
```

不要通过手工修改生成的头文件来反向改变 Java 接口。

### 12. 常见失败位置

| 现象 | 重点检查 |
| --- | --- |
| CMake 找不到 JNI | `JAVA_HOME` 是否指向完整 JDK，而不是 JRE；重新配置 CMake |
| `Can't load ... hello.dll` | `java -jar` 时检查 `target/hello.dll` 是否存在；classpath 运行时检查当前目录是否有 `hello.dll` |
| `UnsatisfiedLinkError`，提示找不到 native 方法 | Java 声明、生成头文件、C++ 导出函数和 DLL 是否为同一版本 |
| DLL 存在但仍无法加载 | Java 与 DLL 位数是否一致，DLL 依赖的运行库是否可被 Windows 找到 |
| CMake 提示源码目录与缓存目录不一致 | 项目目录曾移动；使用新的构建目录重新配置 |
| 修改 Java 接口后仍执行旧逻辑 | 重新生成头文件、重建 DLL，并覆盖 `java_call_cpp/hello.dll` |

## 完整代码

### 1.java端，工程名

java_call_cpp

#### 1.

pom.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>java_call_cpp</artifactId>
  <version>1.0-SNAPSHOT</version>
  <name>java_call_cpp</name>
  <properties>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <maven.compiler.source>17</maven.compiler.source>
    <maven.compiler.target>17</maven.compiler.target>
  </properties>
  <dependencies>
  </dependencies>
  <build>
    <plugins>
      <!-- 设置 JAR 的 Main-Class，支持 java -jar 测试。 -->
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-jar-plugin</artifactId>
        <version>3.0.2</version>
        <configuration>
          <archive>
            <manifest>
              <mainClass>com.App</mainClass>
            </manifest>
          </archive>
        </configuration>
      </plugin>
      <!-- 打包时将 DLL 复制到 target 目录，与 JAR 同级。 -->
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-resources-plugin</artifactId>
        <version>3.0.2</version>
        <executions>
          <execution>
            <id>copy-native-dll</id>
            <phase>prepare-package</phase>
            <goals>
              <goal>copy-resources</goal>
            </goals>
            <configuration>
              <outputDirectory>${project.build.directory}</outputDirectory>
              <resources>
                <resource>
                  <directory>${project.basedir}</directory>
                  <includes>
                    <include>hello.dll</include>
                  </includes>
                </resource>
              </resources>
            </configuration>
          </execution>
        </executions>
      </plugin>
    </plugins>
  </build>
</project>
```

#### 2.

src\main\java\com\Hello.java

```java
package com;

import java.nio.file.Path;

public class Hello {

    public native void helloFromCPP();

    static {
        Path dllPath = resolveDllPath();
        System.out.println(dllPath);
        System.load(dllPath.toString());
    }

    private static Path resolveDllPath() {
        return Path.of(System.getProperty("user.dir"), "libhello.dll").toAbsolutePath().normalize();
    }
}
```

#### 3.

src\main\java\com\App.java

```java
package com;

public class App 
{
    public static void main( String[] args )
    {
        System.out.println( "Hello World!" );
        new Hello().helloFromCPP();
    }
}
```

#### 4.生成头文件

com_Hello.h

```bash
cd src/main/java/com
javac Hello.java -h .
```

可以看到生成了`com_Hello.h`和`Hello.class`
 其中`com_Hello.h`需要`mv`到cpp工程的`src`目录下，`Hello.class`删掉

```bash
mv com_Hello.h ../../../../../cpp_native/src/
rm Hello.class
```

### 2.cpp端，工程名

cpp_native

#### 1.

CMakeLists.txt

```cpp
cmake_minimum_required(VERSION 3.14)
project(hello_jni LANGUAGES CXX)

# 创建动态库目标
add_library(hello SHARED
    src/com_Hello.cpp
)

# 查找 JNI（Java Native Interface）头文件和库
find_package(JNI REQUIRED)
# 添加 JNI 头文件目录
target_include_directories(hello PRIVATE
    ${JNI_INCLUDE_DIRS}
)
```

#### 2.

CMakePresets.json

```json
{
    "version": 6,
    "configurePresets": [
        {
            "name": "mingw",
            "displayName": "GCC 9.2.0 mingw32",
            "description": "Using compilers: gcc, g++",
            "generator": "MinGW Makefiles",
            "binaryDir": "${sourceDir}/build/${presetName}",
            "cacheVariables": {
                "CMAKE_C_COMPILER": "gcc",
                "CMAKE_CXX_COMPILER": "g++",
                "CMAKE_MAKE_PROGRAM": "mingw32-make",
                "CMAKE_BUILD_TYPE": "Debug",
                "CMAKE_EXPORT_COMPILE_COMMANDS": "ON"
            }
        }
    ],
    "buildPresets": [
        {
            "name": "mingwbuild",
            "displayName": "Build with MinGW",
            "description": "Build the project using the mingw configure preset.",
            "configurePreset": "mingw"
        }
    ]
}
```

#### 3.

src\com_Hello.h

```cpp
/* DO NOT EDIT THIS FILE - it is machine generated */
#include <jni.h>
/* Header for class com_Hello */

#ifndef _Included_com_Hello
#define _Included_com_Hello
#ifdef __cplusplus
extern "C" {
#endif
/*
 * Class:     com_Hello
 * Method:    helloFromCPP
 * Signature: ()V
 */
JNIEXPORT void JNICALL Java_com_Hello_helloFromCPP
  (JNIEnv *, jobject);

#ifdef __cplusplus
}
#endif
#endif
```

#### 4.

src\com_Hello.cpp

```cpp
#include <jni.h>
#include <stdio.h>
#include "com_Hello.h"

JNIEXPORT void JNICALL Java_com_Hello_helloFromCPP
  (JNIEnv *, jobject) {

    printf("%s\n", "im from cpp");
  }
```

### 3.编译和调用方式

#### 1.编译cpp端

cpp_native

```bash
cmake --preset mingw
cmake --build --preset mingwbuild
```

编译后可以看到如下输出，`libhello.dll`已被生成

```txt
[ 50%] Building CXX object CMakeFiles/hello.dir/src/com_Hello.cpp.obj
[100%] Linking CXX shared library libhello.dll
[100%] Built target hello
```

#### 2.将

libhello.dll

复制到java工程的根目录

```bash
cp cpp_native/build/mingw/libhello.dll java_call_cpp/
```

#### 3.编译java工程

```bash
mvn package
```

#### 4.运行java工程，调用dll

```bash
$ java -jar target/java_call_cpp-1.0-SNAPSHOT.jar 
Hello World!
C:\source\learning_cpp_vscode\java_native_interface\java_call_cpp\hello.dll
im from cpp
```
