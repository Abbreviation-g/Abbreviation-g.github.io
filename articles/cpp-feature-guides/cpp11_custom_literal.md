# cpp11_custom_literal

> C++ 标准目录：CPP11；CMake executable target：`cpp11_custom_literal`；源文件：`cpp11_custom_literal/main.cpp`。

## `cpp11_custom_literal`

**特性解析：** 定义用户自定义字面量后缀，为数值或字符串字面量增加领域含义。

**关键代码（cpp11_custom_literal/main.cpp）：**

```cpp
// 1.整数参数-处理整数字面量, 千位转换为个位
    constexpr unsigned long long operator""_k(unsigned long long value) {
        return value * 1000;
    }
    // 2.浮点数参数-处理浮点数字面量， 千米转换为米
    constexpr long double operator""_km(long double value) {
```

**源码定位：** [cpp11_custom_literal/main.cpp 第 29 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_custom_literal/main.cpp#L29)。

---

**博客仓库 Markdown：** [查看 cpp11_custom_literal.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_custom_literal.md)。
