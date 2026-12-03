# cpp11_convert

> C++ 标准目录：CPP11；CMake executable target：`cpp11_convert`；源文件：`cpp11_convert/main.cpp`。

## `cpp11_convert`

**特性解析：** 使用标准库函数在数值与字符串之间转换。

**关键代码（cpp11_convert/main.cpp）：**

```cpp
int myint1 = std::stoi(str1);
    float myint2 = std::stof(str2);
    int myint3 = std::stoi(str3);
    // 错误： 'std::invalid_argument'
    // int myint4 = std::stoi(str4);
```

**源码定位：** [cpp11_convert/main.cpp 第 30 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_convert/main.cpp#L30)。

---

**博客仓库 Markdown：** [查看 cpp11_convert.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_convert.md)。
