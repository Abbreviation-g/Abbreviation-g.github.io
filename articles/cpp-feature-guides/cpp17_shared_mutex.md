# cpp17_shared_mutex

> C++ 标准目录：CPP17；CMake executable target：`cpp17_shared_mutex`；源文件：`cpp17_shared_mutex/main.cpp`。

## `cpp17_shared_mutex`

**特性解析：** 使用 `std::shared_mutex` 支持多读者共享锁和写者独占锁。

**关键代码（cpp17_shared_mutex/main.cpp）：**

```cpp
// std::shared_lock 在构造时自动调用 lock_shared()
            std::shared_lock<std::shared_mutex> lock{ rw_mutex };
            auto it = data.find(key);
            if (it != data.end()) {
                value = it->second;
                return true;
```

**源码定位：** [cpp17_shared_mutex/main.cpp 第 59 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_shared_mutex/main.cpp#L59)。

---

**博客仓库 Markdown：** [查看 cpp17_shared_mutex.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_shared_mutex.md)。
