# cpp17_any

> C++ 标准目录：CPP17；CMake executable target：`cpp17_any`；源文件：`cpp17_any/main.cpp`。

## `cpp17_any`

**特性解析：** 用 `std::any` 存放任意可拷贝类型，并在读取时检查实际类型。

**关键代码（cpp17_any/main.cpp）：**

```cpp
// 2. 直接存储各种类型
        std::any a2 = 11;
        std::any a3 = 2.22;
        std::any a4 = std::string("xxx");
        std::any a5 = "c-string"; // const char*
```

**源码定位：** [cpp17_any/main.cpp 第 20 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_any/main.cpp#L20)。

---

**博客仓库 Markdown：** [查看 cpp17_any.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_any.md)。
