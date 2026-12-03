# cpp11_nullptr

> C++ 标准目录：CPP11；CMake executable target：`cpp11_nullptr`；源文件：`cpp11_nullptr/main.cpp`。

## `cpp11_nullptr`

**特性解析：** 使用 `nullptr` 表示空指针，避免整数 `0` 在重载解析中的歧义。

**关键代码（cpp11_nullptr/main.cpp）：**

```cpp
// func(NULL); // error: call of overloaded 'func(NULL)' is ambiguous
        func(nullptr); // func(const char *p)

        // 调用 func(const char *&p): 非 const 左值引用只能绑定到可修改的左值,
        // 因此需要一个具名的 const char * 变量(不能是字符串字面量或临时对象)。
        const char *ptr5 = "yyy";
```

**源码定位：** [cpp11_nullptr/main.cpp 第 41 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_nullptr/main.cpp#L41)。

---

**博客仓库 Markdown：** [查看 cpp11_nullptr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_nullptr.md)。
