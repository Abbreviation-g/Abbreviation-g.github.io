# cpp20_source_location

> C++ 标准目录：CPP20；CMake executable target：`cpp20_source_location`；源文件：`cpp20_source_location/main.cpp`。

## `cpp20_source_location`

**特性解析：** 通过 `std::source_location` 获取调用点的文件名、行号和函数信息。

**关键代码（cpp20_source_location/main.cpp）：**

```cpp
void log(const std::source_location location = std::source_location::current()) {
        std::clog << "file: " << location.file_name() << "(" << location.line() << ":" << location.column() << "); function name: " << location.function_name()
                  << std::endl;
    }
```

**源码定位：** [cpp20_source_location/main.cpp 第 13 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_source_location/main.cpp#L13)。

---

**博客仓库 Markdown：** [查看 cpp20_source_location.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_source_location.md)。
