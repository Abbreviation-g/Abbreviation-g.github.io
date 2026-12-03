# cpp17_attributes

> C++ 标准目录：CPP17；CMake executable target：`cpp17_attributes`；源文件：`cpp17_attributes/main.cpp`。

## `cpp17_attributes`

**特性解析：** 使用 `[[nodiscard]]`、`[[maybe_unused]]`、`[[fallthrough]]` 等标准属性提示编译器。

**关键代码（cpp17_attributes/main.cpp）：**

```cpp
// [[nodiscard]] 告诉调用者：你必须检查返回值！
    [[nodiscard]] bool check_file_exists(const std::string &filename) {
        std::cout << "正在检查文件: " << filename << "..." << std::endl;
        // 假装做了一些检查逻辑
        return false;
    }
```

**源码定位：** [cpp17_attributes/main.cpp 第 54 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_attributes/main.cpp#L54)。

---

**博客仓库 Markdown：** [查看 cpp17_attributes.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_attributes.md)。
