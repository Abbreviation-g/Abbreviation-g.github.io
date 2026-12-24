---
id: "csdn-163246048"
title: "在visual studio中创建和使用动态库"
date: "2026-07-27"
createdAt: "2026-07-27"
category: "Visual Studio"
tags: ["visual studio","动态库","cpp"]
excerpt: "打开visual studio，在搜索框中输入动态库点击下一步，输入项目名称，点击确定，这里我输入的动态库名称是。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/163246048"
---

# 1.创建静态库
## 1.创建项目
打开visual studio，在搜索框中输入动态库
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/37e054ae7ba945e7b92dda1c91450ff6.png)

点击下一步，输入项目名称，点击确定，这里我输入的动态库名称是`my_sort_shared_lib`
## 2.准备源码
> 进入项目之后删除所有默认的的.h和.cpp，然后创建自己的源文件和头文件
1. 添加头文件`sort_algorithms.h`
在解决方案资源管理器视图找到my_sort_static_lib下的头文件，右键点击添加->新建项，输入`sort_algorithms.h`
> 值得注意的是，这五个排序方法是要被导出的，因此要添加`__declspec(dllexport)`宏导出符号
```cpp
#pragma once

#include <vector>

namespace sort_algorithms {

// 冒泡排序：重复交换相邻逆序元素，返回排序后的副本。
	__declspec(dllexport) std::vector<int> bubble_sort(std::vector<int> values);

// 选择排序：每轮选择未排序区间的最小值，返回排序后的副本。
	__declspec(dllexport) std::vector<int> selection_sort(std::vector<int> values);

// 插入排序：把当前元素插入到前方已排序区间，返回排序后的副本。
	__declspec(dllexport) std::vector<int> insertion_sort(std::vector<int> values);

// 归并排序：递归拆分并合并有序区间，返回排序后的副本。
	__declspec(dllexport) std::vector<int> merge_sort(std::vector<int> values);

// 快速排序：基于枢轴分区后递归排序，返回排序后的副本。
	__declspec(dllexport) std::vector<int> quick_sort(std::vector<int> values);

} // namespace sort_algorithms


```

2. 添加源文件`sort_algorithms.cpp`
在解决方案资源管理器视图找到my_sort_static_lib下的源文件，右键点击添加->新建项，输入`my_sort_static_lib.cpp` 
```cpp
#include "sort_algorithms.h"

#include <algorithm>
#include <cstddef>

namespace sort_algorithms {
    namespace {

        // 对 [left, right) 区间做归并排序，buffer 用作合并时的临时空间。
        void merge_sort_range(std::vector<int>& values, std::vector<int>& buffer, std::size_t left, std::size_t right)
        {
            if (right - left <= 1) {
                return;
            }

            const std::size_t mid = left + (right - left) / 2;
            merge_sort_range(values, buffer, left, mid);
            merge_sort_range(values, buffer, mid, right);

            // 两个子区间都已经有序，把较小元素依次写入 buffer。
            std::size_t i = left;
            std::size_t j = mid;
            std::size_t k = left;

            while (i < mid && j < right) {
                buffer[k++] = values[i] <= values[j] ? values[i++] : values[j++];
            }
            while (i < mid) {
                buffer[k++] = values[i++];
            }
            while (j < right) {
                buffer[k++] = values[j++];
            }

            // 把合并后的有序结果复制回原数组对应区间。
            for (std::size_t index = left; index < right; ++index) {
                values[index] = buffer[index];
            }
        }

        // 对闭区间 [left, right] 做快速排序分区和递归处理。
        void quick_sort_range(std::vector<int>& values, int left, int right)
        {
            if (left >= right) {
                return;
            }

            const int pivot = values[left + (right - left) / 2];
            int i = left;
            int j = right;

            // 从两端向中间扫描，把小于 pivot 的元素放左侧，大于 pivot 的元素放右侧。
            while (i <= j) {
                while (values[i] < pivot) {
                    ++i;
                }
                while (values[j] > pivot) {
                    --j;
                }
                if (i <= j) {
                    std::swap(values[i], values[j]);
                    ++i;
                    --j;
                }
            }

            if (left < j) {
                quick_sort_range(values, left, j);
            }
            if (i < right) {
                quick_sort_range(values, i, right);
            }
        }

    } // namespace

    std::vector<int> bubble_sort(std::vector<int> values)
    {
        for (std::size_t end = values.size(); end > 1; --end) {
            bool swapped = false;

            // 每轮把当前未排序区间的最大值“冒泡”到末尾。
            for (std::size_t i = 1; i < end; ++i) {
                if (values[i - 1] > values[i]) {
                    std::swap(values[i - 1], values[i]);
                    swapped = true;
                }
            }

            // 如果本轮没有交换，说明数组已经有序，可以提前结束。
            if (!swapped) {
                break;
            }
        }
        return values;
    }

    std::vector<int> selection_sort(std::vector<int> values)
    {
        for (std::size_t i = 0; i < values.size(); ++i) {
            std::size_t min_index = i;

            // 在未排序区间中寻找最小值的位置。
            for (std::size_t j = i + 1; j < values.size(); ++j) {
                if (values[j] < values[min_index]) {
                    min_index = j;
                }
            }
            std::swap(values[i], values[min_index]);
        }
        return values;
    }

    std::vector<int> insertion_sort(std::vector<int> values)
    {
        for (std::size_t i = 1; i < values.size(); ++i) {
            const int current = values[i];
            std::size_t j = i;

            // 将比 current 大的元素右移，给 current 腾出插入位置。
            while (j > 0 && values[j - 1] > current) {
                values[j] = values[j - 1];
                --j;
            }
            values[j] = current;
        }
        return values;
    }

    std::vector<int> merge_sort(std::vector<int> values)
    {
        // buffer 只分配一次，递归过程中复用，避免每层递归重复分配。
        std::vector<int> buffer(values.size());
        merge_sort_range(values, buffer, 0, values.size());
        return values;
    }

    std::vector<int> quick_sort(std::vector<int> values)
    {
        // 空数组不进入递归，避免 size_t 到 int 转换时出现下溢。
        if (!values.empty()) {
            quick_sort_range(values, 0, static_cast<int>(values.size() - 1));
        }
        return values;
    }

} // namespace sort_algorithms

```
## 3.配置
1.取消预编译头
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/412adb778a974e7d9a3704e3f32ca6c9.png)
2. 配置UTF-8
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/6cceaa6961b047f8996778ea226546e2.png)

