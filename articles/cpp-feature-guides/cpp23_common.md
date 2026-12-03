# cpp23_common

> C++ 标准目录：CPP23；CMake executable target：`cpp23_common`；源文件：`cpp23_common/main.cpp`。

## `cpp23_common`

**特性解析：** 观察构造、拷贝/移动构造、赋值和析构的调用顺序；这是放在 C++23 工程中的对象语义演示，不是 C++23 新增语法。

**分类说明：** 这个 target 放在 C++23 工程目录中，但展示的是构造、拷贝/移动和赋值的对象语义，不是 C++23 新特性。

**关键代码（cpp23_common/main.cpp）：**

```cpp
// 注意：拷贝构造函数如果声明为 explicit，那么只能用直接初始化，不能用 `Buffer b = a;` 这种复制初始化。
    explicit Buffer(const Buffer &other) {
        std::cout << "copy ctor" << std::endl;
    }

    // 移动构造函数：从右值对象接管资源，避免额外拷贝。
```

**源码定位：** [cpp23_common/main.cpp 第 19 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp23/cpp23_common/main.cpp#L19)。

---

**博客仓库 Markdown：** [查看 cpp23_common.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp23_common.md)。
