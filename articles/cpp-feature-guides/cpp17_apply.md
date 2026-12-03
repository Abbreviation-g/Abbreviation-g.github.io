# cpp17_apply

> C++ 标准目录：CPP17；CMake executable target：`cpp17_apply`；源文件：`cpp17_apply/main.cpp`。

## `cpp17_apply`

**特性解析：** 用 `std::apply` 将 tuple 元素展开为函数参数，并演示 tuple 构造辅助函数。

**关键代码（cpp17_apply/main.cpp）：**

```cpp
std::tuple<int, int> t1{ 10, 20 };
        std::apply(add, t1);

        std::tuple<int, std::string, double> t2{ 101, "allice", 99.9 };
        std::apply(print_info, t2);
    }
```

**源码定位：** [cpp17_apply/main.cpp 第 43 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_apply/main.cpp#L43)。

---

**博客仓库 Markdown：** [查看 cpp17_apply.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_apply.md)。
