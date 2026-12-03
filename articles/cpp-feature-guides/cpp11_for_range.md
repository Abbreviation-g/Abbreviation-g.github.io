# cpp11_for_range

> C++ 标准目录：CPP11；CMake executable target：`cpp11_for_range`；源文件：`cpp11_for_range/main.cpp`。

## `cpp11_for_range`

**特性解析：** 用范围 `for` 直接遍历容器或其他可迭代对象。

**关键代码（cpp11_for_range/main.cpp）：**

```cpp
cout << "遍历修改之前的容器: ";
        for (auto &value : t) {
            cout << value++ << " ";
        }
        cout << endl << "遍历修改之后的容器: ";
```

**源码定位：** [cpp11_for_range/main.cpp 第 30 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_for_range/main.cpp#L30)。

---

**博客仓库 Markdown：** [查看 cpp11_for_range.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_for_range.md)。
