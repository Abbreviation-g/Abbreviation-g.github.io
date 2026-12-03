# cpp11_async

> C++ 标准目录：CPP11；CMake executable target：`cpp11_async`；源文件：`cpp11_async/main.cpp`。

## `cpp11_async`

**特性解析：** 通过 `std::async` 启动异步任务，并用 `std::future` 获取结果。

**关键代码（cpp11_async/main.cpp）：**

```cpp
// 调用函数直接创建线程执行任务
        future<int> f = async(
            [](int x) {
                cout << "子线程ID: " << this_thread::get_id() << "\n";
                this_thread::sleep_for(chrono::seconds(8));
                return x += 100;
```

**源码定位：** [cpp11_async/main.cpp 第 97 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_async/main.cpp#L97)。

---

**博客仓库 Markdown：** [查看 cpp11_async.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_async.md)。
