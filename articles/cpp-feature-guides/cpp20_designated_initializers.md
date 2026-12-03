# cpp20_designated_initializers

> C++ 标准目录：CPP20；CMake executable target：`cpp20_designated_initializers`；源文件：`cpp20_designated_initializers/main.cpp`。

## `cpp20_designated_initializers`

**特性解析：** 按成员名称初始化聚合对象，提升含多个字段对象的初始化可读性。

**语法要点：** C++20 的成员设计器遵循聚合成员声明顺序；它不是 C 语言任意顺序的 designated initializer。

**关键代码（cpp20_designated_initializers/main.cpp）：**

```cpp
int test_designated_initializers() {
    A a{ .x = 1, .z = 2 }; // a.y initialized to 0
    std::cout << "value: " << a.x << "," << a.y << "," << a.z << std::endl;

    A b = { .y{ 1 }, .z{ 2 } }; // b.x initialized to 0
    std::cout << "value: " << b.x << "," << b.y << "," << b.z << std::endl;
```

**源码定位：** [cpp20_designated_initializers/main.cpp 第 49 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_designated_initializers/main.cpp#L49)。

---

**博客仓库 Markdown：** [查看 cpp20_designated_initializers.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_designated_initializers.md)。
