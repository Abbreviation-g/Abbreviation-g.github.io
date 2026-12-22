---
id: "csdn-162734954"
title: "cmake项目使用递归CmakeLists.txt的方式添加源文件"
date: "2026-07-09"
createdAt: "2026-07-09"
category: "c++"
tags: ["c++","算法","开发语言"]
excerpt: "一般情况下要添加多个源文件用于编译，需要手动添加，例如每次添加源文件都得修改根目录的CMakeLists.txt，这样很麻烦且不利于多人协作，为了解决这个问题可以在每一个源文件目录下添加一个CMakeLists.txt文件来解决。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162734954"
---

# cmake项目使用递归CmakeLists.txt的方式添加源文件
一般情况下要添加多个源文件用于编译，需要手动添加，例如

```cpp
add_executable(${PROJECT_NAME}
    src/main.cpp
    src/utils/message/message.cpp
    src/utils/sort/sort_algorithms.cpp
)
```

每次添加源文件都得修改根目录的CMakeLists.txt，这样很麻烦且不利于多人协作，为了解决这个问题可以在每一个源文件目录下添加一个CMakeLists.txt文件来解决

## 1.先准备好源文件

### 1.src/main.cpp

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

#include "utils/message/message.h"
#include "utils/sort/sort_algorithms.h"

static void test_message() {
    std::string message = build_message();
    std::cout << message << std::endl;
}

// 统一打印整型数组，供排序和链表测试复用。
static void print_values(const std::vector<int>& values)
{
    std::cout << "[";
    for (std::size_t i = 0; i < values.size(); ++i) {
        if (i > 0) {
            std::cout << ", ";
        }
        std::cout << values[i];
    }
    std::cout << "]";
}
// 执行一个排序函数，并用 std::is_sorted 判断排序结果是否正确。
static void run_sort_test(const std::string& name, std::vector<int> (*sort_func)(std::vector<int>), const std::vector<int>& input)
{
    const std::vector<int> result = sort_func(input);
    std::cout << name << ": ";
    print_values(result);
    std::cout << (std::is_sorted(result.begin(), result.end()) ? " PASS" : " FAIL") << std::endl;
}

static void test_sort() {
        // 所有排序算法使用同一份输入，便于对比输出结果。
    const std::vector<int> values = {9, 4, 6, 2, 8, 1, 5, 3, 7, 0};

    run_sort_test("bubble_sort", sort_algorithms::bubble_sort, values);
    run_sort_test("selection_sort", sort_algorithms::selection_sort, values);
    run_sort_test("insertion_sort", sort_algorithms::insertion_sort, values);
    run_sort_test("merge_sort", sort_algorithms::merge_sort, values);
    run_sort_test("quick_sort", sort_algorithms::quick_sort, values);
}

int main() {
    std::cout << "Hello, World!" << std::endl;

    test_message();
    test_sort();

    return 0;
}
```

### 2.src/utils/sort_algorithms.h

```json
#ifndef SORT_ALGORITHMS_H
#define SORT_ALGORITHMS_H

#include <vector>

namespace sort_algorithms {

// 冒泡排序：重复交换相邻逆序元素，返回排序后的副本。
std::vector<int> bubble_sort(std::vector<int> values);

// 选择排序：每轮选择未排序区间的最小值，返回排序后的副本。
std::vector<int> selection_sort(std::vector<int> values);

// 插入排序：把当前元素插入到前方已排序区间，返回排序后的副本。
std::vector<int> insertion_sort(std::vector<int> values);

// 归并排序：递归拆分并合并有序区间，返回排序后的副本。
std::vector<int> merge_sort(std::vector<int> values);

// 快速排序：基于枢轴分区后递归排序，返回排序后的副本。
std::vector<int> quick_sort(std::vector<int> values);

} // namespace sort_algorithms

#endif
```

### 3.src/utils/sort_algorithms.cpp

```cpp
#include "sort_algorithms.h"

#include <algorithm>
#include <cstddef>

