# cpp14_shared_lock

> C++ 标准目录：CPP14；CMake executable target：`cpp14_shared_lock`；源文件：`cpp14_shared_lock/main.cpp`。

## `cpp14_shared_lock`

**特性解析：** 用共享/独占锁演示读写并发；target 使用 C++20 `std::format`。

**标准设置：** 该 target 在 CMake 中要求 C++20（使用 std::format）；shared_timed_mutex/shared_lock 的并发示例主题来自 C++14。

**关键代码（cpp14_shared_lock/main.cpp）：**

```cpp
std::string read() const {
            std::shared_lock<std::shared_timed_mutex> locker{ m_rw_mutex };
            std::cout << "[read: " << thread_id_str() << " 线程] 正在读数据" << std::endl;
            std::this_thread::sleep_for(std::chrono::milliseconds(500));

            return m_data;
```

**源码定位：** [cpp14_shared_lock/main.cpp 第 46 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_shared_lock/main.cpp#L46)。

---

**博客仓库 Markdown：** [查看 cpp14_shared_lock.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_shared_lock.md)。
