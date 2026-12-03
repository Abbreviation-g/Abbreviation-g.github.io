# cpp14_auto_decltype

> C++ 标准目录：CPP14；CMake executable target：`cpp14_auto_decltype`；源文件：`cpp14_auto_decltype/main.cpp`。

## `cpp14_auto_decltype`

**特性解析：** 展示函数返回类型推导，以及 `decltype(auto)` 对表达式类型和值类别的保留。

**关键代码（cpp14_auto_decltype/main.cpp）：**

```cpp
template <typename T, typename U>
    decltype(auto) func6(const T &t, const U &u) {
        return u + t;
    }
    auto call_func6() {
        std::string s1 = "hello";
```

**源码定位：** [cpp14_auto_decltype/main.cpp 第 81 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_auto_decltype/main.cpp#L81)。

---

**博客仓库 Markdown：** [查看 cpp14_auto_decltype.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_auto_decltype.md)。