namespace sort_algorithms {
namespace {

// 对 [left, right) 区间做归并排序，buffer 用作合并时的临时空间。
void merge_sort_range(std::vector<int>& values, std::vector<int>& buffer, std::size_t left, std::size_t right)
{
    if (right - left <= 1) {
        return;
    }

    const std::size_t mid = left + (right - left) / 2;
    merge_sort_range(values, buffer, left, mid);
    merge_sort_range(values, buffer, mid, right);

    // 两个子区间都已经有序，把较小元素依次写入 buffer。
    std::size_t i = left;
    std::size_t j = mid;
    std::size_t k = left;

    while (i < mid && j < right) {
        buffer[k++] = values[i] <= values[j] ? values[i++] : values[j++];
    }
    while (i < mid) {
        buffer[k++] = values[i++];
    }
    while (j < right) {
        buffer[k++] = values[j++];
    }

    // 把合并后的有序结果复制回原数组对应区间。
    for (std::size_t index = left; index < right; ++index) {
        values[index] = buffer[index];
    }
}

// 对闭区间 [left, right] 做快速排序分区和递归处理。
void quick_sort_range(std::vector<int>& values, int left, int right)
{
    if (left >= right) {
        return;
    }

    const int pivot = values[left + (right - left) / 2];
    int i = left;
    int j = right;

    // 从两端向中间扫描，把小于 pivot 的元素放左侧，大于 pivot 的元素放右侧。
    while (i <= j) {
        while (values[i] < pivot) {
            ++i;
        }
        while (values[j] > pivot) {
            --j;
        }
        if (i <= j) {
            std::swap(values[i], values[j]);
            ++i;
            --j;
        }
    }

    if (left < j) {
        quick_sort_range(values, left, j);
    }
    if (i < right) {
        quick_sort_range(values, i, right);
    }
}

} // namespace

std::vector<int> bubble_sort(std::vector<int> values)
{
    for (std::size_t end = values.size(); end > 1; --end) {
        bool swapped = false;

        // 每轮把当前未排序区间的最大值“冒泡”到末尾。
        for (std::size_t i = 1; i < end; ++i) {
            if (values[i - 1] > values[i]) {
                std::swap(values[i - 1], values[i]);
                swapped = true;
            }
        }

        // 如果本轮没有交换，说明数组已经有序，可以提前结束。
        if (!swapped) {
            break;
        }
    }
    return values;
}

std::vector<int> selection_sort(std::vector<int> values)
{
    for (std::size_t i = 0; i < values.size(); ++i) {
        std::size_t min_index = i;

        // 在未排序区间中寻找最小值的位置。
        for (std::size_t j = i + 1; j < values.size(); ++j) {
            if (values[j] < values[min_index]) {
                min_index = j;
            }
        }
        std::swap(values[i], values[min_index]);
    }
    return values;
}

std::vector<int> insertion_sort(std::vector<int> values)
{
    for (std::size_t i = 1; i < values.size(); ++i) {
        const int current = values[i];
        std::size_t j = i;

        // 将比 current 大的元素右移，给 current 腾出插入位置。
        while (j > 0 && values[j - 1] > current) {
            values[j] = values[j - 1];
            --j;
        }
        values[j] = current;
    }
    return values;
}

std::vector<int> merge_sort(std::vector<int> values)
{
    // buffer 只分配一次，递归过程中复用，避免每层递归重复分配。
    std::vector<int> buffer(values.size());
    merge_sort_range(values, buffer, 0, values.size());
    return values;
}

std::vector<int> quick_sort(std::vector<int> values)
{
    // 空数组不进入递归，避免 size_t 到 int 转换时出现下溢。
    if (!values.empty()) {
        quick_sort_range(values, 0, static_cast<int>(values.size() - 1));
    }
    return values;
}

} // namespace sort_algorithms
```

### 4.src\utils\message\message.h

```cpp
#ifndef MESSAGE_H
#define MESSAGE_H

#include <string>

// 构建示例程序启动时显示的提示信息。
std::string build_message();

#endif
```

### 5.src\utils\message\message.cpp

```cpp
#include "message.h"

std::string build_message()
{
    // 保持消息独立成函数，方便演示静态库被主程序链接和调用。
    return "Hello from a CMake subdirectory project built with MinGW.";
}
```

## 2.修改CMakeLists.txt

### 1.根目录的CMakeLists.txt

```cpp
cmake_minimum_required(VERSION 3.16)
project(cmake-demo VERSION 1.0.0 LANGUAGES CXX)

# C++ 标准设置
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# 可执行文件
add_executable(${PROJECT_NAME})
add_subdirectory(src)
```

### 2.src/CMakeLists.txt

```cpp
file(GLOB CURRENT_SOURCES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cc"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cxx"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.hpp"
)

