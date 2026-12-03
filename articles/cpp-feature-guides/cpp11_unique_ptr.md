# cpp11_unique_ptr

> C++ 标准目录：CPP11；CMake executable target：`cpp11_unique_ptr`；源文件：`cpp11_unique_ptr/main.cpp`。

## `cpp11_unique_ptr`

**特性解析：** 用 `std::unique_ptr` 表达独占所有权，并通过移动转移资源。

**关键代码（cpp11_unique_ptr/main.cpp）：**

```cpp
// 通过构造函数初始化
        unique_ptr<int> ptr1{ new int{ 11 } };
        // 通过移动构造初始化
        unique_ptr<int> ptr2 = std::move(ptr1);
        // 通过reset初始化
        ptr2.reset(new int{ 12 });
```

**源码定位：** [cpp11_unique_ptr/main.cpp 第 42 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_unique_ptr/main.cpp#L42)。

---

**博客仓库 Markdown：** [查看 cpp11_unique_ptr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_unique_ptr.md)。
