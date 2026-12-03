# cpp14_aggregate_class

> C++ 标准目录：CPP14；CMake executable target：`cpp14_aggregate_class`；源文件：`cpp14_aggregate_class/main.cpp`。

## `cpp14_aggregate_class`

**特性解析：** 展示带有成员默认初始化的聚合类及其聚合初始化；本 target 另使用 C++20 `std::format`。

**标准设置：** 该 target 在 CMake 中要求 C++20（使用 std::format）；这里讨论的聚合类成员默认初始化规则本身是 C++14 示例主题。

**关键代码（cpp14_aggregate_class/main.cpp）：**

```cpp
struct Error3 {
        int x = 9; // c++11 不允许， c++14允许
        int y{ 9 }; // c++11 不允许， c++14允许
    };
    Error3 e3{ 11, 23 }; // c++14之后允许
```

**源码定位：** [cpp14_aggregate_class/main.cpp 第 103 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_aggregate_class/main.cpp#L103)。

---

**博客仓库 Markdown：** [查看 cpp14_aggregate_class.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_aggregate_class.md)。
