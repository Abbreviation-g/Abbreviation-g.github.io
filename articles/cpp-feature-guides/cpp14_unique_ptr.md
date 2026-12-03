# cpp14_unique_ptr

> C++ 标准目录：CPP14；CMake executable target：`cpp14_unique_ptr`；源文件：`cpp14_unique_ptr/main.cpp`。

## `cpp14_unique_ptr`

**特性解析：** 展示 `std::make_unique`、数组管理和自定义删除器等 `unique_ptr` 用法。

**标准设置：** 同一源文件的自定义 make_unique 包装器含 C++17 折叠表达式，CMake 当前没有给此 target 追加 C++17 要求；编译器差异可能影响严格 C++14 构建。

**关键代码（cpp14_unique_ptr/main.cpp）：**

```cpp
// cpp14 可以自动创建对象
        auto ptr6 = std::make_unique<int>(2);
        auto ptr7 = std::make_unique<Base>(12, "xxx");
        // make_unique创建数组,
        // 1.make_unique的参数为元素个数;
        // 2.模板参数类型必须书T[]，[]不能丢; 释放内存时通过delete[]释放内存
```

**源码定位：** [cpp14_unique_ptr/main.cpp 第 36 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp14/cpp14_unique_ptr/main.cpp#L36)。

---

**博客仓库 Markdown：** [查看 cpp14_unique_ptr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp14_unique_ptr.md)。
