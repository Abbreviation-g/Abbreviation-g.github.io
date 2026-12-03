# cpp11_bind

> C++ 标准目录：CPP11；CMake executable target：`cpp11_bind`；源文件：`cpp11_bind/main.cpp`。

## `cpp11_bind`

**特性解析：** 使用 `std::function`、`std::bind` 和占位符封装或绑定可调用对象。

**关键代码（cpp11_bind/main.cpp）：**

```cpp
for (int i = 0; i < 10; i++) {
            auto f = std::bind(output_add, i + 100, i + 200);
            call_func(i, i, f);
            function<void(int, int)> f2 = std::bind(output_add, std::placeholders::_1, std::placeholders::_2);
            call_func(i, i, f2);
            // call_func(i, i, output_add);
```

**源码定位：** [cpp11_bind/main.cpp 第 236 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_bind/main.cpp#L236)。

---

**博客仓库 Markdown：** [查看 cpp11_bind.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_bind.md)。
