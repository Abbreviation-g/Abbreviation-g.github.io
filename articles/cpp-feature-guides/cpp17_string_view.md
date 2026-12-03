# cpp17_string_view

> C++ 标准目录：CPP17；CMake executable target：`cpp17_string_view`；源文件：`cpp17_string_view/main.cpp`。

## `cpp17_string_view`

**特性解析：** 使用不拥有字符内存的 `std::string_view` 查看字符串片段。

**生命周期要点：** string_view 不拥有字符缓冲区；视图不能比它引用的 string、数组或字面量活得更久。

**关键代码（cpp17_string_view/main.cpp）：**

```cpp
const char *cstr = "hello world c str";
        std::string_view sv1{ cstr };

        // 2. 从 std::string 构造
        std::string str = "hello std:string";
        std::string_view sv2{ str };
```

**源码定位：** [cpp17_string_view/main.cpp 第 69 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_string_view/main.cpp#L69)。

---

**博客仓库 Markdown：** [查看 cpp17_string_view.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_string_view.md)。
