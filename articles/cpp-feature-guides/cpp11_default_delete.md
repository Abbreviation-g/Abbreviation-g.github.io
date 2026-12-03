# cpp11_default_delete

> C++ 标准目录：CPP11；CMake executable target：`cpp11_default_delete`；源文件：`cpp11_default_delete/main.cpp`。

## `cpp11_default_delete`

**特性解析：** 用 `= default` 请求默认实现、用 `= delete` 明确禁用函数。

**关键代码（cpp11_default_delete/main.cpp）：**

```cpp
public:
        Base() = default;
        Base(const Base &obj) = default;
        Base(Base &&obj) = default;
        Base &operator=(const Base &obj) = default;
        Base &operator=(Base &&obj) = default;
```

**源码定位：** [cpp11_default_delete/main.cpp 第 42 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_default_delete/main.cpp#L42)。

---

**博客仓库 Markdown：** [查看 cpp11_default_delete.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_default_delete.md)。
