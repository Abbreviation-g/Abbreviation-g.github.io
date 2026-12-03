# cpp11_auto_decltype

> C++ 标准目录：CPP11；CMake executable target：`cpp11_auto_decltype`；源文件：`cpp11_auto_decltype/main.cpp`。

## `cpp11_auto_decltype`

**特性解析：** 用 `auto` 推导变量类型、用 `decltype` 查询表达式类型。

**关键代码（cpp11_auto_decltype/main.cpp）：**

```cpp
int a = 10;
        decltype(a) b = a;
        decltype(a + 3.14) c = a + 3.14;
        decltype(a + b * c) d = a + b * c;
    }
    // 2.1 推导规则
```

**源码定位：** [cpp11_auto_decltype/main.cpp 第 146 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_auto_decltype/main.cpp#L146)。

---

**博客仓库 Markdown：** [查看 cpp11_auto_decltype.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_auto_decltype.md)。
