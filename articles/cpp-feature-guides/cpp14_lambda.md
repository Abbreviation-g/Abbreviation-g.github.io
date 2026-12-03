# cpp14_lambda

> C++ 标准目录：CPP14；CMake executable target：`cpp14_lambda`；源文件：`cpp14_lambda/main.cpp`。

## `cpp14_lambda`

**特性解析：** 使用泛型 lambda 参数和初始化捕获，编写可复用的闭包。

**关键代码（cpp14_lambda/main.cpp）：**

```cpp
auto ch = 'c';
        auto sum = [](auto x, auto y) -> decltype(x) {
            return x + y;
        };

        std::cout << "test_lambda_14: " << sum(num, ch) << std::endl;
```

**源码定位：** [cpp14_lambda/main.cpp 第 29 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_lambda/main.cpp#L29)。

---

**博客仓库 Markdown：** [查看 cpp14_lambda.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_lambda.md)。