target_sources(${PROJECT_NAME} PRIVATE ${CURRENT_SOURCES})
target_include_directories(${PROJECT_NAME} PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}")

add_subdirectory(utils)
```

### 3.src\utils\CMakeLists.txt

```cpp
file(GLOB CURRENT_SOURCES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cc"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cxx"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.hpp"
)

target_sources(${PROJECT_NAME} PRIVATE ${CURRENT_SOURCES})
target_include_directories(${PROJECT_NAME} PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}")

add_subdirectory(sort)
add_subdirectory(message)
```

### 4.src\utils\message\CMakeLists.txt

```cpp
file(GLOB CURRENT_SOURCES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cc"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cxx"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.hpp"
)

target_sources(${PROJECT_NAME} PRIVATE ${CURRENT_SOURCES})
target_include_directories(${PROJECT_NAME} PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}")
```

### 5.src\utils\sort\CMakeLists.txt

```cpp
file(GLOB CURRENT_SOURCES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cc"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cxx"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.hpp"
)

target_sources(${PROJECT_NAME} PRIVATE ${CURRENT_SOURCES})
target_include_directories(${PROJECT_NAME} PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}")
```

## 3.CMakeLists.txt逐行解释

### 1.

file(GLOB ...)

 — 收集文件列表

```cmake
file(GLOB CURRENT_SOURCES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cc"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cxx"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.hpp"
)
```

- file(GLOB ...) ：用 通配符 匹配当前目录下所有指定后缀的文件
- CURRENT_SOURCES ：将匹配到的文件列表存入这个变量
- CONFIGURE_DEPENDS ：告诉 CMake 当添加/删除文件时自动重新扫描（不写的话，新增文件后需要手动重新运行 cmake 才会生效）
- 匹配的扩展名： .cpp 、 .cc 、 .cxx 、 .h 、 .hpp

### 2.

target_sources(...)

 — 把文件添加到目标

```cmake
target_sources(${PROJECT_NAME} PRIVATE ${CURRENT_SOURCES})
```

- 把上面收集到的所有源文件，添加到名为 ${PROJECT_NAME}  的目标（可执行文件或库）
- PRIVATE ：表示这些源文件只属于这个目标自身，不会透传给依赖它的其他目标

### 3.

target_include_directories(...)

 — 添加头文件搜索路径

```cmake
target_include_directories(${PROJECT_NAME} PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}")
```

- 把当前目录（ CMAKE_CURRENT_SOURCE_DIR ）添加为头文件搜索路径
- 这样在 #include "message.h"  时，编译器能在这个子目录里找到头文件

### 整体作用

这种模式的目的是**让 CMake 自动发现子目录下的源文件**，不需要每次新增文件都手动修改 CMakeLists.txt。

例如在 utils 目录下，它会自动匹配：

- src/utils/sort_algorithms.cpp
- src/utils/sort_algorithms.h
- 以及 sort/  和 message/  子目录中通过 add_subdirectory  添加的文件

> ⚠️ **注意**：虽然 `GLOB` 很方便，但 CMake 官方[更推荐](https://cmake.org/cmake/help/latest/command/file.html#glob)显式列出源文件（使用 `set()` 或手动列出），因为 `GLOB` 在文件变更时可能不会自动触发重新配置（除非加了 `CONFIGURE_DEPENDS`）。不过对于学习项目这样做问题不大。

## 4.优化源文件夹的CMakeLists.txt

观察到`src/CMakeLists.txt`,`src\utils\CMakeLists.txt`, `src\utils\message\CMakeLists.txt`, `src\utils\sort\CMakeLists.txt`，四个源文件夹下面的CMakeLists.txt非常相似，差别只在于添加子文件夹`add_subdirectory`这个操作，因为需要添加不同名字的子文件夹。
 可以将手动添加指定子文件夹的操作改为自动扫描并添加所有子文件夹

```cpp
# 自动扫描并添加所有子文件夹
file(GLOB ALL_ENTRIES CONFIGURE_DEPENDS
    "${CMAKE_CURRENT_SOURCE_DIR}/*"
)

foreach(ENTRY ${ALL_ENTRIES})
    if(IS_DIRECTORY ${ENTRY})
        get_filename_component(DIR_NAME ${ENTRY} NAME)
        add_subdirectory(${DIR_NAME})
    endif()
endforeach()
```
