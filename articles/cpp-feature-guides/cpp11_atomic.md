# cpp11_atomic

> C++ 标准目录：CPP11；CMake executable target：`cpp11_atomic`；源文件：`cpp11_atomic/main.cpp`。

## `cpp11_atomic`

**特性解析：** 使用原子类型执行线程间安全的读写和原子操作。

**关键代码（cpp11_atomic/main.cpp）：**

```cpp
// std::atomic<int> m_value{0};
        std::atomic_int m_value{ 0 };
    };
    void test() {
        Counter c;
        auto increment = bind(&Counter::increment, &c);
```

**源码定位：** [cpp11_atomic/main.cpp 第 80 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_atomic/main.cpp#L80)。

---

**博客仓库 Markdown：** [查看 cpp11_atomic.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_atomic.md)。
