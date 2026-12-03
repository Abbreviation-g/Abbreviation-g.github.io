# cpp11_noexcept

> C++ 标准目录：CPP11；CMake executable target：`cpp11_noexcept`；源文件：`cpp11_noexcept/main.cpp`。

## `cpp11_noexcept`

**特性解析：** 用 `noexcept` 声明函数不抛异常，并查询表达式是否可能抛出。

**阅读提醒：** 同一文件还保留了动态异常说明示例；它与 noexcept 说明不是同一种机制，阅读时应区分。

**关键代码（cpp11_noexcept/main.cpp）：**

```cpp
double divisionMethod(int a, int b) noexcept(true) {
        if (b == 0) {
            cout << "division by zero!!!" << endl;
            return -1;
        }
```

**源码定位：** [cpp11_noexcept/main.cpp 第 76 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_noexcept/main.cpp#L76)。

---

**博客仓库 Markdown：** [查看 cpp11_noexcept.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_noexcept.md)。
