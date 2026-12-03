# cpp11_constexpr

> C++ 标准目录：CPP11；CMake executable target：`cpp11_constexpr`；源文件：`cpp11_constexpr/main.cpp`。

## `cpp11_constexpr`

**特性解析：** 用 `constexpr` 将满足条件的表达式或函数调用放到编译期求值。

**关键代码（cpp11_constexpr/main.cpp）：**

```cpp
constexpr int i2 = 520; // 是一个常量表达式
        constexpr int j2 = i2 + 1; // 是一个常量表达式
    }

    struct TS {
        int a;
```

**源码定位：** [cpp11_constexpr/main.cpp 第 30 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_constexpr/main.cpp#L30)。

---

**博客仓库 Markdown：** [查看 cpp11_constexpr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_constexpr.md)。
