# cpp20_compare

> C++ 标准目录：CPP20；CMake executable target：`cpp20_compare`；源文件：`cpp20_compare/main.cpp`。

## `cpp20_compare`

**特性解析：** 使用 `<compare>` 中的比较支持设施和 strong/weak/partial ordering 分类。

**关键代码（cpp20_compare/main.cpp）：**

```cpp
int x, y;
        auto operator<=>(const Point&) const = default;
    };
    constexpr std::string str1{ "abc" }, str2{ "Abc" }, str3{ "abc" };
    template <class Ord>
    void print_cmp_type() {
```

**源码定位：** [cpp20_compare/main.cpp 第 19 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_compare/main.cpp#L19)。

---

**博客仓库 Markdown：** [查看 cpp20_compare.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_compare.md)。
