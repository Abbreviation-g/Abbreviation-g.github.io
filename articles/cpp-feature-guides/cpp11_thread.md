# cpp11_thread

> C++ 标准目录：CPP11；CMake executable target：`cpp11_thread`；源文件：`cpp11_thread/main.cpp`。

## `cpp11_thread`

**特性解析：** 创建和管理 `std::thread`，并演示线程启动与汇合。

**关键代码（cpp11_thread/main.cpp）：**

```cpp
auto f1 = std::bind(func, std::placeholders::_1, std::placeholders::_2);
        thread t1(f1, 10086, "cmcc");
        auto f2 = std::bind(func1);
        thread t2(f2);

        t1.join();
```

**源码定位：** [cpp11_thread/main.cpp 第 23 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_thread/main.cpp#L23)。

---

**博客仓库 Markdown：** [查看 cpp11_thread.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_thread.md)。
