# cpp17_type_traits

> C++ 标准目录：CPP17；CMake executable target：`cpp17_type_traits`；源文件：`cpp17_type_traits/main.cpp`。

## `cpp17_type_traits`

**特性解析：** 使用标准类型特征及 `_v` / `_t` 辅助模板在编译期查询或变换类型。

**关键代码（cpp17_type_traits/main.cpp）：**

```cpp
using NoConstT1 = std::remove_const_t<const int>;
        // 检查一下是否正确
        std::cout << std::is_same_v<NoConstT1, int> << "\n";
    }
} // namespace ns1
```

**源码定位：** [cpp17_type_traits/main.cpp 第 44 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_type_traits/main.cpp#L44)。

---

**博客仓库 Markdown：** [查看 cpp17_type_traits.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_type_traits.md)。
