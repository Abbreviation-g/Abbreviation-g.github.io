# cpp17_smart_pointer

> C++ 标准目录：CPP17；CMake executable target：`cpp17_smart_pointer`；源文件：`cpp17_smart_pointer/main.cpp`。

## `cpp17_smart_pointer`

**特性解析：** 演示智能指针数组特化等增强，例如 `shared_ptr<T[]>` 的索引和自动释放。

**关键代码（cpp17_smart_pointer/main.cpp）：**

```cpp
constexpr int len = 5;
        std::shared_ptr<int[]> arr{ new int[len]{} };
        // 赋值：现在编译器能找到 operator[] 了
        for (int i = 0; i < len; i++) {
            arr[i] = i * 10;
        }
```

**源码定位：** [cpp17_smart_pointer/main.cpp 第 16 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_smart_pointer/main.cpp#L16)。

---

**博客仓库 Markdown：** [查看 cpp17_smart_pointer.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_smart_pointer.md)。
