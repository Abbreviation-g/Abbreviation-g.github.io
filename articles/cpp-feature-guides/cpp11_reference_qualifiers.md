# cpp11_reference_qualifiers

> C++ 标准目录：CPP11；CMake executable target：`cpp11_reference_qualifiers`；源文件：`cpp11_reference_qualifiers/main.cpp`。

## `cpp11_reference_qualifiers`

**特性解析：** 使用成员函数引用限定符区分左值与右值对象调用；示例让左值返回内部引用，让临时对象返回字符串值，从而避免悬空引用。

**关键代码（cpp11_reference_qualifiers/main.cpp）：**

```cpp
// 左值调用：安全，对象存活，返回引用
            const std::string &data() const & {
                return text_;
            }
            // 右值调用：对象即将销毁，返回拷贝，避免悬空
            std::string data() && {
```

**源码定位：** [cpp11_reference_qualifiers/main.cpp 第 69 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_reference_qualifiers/main.cpp#L69)。

---

**博客仓库 Markdown：** [查看 cpp11_reference_qualifiers.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_reference_qualifiers.md)。
