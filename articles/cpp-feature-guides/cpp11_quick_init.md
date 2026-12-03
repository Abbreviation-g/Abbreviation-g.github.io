# cpp11_quick_init

> C++ 标准目录：CPP11；CMake executable target：`cpp11_quick_init`；源文件：`cpp11_quick_init/main.cpp`。

## `cpp11_quick_init`

**特性解析：** 在类成员声明处提供默认初始化值，减少构造函数重复赋值。

**关键代码（cpp11_quick_init/main.cpp）：**

```cpp
private:
        int a = 9;
        int b = { 5 };
        int c{ 12 };
        double array[4] = { 3.14, 3.15, 3.16, 3.17 };
        double array1[4]{ 3.14, 3.15, 3.16, 3.17 };
```

**源码定位：** [cpp11_quick_init/main.cpp 第 35 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_quick_init/main.cpp#L35)。

---

**博客仓库 Markdown：** [查看 cpp11_quick_init.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_quick_init.md)。
