# cpp20_range_based_for_loop

> C++ 标准目录：CPP20；CMake executable target：`cpp20_range_based_for_loop`；源文件：`cpp20_range_based_for_loop/main.cpp`。

## `cpp20_range_based_for_loop`

**特性解析：** 在范围 `for` 循环的初始化语句中声明临时变量，限制其作用域。

**关键代码（cpp20_range_based_for_loop/main.cpp）：**

```cpp
std::array<int,5> vec{ 1, 2, 3, 4, 5 };
    for (auto n = vec.size(), m = static_cast<size_t>(0); const auto& i : vec) {
        std::cout << --n + i << "," << ++m << "; ";
    }
    std::cout << std::endl;
    for (const auto vec = std::vector{ -1, -2, -3, -4, -5 }; const auto& i : vec) {
```

**源码定位：** [cpp20_range_based_for_loop/main.cpp 第 26 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_range_based_for_loop/main.cpp#L26)。

---

**博客仓库 Markdown：** [查看 cpp20_range_based_for_loop.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_range_based_for_loop.md)。
