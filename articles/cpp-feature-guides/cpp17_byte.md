# cpp17_byte

> C++ 标准目录：CPP17；CMake executable target：`cpp17_byte`；源文件：`cpp17_byte/main.cpp`。

## `cpp17_byte`

**特性解析：** 使用语义上表示字节的 `std::byte`，避免把原始字节与普通整数混用。

**关键代码（cpp17_byte/main.cpp）：**

```cpp
// --- init & left shift ---
    std::byte b{ 66 }; // 66 = 0b01000010
    std::cout << "b:     " << b << "\n"; // 01000010

    std::byte b2 = b << 1;
    std::cout << "b<<1:  " << b2 << "\n"; // 10000100
```

**源码定位：** [cpp17_byte/main.cpp 第 77 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_byte/main.cpp#L77)。

---

**博客仓库 Markdown：** [查看 cpp17_byte.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_byte.md)。
