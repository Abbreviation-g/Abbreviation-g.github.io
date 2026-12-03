# cpp17_aggregate

> C++ 标准目录：CPP17；CMake executable target：`cpp17_aggregate`；源文件：`cpp17_aggregate/main.cpp`。

## `cpp17_aggregate`

**特性解析：** 展示含基类的聚合类型如何进行聚合初始化。

**关键代码（cpp17_aggregate/main.cpp）：**

```cpp
std::cout << "Derived is aggregate: "
                  << std::is_aggregate_v<Derived> << std::endl; // true (C++17)
        std::cout << "NonDerived is aggregate: "
                  << std::is_aggregate_v<NonDerived> << std::endl; // false
        std::cout << "NonDerived1 is aggregate: "
                  << std::is_aggregate_v<NonDerived1> << std::endl; // false
```

**源码定位：** [cpp17_aggregate/main.cpp 第 30 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_aggregate/main.cpp#L30)。

---

**博客仓库 Markdown：** [查看 cpp17_aggregate.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_aggregate.md)。
