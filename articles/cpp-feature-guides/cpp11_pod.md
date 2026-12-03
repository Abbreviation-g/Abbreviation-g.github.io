# cpp11_pod

> C++ 标准目录：CPP11；CMake executable target：`cpp11_pod`；源文件：`cpp11_pod/main.cpp`。

## `cpp11_pod`

**特性解析：** 介绍 POD 相关概念，以及平凡类型和标准布局类型的区别。

**阅读提醒：** 示例通过平凡性和标准布局相关 type traits 对比类型属性；POD 是较早的汇总术语，现代代码宜明确检查所需的具体属性。

**关键代码（cpp11_pod/main.cpp）：**

```cpp
} // namespace virtual_method_ns
int main() {
    std::cout << "-------------------------" << "\n";
    is_trivial_ns::test();
    std::cout << "-------------------------" << "\n";
    is_standard_layout_ns::test();
```

**源码定位：** [cpp11_pod/main.cpp 第 411 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_pod/main.cpp#L411)。

---

**博客仓库 Markdown：** [查看 cpp11_pod.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_pod.md)。
