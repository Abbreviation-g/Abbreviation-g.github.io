# cpp17_if_switch

> C++ 标准目录：CPP17；CMake executable target：`cpp17_if_switch`；源文件：`cpp17_if_switch/main.cpp`。

## `cpp17_if_switch`

**特性解析：** 在 `if` 和 `switch` 条件前声明初始化变量，缩小变量作用域。

**关键代码（cpp17_if_switch/main.cpp）：**

```cpp
// C++17: if (init; condition)
    if (auto it = addrs.find("github"); it != addrs.end())
        std::cout << "github: " << it->second << "\n";

    // else 分支中也能使用 init 中声明的变量
    if (auto it = addrs.find("csdn"); it == addrs.end())
```

**源码定位：** [cpp17_if_switch/main.cpp 第 31 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_if_switch/main.cpp#L31)。

---

**博客仓库 Markdown：** [查看 cpp17_if_switch.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_if_switch.md)。
