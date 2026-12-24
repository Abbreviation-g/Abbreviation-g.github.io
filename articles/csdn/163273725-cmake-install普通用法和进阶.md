---
id: "csdn-163273725"
title: "cmake install普通用法和进阶"
date: "2026-07-28"
createdAt: "2026-07-28"
category: "CMake/构建"
tags: ["cmake","cpp"]
excerpt: "前提准备。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163273725"
---

> 前提准备[cmake 创建和使用静态库(极简版)](https://blog.csdn.net/ASDQWE09876/article/details/163248994)

# 1.使用cmake install安装静态库
修改静态库工程`my_sort_static_lib`
## 1.`src\CMakeLists.txt`
参考文档 
[cmake install targets](https://cmake.org/cmake/help/latest/command/install.html#targets)
[cmake GNUInstallDirs](https://cmake.org/cmake/help/latest/module/GNUInstallDirs.html)
>GNUInstallDirs常见变量：
CMAKE_INSTALL_BINDIR    → bin
CMAKE_INSTALL_LIBDIR    → lib / lib64
CMAKE_INSTALL_INCLUDEDIR → include
CMAKE_INSTALL_DATAROOTDIR → share

增加如下行
```cpp
#https://cmake.org/cmake/help/latest/module/GNUInstallDirs.html
include(GNUInstallDirs)
# https://cmake.org/cmake/help/latest/command/install.html#targets
INSTALL(TARGETS my_sort_static_lib
    ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
)

INSTALL(FILES sort_algorithms.h 
    DESTINATION ${CMAKE_INSTALL_INCLUDEDIR}
)

INSTALL(FILES ../readme.md
    DESTINATION ${CMAKE_INSTALL_INFODIR}
)
```
## 2.`CMakePresets.json`
在configurePresets的mingw的cacheVariables中增加如下行，用以配置安装前缀
```json
"CMAKE_INSTALL_PREFIX": "C:/install/my_sort_static_lib"
```
## 3.执行安装命令
由于我们修改了cmake，因此要重新刷新变量
```bash
cmake -S . --preset mingw
```
再安装
```bash
cmake --install build/mingw
```
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/137a203cd1ba4c93a700ccc123e59aed.png)
安装后，使用静态库的方法依然不变

# 2.进阶
当前情况下如果要使用静态库，有三个步骤
1. 添加头文件搜索路径（等价于 g++ -I）
```cpp
target_include_directories(use_my_sort_static_lib PRIVATE
    "${CMAKE_PREFIX_PATH}/include"
)
```

2. 添加库文件搜索路径（等价于 g++ -L）
```cpp
target_link_directories(use_my_sort_static_lib PRIVATE
    "${CMAKE_PREFIX_PATH}/lib"
)
```
3. 链接静态库（CMake 会在上面的 link directories 中查找 libmy_sort_static_lib.a）（等价于 g++ -lmy_sort_static_lib）
```cpp
target_link_libraries(use_my_sort_static_lib PRIVATE
    my_sort_static_lib
)
```
使用起来过于繁琐
因此可以修改`my_sort_static_lib`工程，使得使用静态库更加简单
## 1.`src/CMakeLists.txt`
```cpp
file(GLOB SORT_UTILS_SOURCES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cc"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cxx"
)

set(CUR_TARGET_NAME my_sort_static_lib)

add_library(${CUR_TARGET_NAME} STATIC
    ${SORT_UTILS_SOURCES}
)

#https://cmake.org/cmake/help/latest/module/GNUInstallDirs.html
include(GNUInstallDirs)
# 常见变量：
# ${CMAKE_INSTALL_BINDIR}    → bin
# ${CMAKE_INSTALL_LIBDIR}    → lib / lib64
# ${CMAKE_INSTALL_INCLUDEDIR} → include
# ${CMAKE_INSTALL_DATAROOTDIR} → share

# 构建树直接使用当前源码目录，安装包则从标准 include 目录查找头文件。
target_include_directories(${CUR_TARGET_NAME}
    PUBLIC
        "$<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}>"
        "$<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>"
)

# STATIC 目标只安装归档文件，不产生或安装本项目的运行时 DLL。
install(
    TARGETS ${CUR_TARGET_NAME}
    EXPORT ${CUR_TARGET_NAME}-targets
    ARCHIVE DESTINATION "${CMAKE_INSTALL_LIBDIR}"
    INCLUDES DESTINATION "${CMAKE_INSTALL_INCLUDEDIR}"
)

# 导出带命名空间的目标，供消费端通过 find_package() 使用。
install(
    EXPORT ${CUR_TARGET_NAME}-targets
    FILE ${CUR_TARGET_NAME}-targets.cmake
    NAMESPACE ${CUR_TARGET_NAME}::
    DESTINATION "${CMAKE_INSTALL_LIBDIR}/cmake/${CUR_TARGET_NAME}"
)

include(CMakePackageConfigHelpers)
# 生成config文件，供消费端通过 find_package()
configure_package_config_file(
    "${CMAKE_CURRENT_SOURCE_DIR}/${CUR_TARGET_NAME}-config.cmake.in"
    "${CMAKE_CURRENT_BINARY_DIR}/${CUR_TARGET_NAME}-config.cmake"
    INSTALL_DESTINATION "${CMAKE_INSTALL_LIBDIR}/cmake/${CUR_TARGET_NAME}"
)
# 安装config文件
install(
    FILES
        "${CMAKE_CURRENT_BINARY_DIR}/${CUR_TARGET_NAME}-config.cmake"
    DESTINATION "${CMAKE_INSTALL_LIBDIR}/cmake/${CUR_TARGET_NAME}"
)

# 公开头文件安装到独立目录，避免与动态库示例的头文件发生冲突。
install(
    FILES
        sort_algorithms.h
    DESTINATION "${CMAKE_INSTALL_INCLUDEDIR}/${CUR_TARGET_NAME}"
)
```

## 2.新增`src\my_sort_static_lib-config.cmake.in`
```cpp
@PACKAGE_INIT@

include("${CMAKE_CURRENT_LIST_DIR}/my_sort_static_lib-targets.cmake")

check_required_components(my_sort_static_lib)

```

## 3.执行install命令
```bash
cmake -S . --preset mingw 
cmake --build --preset mingwbuild
cmake --install build/mingw
```
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/53977f8797784b5f86f39c4e02184f99.png)
执行力cmake --install之后可以看到共有四类文件被安装到了`C:/install/my_sort_static_lib`

- lib文件被安装到了`C:/install/my_sort_static_lib/lib/libmy_sort_static_lib.a`
- targets.cmake文件被安装到了`C:/install/my_sort_static_lib/lib/cmake/my_sort_static_lib/my_sort_static_lib-targets.cmake`和`C:/install/my_sort_static_lib/lib/cmake/my_sort_static_lib/my_sort_static_lib-targets-debug.cmake`
- config.cmake文本被安装到了`C:/install/my_sort_static_lib/lib/cmake/my_sort_static_lib/my_sort_static_lib-config.cmake`
- .h头文件被安装到了`C:/install/my_sort_static_lib/include/my_sort_static_lib/sort_algorithms.h`
这四类文件缺一不可
## 4.导入和使用静态库
修改`use_my_sort_static_lib`工程
1. `CMakeLists.txt`
删除原来的`target_include_directories`，`target_link_directories`，`target_link_libraries`
增加`find_package`和`target_link_libraries`
`find_package`会从`CMAKE_PREFIX_PATH`变量代表的路径中找到`my_sort_static_lib`这个库
`target_link_libraries`会链接导入该静态库，并且根据该静态库的`config.cmake`文件找到对应的targets
```cpp
cmake_minimum_required(VERSION 3.16)
project(use_my_sort_static_lib VERSION 1.0.0 LANGUAGES CXX)

# 使用固定的 C++17 标准，确保消费端与示例静态库的语言配置一致。
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(use_my_sort_static_lib src/main.cpp)

# 通过 CMAKE_PREFIX_PATH 查找已安装的库（路径在 CMakePresets.json 中配置）
find_package(my_sort_static_lib REQUIRED)

# 链接导入的静态库目标
target_link_libraries(use_my_sort_static_lib PRIVATE
    my_sort_static_lib::my_sort_static_lib
)

```
2. `CMakePresets.json`
增加`CMAKE_PREFIX_PATH`变量
```json
                "CMAKE_PREFIX_PATH": "C:/install/my_sort_static_lib"
```
3. `main.cpp`
修改导入头文件的方式为
```cpp
#include <my_sort_static_lib/sort_algorithms.h>
```
然后在config和build
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/71d56d90f5e748e0ad27f5e0c3420ffc.png)
