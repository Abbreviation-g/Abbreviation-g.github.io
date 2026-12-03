# cpp11_condition

> C++ 标准目录：CPP11；CMake executable target：`cpp11_condition`；源文件：`cpp11_condition/main.cpp`。

## `cpp11_condition`

**特性解析：** 用条件变量在线程间等待和通知共享状态变化。

**关键代码（cpp11_condition/main.cpp）：**

```cpp
// 阻塞线程
                m_notfull.wait(locker);
            }
            // 将任务放入任务队列
            m_queue.push_back(x);
            cout << x << "被生产" << "\n";
```

**源码定位：** [cpp11_condition/main.cpp 第 23 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11/cpp11_condition/main.cpp#L23)。

---

**博客仓库 Markdown：** [查看 cpp11_condition.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_condition.md)。
