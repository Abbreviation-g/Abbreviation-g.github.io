# cpp20_jthread

> C++ 标准目录：CPP20；CMake executable target：`cpp20_jthread`；源文件：`cpp20_jthread/main.cpp`。

## `cpp20_jthread`

**特性解析：** 使用 `std::jthread` 自动管理线程汇合，并演示协作式停止请求。

**关键代码（cpp20_jthread/main.cpp）：**

```cpp
std::jthread jth1(func1, 5);
    std::jthread jth2{};
    std::cout << std::format("jth1 joinable: {}; jth2 joinable: {}", jth1.joinable(), jth2.joinable()) << std::endl;
    std::cout << "jth1 id: " << jth1.get_id() << "; jth2  id: " << jth2.get_id() << std::endl;
```

**源码定位：** [cpp20_jthread/main.cpp 第 55 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_jthread/main.cpp#L55)。

---

**博客仓库 Markdown：** [查看 cpp20_jthread.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_jthread.md)。
