# cpp11_friend

> C++ 标准目录：CPP11；CMake executable target：`cpp11_friend`；源文件：`cpp11_friend/main.cpp`。

## `cpp11_friend`

**特性解析：** 展示 C++11 的友元声明简化，以及通过类型别名声明友元。

**关键代码（cpp11_friend/main.cpp）：**

```cpp
// friend class Tom; // c++98标准语法
        friend Tom; // c++11标准语法
        string name = "jack";
        void print() {
            cout << "my name is " << name << "\n";
        }
```

**源码定位：** [cpp11_friend/main.cpp 第 19 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_friend/main.cpp#L19)。

---

**博客仓库 Markdown：** [查看 cpp11_friend.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_friend.md)。
