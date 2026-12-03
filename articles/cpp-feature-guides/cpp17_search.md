# cpp17_search

> C++ 标准目录：CPP17；CMake executable target：`cpp17_search`；源文件：`cpp17_search/main.cpp`。

## `cpp17_search`

**特性解析：** 将搜索算法作为搜索器传给 `std::search`，演示默认、Boyer–Moore 等搜索方式。

**关键代码（cpp17_search/main.cpp）：**

```cpp
// 2. 创建搜索器
        std::boyer_moore_searcher searcher(needle.begin(), needle.end());

        // 3. 执行搜索
        auto it = std::search(hay.begin(), hay.end(), searcher);
```

**源码定位：** [cpp17_search/main.cpp 第 73 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_search/main.cpp#L73)。

---

**博客仓库 Markdown：** [查看 cpp17_search.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_search.md)。
