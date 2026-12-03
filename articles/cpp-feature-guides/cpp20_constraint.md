# cpp20_constraint

> C++ 标准目录：CPP20；CMake executable target：`cpp20_constraint`；源文件：`cpp20_constraint/main.cpp`、`cpp20_constraint/my_concept.cpp`。

## `cpp20_constraint`

**特性解析：** 用 requires 子句和 requires-expression 将模板参数的类型要求写进声明，使无效调用在约束检查阶段被排除。

**关键代码（cpp20_constraint/main.cpp）：**

```cpp
template <typename T>
        requires std::is_integral_v<T> || std::is_floating_point_v<T>
    void print_value(T value) {
        std::cout << "value is: " << value << std::endl;
    }
```

**源码定位：** [cpp20_constraint/main.cpp 第 29 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_constraint/main.cpp#L29)；同一 target 还编译 `cpp20_constraint/my_concept.cpp`。

---

**博客仓库 Markdown：** [查看 cpp20_constraint.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_constraint.md)。
