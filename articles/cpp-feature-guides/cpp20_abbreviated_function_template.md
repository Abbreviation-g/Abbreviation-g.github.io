# cpp20_abbreviated_function_template

> C++ 标准目录：CPP20；CMake executable target：`cpp20_abbreviated_function_template`；源文件：`cpp20_abbreviated_function_template/main.cpp`。

## `cpp20_abbreviated_function_template`

**特性解析：** 以 auto 形参简写函数模板，并可把 concept 写在 auto 前作为类型约束；编译器仍会为每组推导类型生成模板特化。

**关键代码（cpp20_abbreviated_function_template/main.cpp）：**

```cpp
concept C4 = std::is_integral_v<T> && std::is_unsigned_v<T> && sizeof(T) < sizeof(int);
    void f1(auto); // same as template<class T> void f1(T)
    void f2(C1 auto); // same as template<C1 T> void f2(T), if C1 is a concept
    void f3(C2 auto...); // same as template<C2... Ts> void f3(Ts...), if C2 is a concept
    void f4(const C3 auto*, C4 auto&); // same as template<C3 T, C4 U> void f4(const T*, U&);
```

**源码定位：** [cpp20_abbreviated_function_template/main.cpp 第 21 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_abbreviated_function_template/main.cpp#L21)。

---

**博客仓库 Markdown：** [查看 cpp20_abbreviated_function_template.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_abbreviated_function_template.md)。
