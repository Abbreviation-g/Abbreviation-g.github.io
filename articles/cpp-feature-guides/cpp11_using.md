# cpp11_using

> C++ 标准目录：CPP11；CMake executable target：`cpp11_using`；源文件：`cpp11_using/main.cpp`。

## `cpp11_using`

**特性解析：** 展示类型别名、别名模板，以及用 `using` 引入基类重载。

**关键代码（cpp11_using/main.cpp）：**

```cpp
// 使用using定义别名
    using func_int_ptr2 = int *(*)(int, double);

    static int global_number = 10;
    void call_func_int_ptr(func_int_ptr fip) {
        int *ret = fip(1, 1.0);
```

**源码定位：** [cpp11_using/main.cpp 第 44 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_using/main.cpp#L44)。

---

**博客仓库 Markdown：** [查看 cpp11_using.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_using.md)。
