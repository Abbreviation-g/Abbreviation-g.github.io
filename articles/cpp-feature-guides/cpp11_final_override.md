# cpp11_final_override

> C++ 标准目录：CPP11；CMake executable target：`cpp11_final_override`；源文件：`cpp11_final_override/main.cpp`。

## `cpp11_final_override`

**特性解析：** 用 `override` 校验虚函数覆写，用 `final` 禁止继续覆写或派生。

**关键代码（cpp11_final_override/main.cpp）：**

```cpp
public:
        void test() override {
            std::cout << "class Child test();" << std::endl;
        }
    };
    void test() {
```

**源码定位：** [cpp11_final_override/main.cpp 第 54 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_final_override/main.cpp#L54)。

---

**博客仓库 Markdown：** [查看 cpp11_final_override.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_final_override.md)。
