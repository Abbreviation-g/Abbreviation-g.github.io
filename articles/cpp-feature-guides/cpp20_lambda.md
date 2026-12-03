# cpp20_lambda

> C++ 标准目录：CPP20；CMake executable target：`cpp20_lambda`；源文件：`cpp20_lambda/main.cpp`。

## `cpp20_lambda`

**特性解析：** 展示 C++20 显式捕获 this 的写法，并与按值复制当前对象的 *this 捕获比较；后者的闭包持有对象副本。

**辨析：** 显式 this 捕获是 C++20 写法；按值捕获 *this 已在 C++17 出现，示例用两种方式对照对象所有权。

**关键代码（cpp20_lambda/main.cpp）：**

```cpp
// auto change1 = [=] { // bad
            auto change1 = [=, this] { // good, this: reference
                this->x = 11;
            };
            change1();
            std::cout << "x: " << x << std::endl;
```

**源码定位：** [cpp20_lambda/main.cpp 第 13 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_lambda/main.cpp#L13)。

---

**博客仓库 Markdown：** [查看 cpp20_lambda.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_lambda.md)。
