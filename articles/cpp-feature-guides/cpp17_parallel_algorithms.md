# cpp17_parallel_algorithms

> C++ 标准目录：CPP17；CMake executable target：`cpp17_parallel_algorithms`；源文件：`cpp17_parallel_algorithms/main.cpp`。

## `cpp17_parallel_algorithms`

**特性解析：** 使用执行策略调用标准算法，比较顺序、并行或向量化执行方式。

**并行要点：** execution policy 表达调用方选择的执行策略；是否实际并行以及性能收益仍取决于实现、算法和输入规模。

**关键代码（cpp17_parallel_algorithms/main.cpp）：**

```cpp
auto start = std::chrono::steady_clock::now();
        std::sort(std::execution::par, v.begin(), v.end());
        auto end = std::chrono::steady_clock::now();
        auto elapsed_sec = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        std::cout << "std::sort execution time: " << elapsed_sec.count() << " microseconds\n";
    }
```

**源码定位：** [cpp17_parallel_algorithms/main.cpp 第 34 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_parallel_algorithms/main.cpp#L34)。

---

**博客仓库 Markdown：** [查看 cpp17_parallel_algorithms.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_parallel_algorithms.md)。
