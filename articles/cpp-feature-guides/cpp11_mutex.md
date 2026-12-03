# cpp11_mutex

> C++ 标准目录：CPP11；CMake executable target：`cpp11_mutex`；源文件：`cpp11_mutex/main.cpp`。

## `cpp11_mutex`

**特性解析：** 用互斥锁保护共享数据，并演示锁的基本用法。

**关键代码（cpp11_mutex/main.cpp）：**

```cpp
// 使用哨兵锁管理互斥锁
        lock_guard<mutex> lock(g_num_mutex);
        ++g_num;
        cout << "id: " << id << "=>" << g_num << endl;

        this_thread::sleep_for(chrono::milliseconds(1000));
```

**源码定位：** [cpp11_mutex/main.cpp 第 40 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_mutex/main.cpp#L40)。

---

**博客仓库 Markdown：** [查看 cpp11_mutex.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_mutex.md)。
