# cpp20_ranges

> C++ 标准目录：CPP20；CMake executable target：`cpp20_ranges`；源文件：`cpp20_ranges/main.cpp`。

## `cpp20_ranges`

**特性解析：** 结合 concepts 和 ranges，以约束、视图和管道组合范围算法。

**关键代码（cpp20_ranges/main.cpp）：**

```cpp
int test_ranges_concepts() {
    static_assert(std::ranges::range<SimpleRange>);
    static_assert(!std::ranges::range<NotRange>);
#ifdef _MSC_VER
    static_assert(std::ranges::range<SimpleRange>);
    static_assert(!std::ranges::range<NotRange>);
```

**源码定位：** [cpp20_ranges/main.cpp 第 38 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_ranges/main.cpp#L38)。

---

**博客仓库 Markdown：** [查看 cpp20_ranges.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_ranges.md)。
