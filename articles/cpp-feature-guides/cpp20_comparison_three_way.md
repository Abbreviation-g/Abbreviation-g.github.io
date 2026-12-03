# cpp20_comparison_three_way

> C++ 标准目录：CPP20；CMake executable target：`cpp20_comparison_three_way`；源文件：`cpp20_comparison_three_way/main.cpp`。

## `cpp20_comparison_three_way`

**特性解析：** 使用 `<=>` 三向比较运算符，并通过默认比较生成相关关系比较。

**关键代码（cpp20_comparison_three_way/main.cpp）：**

```cpp
void compare(T x, T y) {
        auto ret = x <=> y;
        std::cout << "name: " << typeid(ret).name() << "\n";
        if (ret < 0) {
            std::cout << "x < y:" << x << "," << y << std::endl;
        } else if (ret == 0) {
```

**源码定位：** [cpp20_comparison_three_way/main.cpp 第 25 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_comparison_three_way/main.cpp#L25)。

---

**博客仓库 Markdown：** [查看 cpp20_comparison_three_way.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_comparison_three_way.md)。
