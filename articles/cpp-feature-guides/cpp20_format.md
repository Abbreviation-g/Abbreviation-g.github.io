# cpp20_format

> C++ 标准目录：CPP20；CMake executable target：`cpp20_format`；源文件：`cpp20_format/main.cpp`。

## `cpp20_format`

**特性解析：** 使用 `std::format` 按格式字符串生成类型安全的文本。

**关键代码（cpp20_format/main.cpp）：**

```cpp
// std::format
    auto ret = std::format("Name is {}, value is {}", name, value);
    std::cout << ret << std::endl; // Name is Tom, value is 66.6666
    ret = std::format("Name is {1}, value is {0}", value, name);
    std::cout << ret << std::endl; // Name is Tom, value is 66.6666
    ret = std::format("Name is {1:.2s}, value is {0:.2f}", value, name);
```

**源码定位：** [cpp20_format/main.cpp 第 38 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_format/main.cpp#L38)。

---

**博客仓库 Markdown：** [查看 cpp20_format.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_format.md)。
