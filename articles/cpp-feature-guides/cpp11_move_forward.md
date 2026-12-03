# cpp11_move_forward

> C++ 标准目录：CPP11；CMake executable target：`cpp11_move_forward`；源文件：`cpp11_move_forward/main.cpp`。

## `cpp11_move_forward`

**特性解析：** 用 `std::move` 转换为右值引用、用 `std::forward` 保留转发引用的值类别。

**关键代码（cpp11_move_forward/main.cpp）：**

```cpp
printValue(std::move(v));
        printValue(std::forward<T>(v));
        cout << "\n";
    }
    void test() {
        testForward(520);
```

**源码定位：** [cpp11_move_forward/main.cpp 第 115 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_move_forward/main.cpp#L115)。

---

**博客仓库 Markdown：** [查看 cpp11_move_forward.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_move_forward.md)。
