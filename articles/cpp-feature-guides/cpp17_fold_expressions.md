# cpp17_fold_expressions

> C++ 标准目录：CPP17；CMake executable target：`cpp17_fold_expressions`；源文件：`cpp17_fold_expressions/main.cpp`。

## `cpp17_fold_expressions`

**特性解析：** 用折叠表达式将参数包按运算符展开，简化变参模板计算。

**关键代码（cpp17_fold_expressions/main.cpp）：**

```cpp
// 或者 return (... + args);  // 一元左折叠
        return (args + ...); // 一元右折叠 // sum(1, 2, 3) -> 展开为 1 + (2 + 3)
    }
} // namespace ns1

// 1.2 折叠表达式的语法
```

**源码定位：** [cpp17_fold_expressions/main.cpp 第 45 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_fold_expressions/main.cpp#L45)。

---

**博客仓库 Markdown：** [查看 cpp17_fold_expressions.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_fold_expressions.md)。
