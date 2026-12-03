# cpp14_custom_literal

> C++ 标准目录：CPP14；CMake executable target：`cpp14_custom_literal`；源文件：`cpp14_custom_literal/main.cpp`。

## `cpp14_custom_literal`

**特性解析：** 演示 C++14 对自定义字面量的扩展，包括更灵活的字面量运算符形式。

**关键代码（cpp14_custom_literal/main.cpp）：**

```cpp
// 原始字面量还是用来处理原始字符序列，和字符串字面量一样，只是不需要指定字符串长度。
    std::chrono::seconds operator""_s(const char *str) {
        try {
            int i = std::stoi(str);
            return std::chrono::seconds(i);
        } catch (const std::invalid_argument &e) {
```

**源码定位：** [cpp14_custom_literal/main.cpp 第 25 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_custom_literal/main.cpp#L25)。

---

**博客仓库 Markdown：** [查看 cpp14_custom_literal.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_custom_literal.md)。
