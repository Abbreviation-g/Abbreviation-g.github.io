# cpp17_variant

> C++ 标准目录：CPP17；CMake executable target：`cpp17_variant`；源文件：`cpp17_variant/main.cpp`。

## `cpp17_variant`

**特性解析：** 用 `std::variant` 表示一组候选类型中的一个值，并进行安全访问。

**关键代码（cpp17_variant/main.cpp）：**

```cpp
// 定义：可以是 int, double 或 string
        std::variant<int, double, std::string> v;

        // 1. 默认状态：由于 int 是第一个类型，v 初始化为 0
        std::cout << "Index: " << v.index() << ", value: " << std::get<int>(v) << "\n";
```

**源码定位：** [cpp17_variant/main.cpp 第 14 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_variant/main.cpp#L14)。

---

**博客仓库 Markdown：** [查看 cpp17_variant.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_variant.md)。
