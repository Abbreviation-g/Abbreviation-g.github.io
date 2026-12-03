# cpp11_lambda

> C++ 标准目录：CPP11；CMake executable target：`cpp11_lambda`；源文件：`cpp11_lambda/main.cpp`。

## `cpp11_lambda`

**特性解析：** 用 lambda 表达式就地定义可捕获局部变量的匿名可调用对象。

**关键代码（cpp11_lambda/main.cpp）：**

```cpp
};
            auto x3 = [&] {
                return m_number + x + y;
            };
            auto x4 = [this] {
                return m_number;
```

**源码定位：** [cpp11_lambda/main.cpp 第 47 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_lambda/main.cpp#L47)。

---

**博客仓库 Markdown：** [查看 cpp11_lambda.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_lambda.md)。
