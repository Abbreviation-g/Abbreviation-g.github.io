# cpp20_feature_test_macros

> C++ 标准目录：CPP20；CMake executable target：`cpp20_feature_test_macros`；源文件：`cpp20_feature_test_macros/main.cpp`。

## `cpp20_feature_test_macros`

**特性解析：** 检查语言及标准库 feature-test 宏，以判断编译器实现了哪些功能。

**关键代码（cpp20_feature_test_macros/main.cpp）：**

```cpp
#ifdef __cpp_consteval
    std::cout << "support consteval" << std::endl;
#else
    std::cout << "Warning: unsupport consteval" << std::endl;
#endif
```

**源码定位：** [cpp20_feature_test_macros/main.cpp 第 29 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_feature_test_macros/main.cpp#L29)。

---

**博客仓库 Markdown：** [查看 cpp20_feature_test_macros.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_feature_test_macros.md)。
