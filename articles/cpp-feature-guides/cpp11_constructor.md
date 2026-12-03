# cpp11_constructor

> C++ 标准目录：CPP11；CMake executable target：`cpp11_constructor`；源文件：`cpp11_constructor/main.cpp`。

## `cpp11_constructor`

**特性解析：** 用委托构造函数复用初始化逻辑，并继承基类构造函数。

**关键代码（cpp11_constructor/main.cpp）：**

```cpp
}
        Test(int max, int min) : Test(max) {
            this->m_min = (min > 0 && min < max) ? min : 1;
        }
        Test(int max, int min, int middle) : Test(max, min) {
            this->m_middle = (middle < max && middle > min) ? middle : 50;
```

**源码定位：** [cpp11_constructor/main.cpp 第 59 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_constructor/main.cpp#L59)。

---

**博客仓库 Markdown：** [查看 cpp11_constructor.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_constructor.md)。
