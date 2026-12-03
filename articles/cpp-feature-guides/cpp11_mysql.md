# cpp11_mysql

> 独立 CMake 工程 target，不在根目录的五标准汇总构建中。

# 独立附加 target：cpp11_mysql

**项目解析：** 这是独立于根目录汇总工程的 MySQL C 客户端可执行 target。它连接本机服务、执行 SELECT VERSION() 并读取结果，不是 C++11 语言特性。 它通过 MySQL C 客户端 API 管理连接、执行查询、读取结果并释放资源，构建依赖 MySQL Connector/C 和本机服务。

**关键代码（示意，省略本地连接参数）：**

```cpp
MYSQL *connection = mysql_init(nullptr);
if (mysql_real_connect(connection, host, user, password,
        database, port, nullptr, 0) == nullptr) {
    return 1;
}
```

**源码定位：** [src/main.cpp 第 14 行附近](https://github.com/Abbreviation-g/learning_cpp_vscode/blob/main/learning_cpp_standards/cpp11_mysql/src/main.cpp#L14)。此文档只展示 API 调用结构，不复制源码中的本地连接配置。

---

**博客仓库 Markdown：** [查看 cpp11_mysql.md](https://github.com/Abbreviation-g/Abbreviation-g.github.io/blob/main/articles/cpp-feature-guides/cpp11_mysql.md)。
