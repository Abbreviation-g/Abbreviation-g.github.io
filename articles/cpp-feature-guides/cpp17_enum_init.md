# cpp17_enum_init

> C++ 标准目录：CPP17；CMake executable target：`cpp17_enum_init`；源文件：`cpp17_enum_init/main.cpp`。

## `cpp17_enum_init`

**特性解析：** 使用直接列表初始化创建作用域枚举值，并检查底层类型转换。

**关键代码（cpp17_enum_init/main.cpp）：**

```cpp
// 新做法 C++17：
        Status s1{ 51 }; // ✅ 完美！直接用大括号赋予一个未定义的值
        Status s2 = { Status::OK }; // ✅ 当然也可以用已有的枚举值
        Status s3{ 255 }; // ✅ 只要不超过 unsigned char (0-255) 的范围

        std::cout << "Status s1 的原始值: " << static_cast<int>(s1) << std::endl;
```

**源码定位：** [cpp17_enum_init/main.cpp 第 31 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_enum_init/main.cpp#L31)。

---

**博客仓库 Markdown：** [查看 cpp17_enum_init.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_enum_init.md)。
