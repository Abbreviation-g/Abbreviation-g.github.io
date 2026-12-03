# cpp11_rvalue_reference

> C++ 标准目录：CPP11；CMake executable target：`cpp11_rvalue_reference`；源文件：`cpp11_rvalue_reference/main.cpp`。

## `cpp11_rvalue_reference`

**特性解析：** 区分左值与右值，并通过右值引用编写可接收临时对象的接口。

**关键代码（cpp11_rvalue_reference/main.cpp）：**

```cpp
// 移动构造(复用另外一个对象里的资源(堆内存)) , m_num 浅拷贝
        Test(Test &&a) : m_num(a.m_num) {
            // a对象的指针指向空
            a.m_num = nullptr;
            std::cout << "move constructor Test(Test&& a): m_num(a.m_num)" << "\n";
        }
```

**源码定位：** [cpp11_rvalue_reference/main.cpp 第 59 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_rvalue_reference/main.cpp#L59)。

---

**博客仓库 Markdown：** [查看 cpp11_rvalue_reference.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_rvalue_reference.md)。
