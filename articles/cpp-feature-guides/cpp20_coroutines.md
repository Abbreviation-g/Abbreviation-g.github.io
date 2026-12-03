# cpp20_coroutines

> C++ 标准目录：CPP20；CMake executable target：`cpp20_coroutines`；源文件：`cpp20_coroutines/main.cpp`、`cpp20_coroutines/fibonaccci.cpp`、`cpp20_coroutines/fibonacci_coroutinue.cpp`、`cpp20_coroutines/event_loop.cpp`。

## `cpp20_coroutines`

**特性解析：** 使用协程机制及 `co_await` / `co_yield` 支持挂起与恢复；该 target 由多个源文件组成。

**协议要点：** 协程需要由返回类型提供 promise_type，并通过 co_await/co_yield/co_return 与 awaiter/promise 协议配合；此 target 是多源文件示例。

**关键代码（cpp20_coroutines/main.cpp）：**

```cpp
CoroManager coro_function(void) {
        int ret = co_await MyAwaiter{};
        std::cout << "协程结果: " << ret << std::endl;
        co_return;
    }
```

**源码定位：** [cpp20_coroutines/main.cpp 第 622 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp20/cpp20_coroutines/main.cpp#L622)；同一 target 还编译 `cpp20_coroutines/fibonaccci.cpp`、`cpp20_coroutines/fibonacci_coroutinue.cpp`、`cpp20_coroutines/event_loop.cpp`。

---

**博客仓库 Markdown：** [查看 cpp20_coroutines.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp20_coroutines.md)。
