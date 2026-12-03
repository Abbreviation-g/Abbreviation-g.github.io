# cpp11_template

> C++ 标准目录：CPP11；CMake executable target：`cpp11_template`；源文件：`cpp11_template/main.cpp`。

## `cpp11_template`

**特性解析：** 通过容器遍历等示例介绍泛型模板写法及模板语法改进。

**关键代码（cpp11_template/main.cpp）：**

```cpp
using namespace std;
    template <typename T>
    class Base {
    public:
        void traversal(T &t) {
            auto it = t.begin();
```

**源码定位：** [cpp11_template/main.cpp 第 15 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_template/main.cpp#L15)。

---

**博客仓库 Markdown：** [查看 cpp11_template.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_template.md)。
