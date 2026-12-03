# cpp17_constexpr_if

> C++ 标准目录：CPP17；CMake executable target：`cpp17_constexpr_if`；源文件：`cpp17_constexpr_if/main.cpp`。

## `cpp17_constexpr_if`

**特性解析：** 用 `if constexpr` 在编译期选择分支，并丢弃不适用于当前类型的代码。

**关键代码（cpp17_constexpr_if/main.cpp）：**

```cpp
void processValue(const T &value) {
        if constexpr (std::is_integral_v<T>) {
            // 如果 T 是 int, long 等，这段代码保留
            std::cout << "这是整数: " << value << "*2=" << value * 2 << "\n";
        } else if constexpr (std::disjunction_v<std::is_same<T, std::string>,
                                 std::is_same<T, const std::string>>) {
```

**源码定位：** [cpp17_constexpr_if/main.cpp 第 42 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_constexpr_if/main.cpp#L42)。

---

**博客仓库 Markdown：** [查看 cpp17_constexpr_if.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_constexpr_if.md)。
