# cpp17_lambda

> C++ 标准目录：CPP17；CMake executable target：`cpp17_lambda`；源文件：`cpp17_lambda/main.cpp`。

## `cpp17_lambda`

**特性解析：** 展示 C++17 lambda 的扩展用法，包括 `*this` 捕获等。

**关键代码（cpp17_lambda/main.cpp）：**

```cpp
auto l4 = [i, *this] { use(i, x); }; // C++17: 拷贝 *this, 包括 x 的副本
                i = 4;
                x = 4;
                l4(); // use(3, 2) — i 和 x 都按值拷贝
            }
```

**源码定位：** [cpp17_lambda/main.cpp 第 39 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_lambda/main.cpp#L39)。

---

**博客仓库 Markdown：** [查看 cpp17_lambda.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_lambda.md)。
