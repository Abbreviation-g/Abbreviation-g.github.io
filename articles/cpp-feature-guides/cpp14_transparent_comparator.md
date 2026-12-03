# cpp14_transparent_comparator

> C++ 标准目录：CPP14；CMake executable target：`cpp14_transparent_comparator`；源文件：`cpp14_transparent_comparator/main.cpp`。

## `cpp14_transparent_comparator`

**特性解析：** 使用透明比较器对关联容器进行异构查找，避免为查找键构造临时对象。

**关键代码（cpp14_transparent_comparator/main.cpp）：**

```cpp
std::set<std::string, std::less<std::string>> s1{ "hello", "world" };
        std::set<std::string, std::less<>> s2{ "hello", "world" }; // 使用透明版本

        auto it1 = s1.find("hello"); // 隐式类型转换得到一个临时string对象
        auto it2 = s2.find("world"); // 透明版本可以接收const char*类型
        std::cout << "it1: " << *it1 << std::endl;
```

**源码定位：** [cpp14_transparent_comparator/main.cpp 第 124 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_transparent_comparator/main.cpp#L124)。

---

**博客仓库 Markdown：** [查看 cpp14_transparent_comparator.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_transparent_comparator.md)。
