# cpp17_inline_variables

> C++ 标准目录：CPP17；CMake executable target：`cpp17_inline_variables`；源文件：`cpp17_inline_variables/main.cpp`、`cpp17_inline_variables/constants.cpp`。

## `cpp17_inline_variables`

**特性解析：** 定义可安全放在头文件中的 inline 变量，避免多翻译单元重复定义。

**关键代码（cpp17_inline_variables/constants.hpp）：**

```cpp
constexpr int SIZE2 = 100; // 自动是 inline 的
inline constexpr int SIZE3 = 100; // 可以同时使用：inline constexpr（有些编译器可能需要）

// 内联变量与 constexpr 的关系：
// constexpr 变量隐式具有 inline 属性（从 C++17 开始）
// constexpr 强调编译期常量，inline 强调单一定义
```

**源码定位：** [cpp17_inline_variables/constants.hpp 第 20 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_inline_variables/constants.hpp#L20)；同一 target 还编译 `cpp17_inline_variables/main.cpp`、`cpp17_inline_variables/constants.cpp`。

---

**博客仓库 Markdown：** [查看 cpp17_inline_variables.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_inline_variables.md)。
