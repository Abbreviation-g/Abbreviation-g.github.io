# cpp23_deducing_this

> C++ 标准目录：CPP23；CMake executable target：`cpp23_deducing_this`；源文件：`cpp23_deducing_this/main.cpp`。

## `cpp23_deducing_this`

**特性解析：** 通过显式对象参数 this Self&& 让成员函数根据调用对象推导类型和值类别，减少 const/&/&& 重载；同一机制也可用于递归 lambda。

**关键代码（cpp23_deducing_this/main.cpp）：**

```cpp
template<typename Self>
        auto &&get(this Self &&self) { // 此一个函数可替代上面4种重载版本
            constexpr bool is_const = std::is_const_v<std::remove_reference_t<Self>>;
            constexpr bool is_lvalue = std::is_lvalue_reference_v<Self>;

            if constexpr (!is_const && is_lvalue) {
```

**源码定位：** [cpp23_deducing_this/main.cpp 第 69 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp23/cpp23_deducing_this/main.cpp#L69)。

---

**博客仓库 Markdown：** [查看 cpp23_deducing_this.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp23_deducing_this.md)。
