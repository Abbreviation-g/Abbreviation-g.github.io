---
id: "csdn-162493571"
title: "在eclipse上使用cdt-clangd插件"
date: "2026-07-01"
createdAt: "2026-07-01"
category: "eclipse"
tags: ["eclipse","java","ide"]
excerpt: "如下图所示，vector类的代码提示是正常可用的，其它代码也没有出现解析错误，代码高亮也是正常的。cdt/lsp文件夹下的org.eclipse.cdt.lsp.clangd org.eclipse.cdt.lsp.core org.eclipse.cdt.lsp.ui三个插件工程是我们所需要的。配置该Launch Configuration的环境变量，增加CPLUS_INCLUDE_PATH变量，变量值为c++的头文件搜索路径，多个路径以分号分隔，clangd需要从环境变量中搜索头文件。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162493571"
---

# 在eclipse上使用cdt-clangd插件
cdt-clangd依赖于lsp4e和lsp4j，lsp4e和lsp4j跟随cdt打包发布，因此直接安装cdt即可。值得注意的是lsp4j是与eclipse平台无关的。
 由于cdt-clangd插件并未打包发布，因此此处以源码方式运行cdt-clangd插件。

1. 在eclipse上安装cdt  ![在这里插入图片描述](/assets/csdn/images/dbc640c1f2c8f5d323091e6a.png)
2. 下载clangd源码

> git clone https://github.com/eclipse-cdt/cdt.git
>  cd cdt/lsp
>  cdt/lsp文件夹下的org.eclipse.cdt.lsp.clangd org.eclipse.cdt.lsp.core org.eclipse.cdt.lsp.ui三个插件工程是我们所需要的。

3. 导入上述三个工程  ![在这里插入图片描述](/assets/csdn/images/183dbcc87364a5bd3695d981.png)
4. 配置api baseline，解决编译错误  ![在这里插入图片描述](/assets/csdn/images/b5097a6a2324885a62c533f9.png)
5. 导入工程，解决编译错误之后的工程结构如下  ![在这里插入图片描述](/assets/csdn/images/5a8e30acf94a8998d6f9d9c1.png)
6. 以源码方式运行以上三个插件工程  创建一个Eclipse Application的Launch Configuration  ![在这里插入图片描述](/assets/csdn/images/32b4dee793cc4f40a350952d.png)

配置该Launch Configuration的环境变量，增加CPLUS_INCLUDE_PATH变量，变量值为c++的头文件搜索路径，多个路径以分号分隔，clangd需要从环境变量中搜索头文件。
 ![在这里插入图片描述](/assets/csdn/images/9aff83cad770efe88bafc2f8.png)

7. 运行此Launch Configuration
8. 在弹出的界面配置clangd，指定clangd可执行程序的路径  ![在这里插入图片描述](/assets/csdn/images/7047f65718f5451b171dabc0.png)
9. 创建c++工程，以generic text editor方式打开一个cpp文件  ![在这里插入图片描述](/assets/csdn/images/c92ac9fa7ff99999d2e0f044.png)
10. 在编辑器使用clangd进行代码提示  打开之后可以看到iostream有报错，这可能是因为mingw的版本问题，这会导致std相关的代码提示出现异常，但不影响其他类库。因此此处我们引入vector头文件和string头文件。如下图所示，vector类的代码提示是正常可用的，其它代码也没有出现解析错误，代码高亮也是正常的。![在这里插入图片描述](/assets/csdn/images/d37a942252d0b664c565691d.png)
