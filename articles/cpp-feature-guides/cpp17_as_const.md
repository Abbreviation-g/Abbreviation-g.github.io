# cpp17_as_const

> C++ 标准目录：CPP17；CMake executable target：`cpp17_as_const`；源文件：`cpp17_as_const/main.cpp`。

## `cpp17_as_const`

**特性解析：** 用 `std::as_const` 将左值转换为 const 引用，便于选择只读重载。

**关键代码（cpp17_as_const/main.cpp）：**

```cpp
T &get_value(size_t index) {
            return const_cast<T &>(std::as_const(*this).get_value(index));
        }

    private:
        std::vector<T> data{ 10, 20, 30 };
```

**源码定位：** [cpp17_as_const/main.cpp 第 59 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_as_const/main.cpp#L59)。

---

**博客仓库 Markdown：** [查看 cpp17_as_const.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_as_const.md)。
