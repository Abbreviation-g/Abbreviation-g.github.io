# cpp11_union

> C++ 标准目录：CPP11；CMake executable target：`cpp11_union`；源文件：`cpp11_union/main.cpp`。

## `cpp11_union`

**特性解析：** 演示放宽后的联合体成员规则，以及含非平凡成员时的生命周期管理。

**关键代码（cpp11_union/main.cpp）：**

```cpp
namespace union_ns2 {
    union Test {
        int age;
        long id;
        // int& tmp = age; // error非受限联合体中不允许出现引用类型
        static char c;
```

**源码定位：** [cpp11_union/main.cpp 第 35 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_union/main.cpp#L35)。

---

**博客仓库 Markdown：** [查看 cpp11_union.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_union.md)。
