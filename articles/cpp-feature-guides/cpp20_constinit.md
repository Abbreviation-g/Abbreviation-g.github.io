# cpp20_constinit

> C++ 标准目录：CPP20；CMake executable target：`cpp20_constinit`；源文件：`cpp20_constinit/main.cpp`。

## `cpp20_constinit`

**特性解析：** 用 `constinit` 要求静态或线程存储期变量进行常量初始化。

**辨析：** constinit 要求静态或线程存储期对象进行常量初始化，但不会令对象本身成为 const；示例随后修改 global_counter。

**关键代码（cpp20_constinit/main.cpp）：**

```cpp
// 全局计数器，需要在程序启动前初始化为 0，但后续需要修改
    constinit int global_counter = 0;

    // constexpr 变量必须不可变
    constexpr int max_size = 100;
```

**源码定位：** [cpp20_constinit/main.cpp 第 14 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_constinit/main.cpp#L14)。

---

**博客仓库 Markdown：** [查看 cpp20_constinit.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_constinit.md)。
