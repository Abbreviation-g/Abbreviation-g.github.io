# cpp17_filesystem

> C++ 标准目录：CPP17；CMake executable target：`cpp17_filesystem`；源文件：`cpp17_filesystem/main.cpp`。

## `cpp17_filesystem`

**特性解析：** 使用 `std::filesystem` 创建、遍历、复制、重命名或删除文件与目录。

**关键代码（cpp17_filesystem/main.cpp）：**

```cpp
fs::path p = fs::path{ "a/b/c" };
        bool created = fs::create_directories(p);
        if (created) {
            std::cout << "创建成功" << std::endl;
            bool removed = fs::remove_all(p);
            std::cout << (removed ? "删除成功" : "删除失败") << "\n";
```

**源码定位：** [cpp17_filesystem/main.cpp 第 51 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_filesystem/main.cpp#L51)。

---

**博客仓库 Markdown：** [查看 cpp17_filesystem.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_filesystem.md)。
