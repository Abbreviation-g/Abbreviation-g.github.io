# cpp11_static_assert

> C++ 标准目录：CPP11；CMake executable target：`cpp11_static_assert`；源文件：`cpp11_static_assert/main.cpp`。

## `cpp11_static_assert`

**特性解析：** 用 `static_assert` 在编译期检查类型、常量或模板约束。

**阅读提醒：** 当前断言固定要求 sizeof(long) == 4，适合 Windows/LLP64 环境；在 long 为 8 字节的 LP64 平台会在编译期失败，不能把这个平台假设当作 C++11 通用规则。

**关键代码（cpp11_static_assert/main.cpp）：**

```cpp
static_assert(sizeof(long) == 4, "long != 4 bytes");        
    }
} // namespace static_assert_ns
int main() {
    assert_ns::test();
```

**源码定位：** [cpp11_static_assert/main.cpp 第 32 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_static_assert/main.cpp#L32)。

---

**博客仓库 Markdown：** [查看 cpp11_static_assert.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_static_assert.md)。
