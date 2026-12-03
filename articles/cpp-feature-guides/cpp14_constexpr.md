# cpp14_constexpr

> C++ 标准目录：CPP14；CMake executable target：`cpp14_constexpr`；源文件：`cpp14_constexpr/main.cpp`。

## `cpp14_constexpr`

**特性解析：** 展示 C++14 放宽后的 `constexpr` 函数，例如允许局部变量、循环和分支。

**关键代码（cpp14_constexpr/main.cpp）：**

```cpp
//  c++14
    constexpr int factorial_14(int n) {
        int result = 1;
        for (int i = 1; i <= n; i++) {
            result *= i;
        }
```

**源码定位：** [cpp14_constexpr/main.cpp 第 169 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_constexpr/main.cpp#L169)。

---

**博客仓库 Markdown：** [查看 cpp14_constexpr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_constexpr.md)。
