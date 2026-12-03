# cpp17_template_auto

> C++ 标准目录：CPP17；CMake executable target：`cpp17_template_auto`；源文件：`cpp17_template_auto/main.cpp`。

## `cpp17_template_auto`

**特性解析：** 在非类型模板参数中使用 `auto`，让编译器推导常量参数类型。

**关键代码（cpp17_template_auto/main.cpp）：**

```cpp
// size_t，只要它能用，编译器就会帮我们搞定。
    template <auto Value>
    class MyClass { // 类定义
    };
    // 用于函数模板
    template <auto Value>
```

**源码定位：** [cpp17_template_auto/main.cpp 第 27 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_template_auto/main.cpp#L27)。

---

**博客仓库 Markdown：** [查看 cpp17_template_auto.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_template_auto.md)。
