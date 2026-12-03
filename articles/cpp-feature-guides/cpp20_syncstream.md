# cpp20_syncstream

> C++ 标准目录：CPP20；CMake executable target：`cpp20_syncstream`；源文件：`cpp20_syncstream/main.cpp`。

## `cpp20_syncstream`

**特性解析：** 用 `std::osyncstream` 缓冲并同步多线程输出，减少交错文本。

**关键代码（cpp20_syncstream/main.cpp）：**

```cpp
void func1(int id, std::ostream &sync_out) {
        std::osyncstream sync_stream(sync_out);
        sync_stream << "thread " << id << " is running" << std::endl;
    }

    void func2(int id, std::ostream &out) {
```

**源码定位：** [cpp20_syncstream/main.cpp 第 18 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_syncstream/main.cpp#L18)。

---

**博客仓库 Markdown：** [查看 cpp20_syncstream.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_syncstream.md)。
