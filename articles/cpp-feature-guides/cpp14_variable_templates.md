# cpp14_variable_templates

> C++ 标准目录：CPP14；CMake executable target：`cpp14_variable_templates`；源文件：`cpp14_variable_templates/main.cpp`。

## `cpp14_variable_templates`

**特性解析：** 用变量模板为不同类型或模板参数提供编译期常量。

**关键代码（cpp14_variable_templates/main.cpp）：**

```cpp
template <typename T>
    constexpr T pi = static_cast<T>(3.141592653589793L);
    template <typename T = double>
    constexpr T pi_2 = T(3.141592653589793L);

    // c++98/c++11模板的写法-》需要写多个特化类
```

**源码定位：** [cpp14_variable_templates/main.cpp 第 17 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_variable_templates/main.cpp#L17)。

---

**博客仓库 Markdown：** [查看 cpp14_variable_templates.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_variable_templates.md)。
