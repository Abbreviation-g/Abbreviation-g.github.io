# cpp23_import

> C++ 标准目录：CPP23；CMake executable target：`cpp23_import`；源文件：`cpp23_import/main.cpp`。

## `cpp23_import`

**特性解析：** 使用 `import std;` 导入标准库模块，展示 C++23 标准库模块的基本写法。

**工具链提醒：** import std 需要编译器、标准库模块和预先生成的模块缓存匹配；构建步骤见工程 README 的 C++23 import std 小节。

**关键代码（cpp23_import/main.cpp）：**

```cpp
import std;

// cd build/mingw
// g++ -std=c++23 -fmodules-ts -fsearch-include-path -c bits/std.cc
// g++ -std=c++23 -fmodules-ts main.cpp
```

**源码定位：** [cpp23_import/main.cpp 第 1 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp23/cpp23_import/main.cpp#L1)。

---

**博客仓库 Markdown：** [查看 cpp23_import.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp23_import.md)。
