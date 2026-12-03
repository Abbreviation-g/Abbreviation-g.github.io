# cpp20_span

> C++ 标准目录：CPP20；CMake executable target：`cpp20_span`；源文件：`cpp20_span/main.cpp`。

## `cpp20_span`

**特性解析：** 用 `std::span` 将连续内存表示为非拥有视图，传递数组区间而无需复制。

**生命周期要点：** span 只保存连续区间的指针与长度，不延长底层数组或容器的生命周期。

**关键代码（cpp20_span/main.cpp）：**

```cpp
int a[]{ 8, 7, 6 };
    std::span<int> sp1(a);
    std::cout << sp1.front() << "," << sp1.back() << "," << sp1[1] << "," << *sp1.data() << std::endl; // 8,6,7,8

    auto print = [](auto sp) {
        for (auto v : sp)
```

**源码定位：** [cpp20_span/main.cpp 第 18 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_span/main.cpp#L18)。

---

**博客仓库 Markdown：** [查看 cpp20_span.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_span.md)。
