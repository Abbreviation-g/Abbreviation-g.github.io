# cpp20_template_variable

> C++ 标准目录：CPP20；CMake executable target：`cpp20_template_variable`；源文件：`cpp20_template_variable/main.cpp`。

## `cpp20_template_variable`

**特性解析：** 演示 C++20 非类型模板参数扩展，包括浮点值和满足 structural type 规则的类类型对象。

**关键代码（cpp20_template_variable/main.cpp）：**

```cpp
};
    template <Foo f>
    void print_foo() {
        if constexpr (f.has_value) {
            std::cout << "value: " << f.value << std::endl;
        } else {
```

**源码定位：** [cpp20_template_variable/main.cpp 第 28 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_template_variable/main.cpp#L28)。

---

**博客仓库 Markdown：** [查看 cpp20_template_variable.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_template_variable.md)。
