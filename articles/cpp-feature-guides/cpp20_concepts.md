# cpp20_concepts

> C++ 标准目录：CPP20；CMake executable target：`cpp20_concepts`；源文件：`cpp20_concepts/main.cpp`。

## `cpp20_concepts`

**特性解析：** 用 concept 描述模板参数要求，并让约束参与重载选择和错误诊断。

**关键代码（cpp20_concepts/main.cpp）：**

```cpp
void try_swap(T&& t, U&& u)
        requires std::swappable_with<T, U>
    {
        std::swap(std::forward<T>(t), std::forward<U>(u));
        std::cout << "Swap successful.\n";
    }
```

**源码定位：** [cpp20_concepts/main.cpp 第 138 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_concepts/main.cpp#L138)。

---

**博客仓库 Markdown：** [查看 cpp20_concepts.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_concepts.md)。
