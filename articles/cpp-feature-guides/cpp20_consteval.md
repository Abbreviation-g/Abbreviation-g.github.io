# cpp20_consteval

> C++ 标准目录：CPP20；CMake executable target：`cpp20_consteval`；源文件：`cpp20_consteval/main.cpp`。

## `cpp20_consteval`

**特性解析：** 用 `consteval` 声明立即函数，要求调用在编译期完成求值。

**关键代码（cpp20_consteval/main.cpp）：**

```cpp
}
    consteval int fib(int n) {
        if (n <= 1) {
            return n;
        }
        return fib1(n - 1) + fib1(n - 2);
```

**源码定位：** [cpp20_consteval/main.cpp 第 61 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_consteval/main.cpp#L61)。

---

**博客仓库 Markdown：** [查看 cpp20_consteval.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_consteval.md)。
