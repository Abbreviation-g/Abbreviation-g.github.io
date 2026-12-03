# cpp17_not_fn

> C++ 标准目录：CPP17；CMake executable target：`cpp17_not_fn`；源文件：`cpp17_not_fn/main.cpp`。

## `cpp17_not_fn`

**特性解析：** 用 `std::not_fn` 包装可调用对象并反转其布尔结果。

**关键代码（cpp17_not_fn/main.cpp）：**

```cpp
// 使用 std::not_fn 包装它，变为 "大于等于 20"
        auto new_end = std::remove_if(nums.begin(), nums.end(), std::not_fn(is_less_than_20));
        print_v(nums);
        nums.erase(new_end, nums.end());
        // 输出: 5 10 15 1 2
        print_v(nums);
```

**源码定位：** [cpp17_not_fn/main.cpp 第 36 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp17/cpp17_not_fn/main.cpp#L36)。

---

**博客仓库 Markdown：** [查看 cpp17_not_fn.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp17_not_fn.md)。
