# cpp11_shared_ptr

> C++ 标准目录：CPP11；CMake executable target：`cpp11_shared_ptr`；源文件：`cpp11_shared_ptr/main.cpp`。

## `cpp11_shared_ptr`

**特性解析：** 用 `std::shared_ptr` 通过共享所有权管理动态对象生命周期。

**关键代码（cpp11_shared_ptr/main.cpp）：**

```cpp
// 使用智能指针管理一块 int 型的堆内存, 内部引用计数为 1
        shared_ptr<int> ptr1 = make_shared<int>(520);
        cout << "ptr1管理的内存引用计数: " << ptr1.use_count() << endl; // 1

        shared_ptr<Test> ptr2 = make_shared<Test>();
        cout << "ptr2管理的内存引用计数: " << ptr2.use_count() << endl;
```

**源码定位：** [cpp11_shared_ptr/main.cpp 第 104 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_shared_ptr/main.cpp#L104)。

---

**博客仓库 Markdown：** [查看 cpp11_shared_ptr.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_shared_ptr.md)。
