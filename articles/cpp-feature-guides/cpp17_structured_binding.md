# cpp17_structured_binding

> C++ 标准目录：CPP17；CMake executable target：`cpp17_structured_binding`；源文件：`cpp17_structured_binding/main.cpp`。

## `cpp17_structured_binding`

**特性解析：** 将数组、pair、tuple 或聚合对象拆分绑定到多个具名变量。

**关键代码（cpp17_structured_binding/main.cpp）：**

```cpp
auto &[x2, y2, z2] = arr1; // reference
    std::cout << "x2:" << x2 << ", y2:" << y2 << ", z2:" << z2 << "\n";
    x2 = 5;
    std::cout << "arr1[0]:" << arr1[0] << " (changed, ref)\n";
```

**源码定位：** [cpp17_structured_binding/main.cpp 第 31 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_structured_binding/main.cpp#L31)。

---

**博客仓库 Markdown：** [查看 cpp17_structured_binding.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_structured_binding.md)。
