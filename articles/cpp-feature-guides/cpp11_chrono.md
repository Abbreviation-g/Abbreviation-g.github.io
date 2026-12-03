# cpp11_chrono

> C++ 标准目录：CPP11；CMake executable target：`cpp11_chrono`；源文件：`cpp11_chrono/main.cpp`。

## `cpp11_chrono`

**特性解析：** 使用 `std::chrono` 表示时钟、时间点和时间间隔。

**关键代码（cpp11_chrono/main.cpp）：**

```cpp
chrono::milliseconds ms{ 3 }; // 3ms
        chrono::duration<int, ratio<1000, 1>> ks{ 3 }; // 3000s
        // chrono::duration<int, ratio<1000,1>> d3{3.3}; // error
        chrono::duration<double> dd{ 6.6 }; // 6.6s
        // 使用小数表示时钟周期次数
        chrono::duration<double, std::ratio<1, 60>> hz{ 6.5 }; // 1/60*6.5 秒
```

**源码定位：** [cpp11_chrono/main.cpp 第 81 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_chrono/main.cpp#L81)。

---

**博客仓库 Markdown：** [查看 cpp11_chrono.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_chrono.md)。
