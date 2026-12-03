# cpp11_call_once

> C++ 标准目录：CPP11；CMake executable target：`cpp11_call_once`；源文件：`cpp11_call_once/main.cpp`。

## `cpp11_call_once`

**特性解析：** 用 `std::call_once` 和 `std::once_flag` 保证初始化逻辑只执行一次。

**关键代码（cpp11_call_once/main.cpp）：**

```cpp
static int num = 1;
        call_once(g_flag, do_once, age, name);
        stringstream ss;
        ss << "do_something() function num = " << num++;
        cout << ss.str() << endl;
    }
```

**源码定位：** [cpp11_call_once/main.cpp 第 26 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_call_once/main.cpp#L26)。

---

**博客仓库 Markdown：** [查看 cpp11_call_once.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_call_once.md)。