## 4.编译并安装
### 1. 编译
按下CTRL+B快捷键，即可编译，编译成功后，编译目录下会生成`my_sort_shared_lib.lib`和`my_sort_shared_lib.dll`文件
### 2. 安装
此处我们将my_sort_shared_lib安装到`C:\install\my_sort_shared_lib`目录下
1. sort_algorithms.h
将`sort_algorithms.h`复制到`C:\install\my_sort_shared_lib\include`目录下
2. my_sort_shared_lib.lib
将`my_sort_shared_lib.lib`复制到`C:\install\my_sort_shared_lib\lib`目录下
3. my_sort_shared_lib.dll
将`my_sort_shared_lib.dll`复制到`C:\install\my_sort_shared_lib\bin`目录下

# 2.创建项目调用my_sort_shared_lib动态库
## 1.创建空白项目
打开visual studio，项目模板选择空项目，点击下一步，输出项目名`use_my_sort_shared_lib`
## 2.添加源码测试使用my_sort_shared_lib静态库
添加源文件`main.cpp`
```cpp
#include <iostream>
#include <vector>
#include <algorithm>
#include "sort_algorithms.h"

// 统一打印整型数组，供排序和链表测试复用。
static void print_values(const std::vector<int>& values)
{
    std::cout << "[";
    for (std::size_t i = 0; i < values.size(); ++i) {
        if (i > 0) {
            std::cout << ", ";
        }
        std::cout << values[i];
    }
    std::cout << "]";
}
// 执行一个排序函数，并用 std::is_sorted 判断排序结果是否正确。
static void run_sort_test(const std::string& name, std::vector<int>(*sort_func)(std::vector<int>), const std::vector<int>& input)
{
    const std::vector<int> result = sort_func(input);
    std::cout << name << ": ";
    print_values(result);
    std::cout << (std::is_sorted(result.begin(), result.end()) ? " PASS" : " FAIL") << std::endl;
}

static void test_sort() {
    // 所有排序算法使用同一份输入，便于对比输出结果。
    const std::vector<int> values = { 9, 4, 6, 2, 8, 1, 5, 3, 7, 0 };

    run_sort_test("bubble_sort", sort_algorithms::bubble_sort, values);
    run_sort_test("selection_sort", sort_algorithms::selection_sort, values);
    run_sort_test("insertion_sort", sort_algorithms::insertion_sort, values);
    run_sort_test("merge_sort", sort_algorithms::merge_sort, values);
    run_sort_test("quick_sort", sort_algorithms::quick_sort, values);

    std::cout << std::endl;
    std::cout << "All sorting tests passed!" << std::endl;
    std::cout << std::endl;

    std::cout << "All tests passed!" << std::endl;
    std::cout << std::endl;
}

int main() {
    std::cout << "Hello, World!" << std::endl;
    test_sort();

    return 0;
}

```
## 3.配置
### 1.配置头文件搜索路径
项目右键 > 属性 > 配置属性 > C/C++ > 常规 > 附加包含目录
添加`C:\install\my_sort_shared_lib\include`
点击确定
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/3ee1eb4d509a478a889a5d0646eb80f4.png)
### 2.配置库包含路径
项目右键 > 属性 > 配置属性 > 链接器 > 常规 > 附加库目录 
添加`C:\install\my_sort_shared_lib\lib`
点击确定
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/7bd48680d75745d3b1356e41055899fe.png)
### 3.配置指定依赖库
项目右键 > 属性 > 配置属性 > 链接器 > 输入 > 附加依赖项 
添加`my_sort_shared_lib.lib`
点击确定
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/adc7fe379b984932b16e4a2959227191.png)
### 4.配置UTF-8
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/6be30639bfee4ff589504a7e1abceaac.png)

## 4.编译运行
### 1. 按下Ctrl+B，可以看到生成成功
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/23188ee73cf648089b46490c0dc4dba3.png)


### 2.调试运行
按下F5，可以看到运行失败
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/e6289ffa5f9d416ea342c2112d69a043.png)
这是因为找不到动态库，解决方法是
1. 复制`my_sort_shared_lib.dll`到`use_my_sort_shared_lib\x64\Debug`目录下
2. 将`C:\install\my_sort_shared_lib\bin`添加到环境变量PATH中
然后再按下F5调试
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/c9b1f32fe84d4bb8b2bceb827372946f.png)

### 3.直接运行
```powershell
cd use_my_sort_shared_lib\x64\Debug
$env:PATH = "C:\install\my_sort_shared_lib\bin;$env:PATH"
./use_my_sort_shared_lib.exe
```
![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/7ed06fe5d86b43aaae6e8dc7d5c0955d.png)
