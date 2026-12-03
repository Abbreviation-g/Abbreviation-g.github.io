# cpp17_optional

> C++ 标准目录：CPP17；CMake executable target：`cpp17_optional`；源文件：`cpp17_optional/main.cpp`。

## `cpp17_optional`

**特性解析：** 用 `std::optional<T>` 表示可能存在、也可能缺失的一个值。

**关键代码（cpp17_optional/main.cpp）：**

```cpp
namespace ns1 {
    std::optional<int> get_data(bool should_return_data) {
        if (should_return_data) {
            return 10;
        } else {
            return std::nullopt;
```

**源码定位：** [cpp17_optional/main.cpp 第 30 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_optional/main.cpp#L30)。

---

**博客仓库 Markdown：** [查看 cpp17_optional.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_optional.md)。
