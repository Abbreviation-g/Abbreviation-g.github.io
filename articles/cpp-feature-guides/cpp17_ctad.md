# cpp17_ctad

> C++ 标准目录：CPP17；CMake executable target：`cpp17_ctad`；源文件：`cpp17_ctad/main.cpp`。

## `cpp17_ctad`

**特性解析：** 通过类模板参数推导，根据构造参数推断模板类型。

**关键代码（cpp17_ctad/main.cpp）：**

```cpp
void test() {
        MyBox box1(42); // 编译器：参数是 42 → int → 所以 T = int
        MyBox box2(3.14); // 编译器：参数是 3.14 → double → 所以 T = double
        MyBox box3("hello"); // 编译器：参数是 "hello" → const char* → 所以 T = const char*
    }
```

**源码定位：** [cpp17_ctad/main.cpp 第 24 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_ctad/main.cpp#L24)。

---

**博客仓库 Markdown：** [查看 cpp17_ctad.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_ctad.md)。
