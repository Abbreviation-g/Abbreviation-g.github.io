# cpp17_invoke

> C++ 标准目录：CPP17；CMake executable target：`cpp17_invoke`；源文件：`cpp17_invoke/main.cpp`。

## `cpp17_invoke`

**特性解析：** 用统一的 `std::invoke` 调用函数、函数对象、成员函数或成员指针。

**关键代码（cpp17_invoke/main.cpp）：**

```cpp
// --- 调用普通函数 ---
        std::invoke(print_hello, "allice");
        // --- 调用 Lambda 表达式 ---
        auto lambda = [](double d) {
            std::cout << "Pi = " << d << std::endl;
        };
```

**源码定位：** [cpp17_invoke/main.cpp 第 27 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_invoke/main.cpp#L27)。

---

**博客仓库 Markdown：** [查看 cpp17_invoke.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_invoke.md)。
