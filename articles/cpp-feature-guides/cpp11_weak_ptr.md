# cpp11_weak_ptr

> C++ 标准目录：CPP11；CMake executable target：`cpp11_weak_ptr`；源文件：`cpp11_weak_ptr/main.cpp`。

## `cpp11_weak_ptr`

**特性解析：** 用 `std::weak_ptr` 观察共享对象而不延长其生命周期，避免循环引用。

**关键代码（cpp11_weak_ptr/main.cpp）：**

```cpp
std::weak_ptr<int> wp2{ wp1 };
        std::weak_ptr<int> wp3{ sp };
        std::weak_ptr<int> wp4;
        wp4 = sp;
        std::weak_ptr<int> wp5;
        wp5 = wp3;
```

**源码定位：** [cpp11_weak_ptr/main.cpp 第 43 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_weak_ptr/main.cpp#L43)。

---

**博客仓库 Markdown：** [查看 cpp11_weak_ptr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_weak_ptr.md)。
