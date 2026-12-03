# cpp17_filesystem1

> C++ 标准目录：CPP17；CMake executable target：`cpp17_filesystem1`；源文件：`cpp17_filesystem1/main.cpp`。

## `cpp17_filesystem1`

**特性解析：** 使用 `std::filesystem::path` 处理路径，并查询文件状态和属性。

**关键代码（cpp17_filesystem1/main.cpp）：**

```cpp
// 自动添加分隔符
        fs::path full = base / dir / file;
        std::cout << full << std::endl; // "/user/local/data.txt"

        fs::path base1 = "/user/";
        fs::path dir1 = "/local";
```

**源码定位：** [cpp17_filesystem1/main.cpp 第 33 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_filesystem1/main.cpp#L33)。

---

**博客仓库 Markdown：** [查看 cpp17_filesystem1.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_filesystem1.md)。
