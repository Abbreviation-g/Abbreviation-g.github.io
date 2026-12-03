# cpp11_this_thread

> C++ 标准目录：CPP11；CMake executable target：`cpp11_this_thread`；源文件：`cpp11_this_thread/main.cpp`。

## `cpp11_this_thread`

**特性解析：** 使用 `std::this_thread` 获取当前线程信息、休眠或让出执行权。

**关键代码（cpp11_this_thread/main.cpp）：**

```cpp
for (int i = 0; i < 10; ++i) {
            this_thread::sleep_for(chrono::seconds(1));
            cout << "子线程: " << this_thread::get_id() << ", i = " << i << endl;
        }
    }
```

**源码定位：** [cpp11_this_thread/main.cpp 第 24 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_this_thread/main.cpp#L24)。

---

**博客仓库 Markdown：** [查看 cpp11_this_thread.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_this_thread.md)。
