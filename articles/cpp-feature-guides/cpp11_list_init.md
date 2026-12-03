# cpp11_list_init

> C++ 标准目录：CPP11；CMake executable target：`cpp11_list_init`；源文件：`cpp11_list_init/main.cpp`。

## `cpp11_list_init`

**特性解析：** 展示统一的花括号列表初始化及其对窄化转换的限制。

**关键代码（cpp11_list_init/main.cpp）：**

```cpp
Test t3 = { 520 };
        Test t4{ 520 };

        int a1 = { 1314 };
        int a2{ 1314 };
        int arr1[] = { 1, 2, 3 };
```

**源码定位：** [cpp11_list_init/main.cpp 第 39 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_list_init/main.cpp#L39)。

---

**博客仓库 Markdown：** [查看 cpp11_list_init.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_list_init.md)。
