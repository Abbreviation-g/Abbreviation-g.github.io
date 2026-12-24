---
id: "csdn-162427438"
title: "使用源码方式安装ttnn-visiualizer，并使用tt-transformers生成report，再导入到tt-visiualizer"
date: "2026-06-29"
createdAt: "2026-06-29"
category: "Tenstorrent"
tags: ["tenstorrent"]
excerpt: "参考链接。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162427438"
---

# 使用源码方式安装ttnn-visiualizer，并使用tt-transformers生成report，再导入到tt-visiualizer
参考链接
 [ttnn-visiualizer Running from source](https://github.com/tenstorrent/ttnn-visualizer/blob/dev/docs/src/running-from-source.md)
 [ttnn-visiualizer Generating the Memory Report](https://docs.tenstorrent.com/tt-metal/latest/ttnn/ttnn/tutorials/tutorials/ttnn_visualizer.html#generating-the-memory-report)
 [ttnn-visiualizer Generating Performance Reports](https://docs.tenstorrent.com/tt-metal/latest/ttnn/ttnn/tutorials/tutorials/ttnn_visualizer.html#generating-the-memory-report)
 [TT-Transformers Run the Demo](https://github.com/tenstorrent/tt-metal/blob/main/models/tt_transformers/README.md#run-the-demo)

## 1.使用源码安装并运行ttnn-visiualizer(方法一)

参考文档 [ttnn-visiualizer Running from source](https://github.com/tenstorrent/ttnn-visualizer/blob/dev/docs/src/running-from-source.md)

### 1. 下载源码

```bash
git clone https://github.com/tenstorrent/ttnn-visualizer.git
cd ttnn-visualizer
```

### 2. 运行后端

- 使用uv安装依赖(可选)

```bash
uv sync
```

- 启动服务器

```bash
pnpm run flask:start
```

### 3. 运行前端

- 安装依赖(可选)

```bash
nvm use
pnpm install
```

- 运行前端

```bash
pnpm run dev --host 0.0.0.0
```

运行前端后，终端会显示该怎么访问ttnn-visiualizer
 例如下图，在本地打开浏览器输入http://localhost:5173/ 即可访问
 ![在这里插入图片描述](/assets/csdn/images/3bd1754071e4c00af077e0e0.png)

### 4. 在windows上访问

由于ttnn-visiualizer是运行在linux服务器上，一般没有GUI，也没有浏览器

- 打开方式见上图Network:后面的地址  然后使用windows的浏览器打开该地址。如下图所示，菜单栏的按钮都是灰色不可点击的，这是因为我们还没有导入report，完成下面步骤，即可点击菜单查看图形化的report了。 ![在这里插入图片描述](/assets/csdn/images/290c94d2e58fc1c8652acb79.png)

### 5.导入ttnn-visiualizer提供的demo report

在ttnn-visiualizer的demo-reports文件夹内提供了三个demo report，下载后解压，然后再使用Local folder导入。
 导入成功后可以看到菜单栏可以点击了，说明ttnn-visualizer运行成功。
 ![在这里插入图片描述](/assets/csdn/images/28a0ab1160273cba91aabec1.png)

## 2.pip安装ttnn-visualizer并运行(方法二)

参考文档 Installing from PyPI

### 1.安装

先启动一个python的虚拟环境

```bash
pip install ttnn-visualizer
```

### 2.启动

```bash
ttnn-visualizer --host 0.0.0.0 --port 8001
```

## 3.导入到vscode，以源码调试方式运行ttnn-visualizer(方法三)

### 1.使用vscode打开远程项目ttnn-visualizer

### 2.配置launch.json

创建.vscode/launch.json，文件内容如下

```json
{
    // Use IntelliSense to learn about possible attributes.
    // Hover to view descriptions of existing attributes.
    // For more information, visit: https://go.microsoft.com/fwlink/?linkid=830387
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Python Debugger: Flask",
            "type": "debugpy",
            "request": "launch",
            "module": "flask",
            "cwd": "${workspaceFolder}",
            "env": {
                "FLASK_APP": "ttnn_visualizer.app:create_app()",
                "FLASK_DEBUG": "1",
                "PYTHONPATH": "backend",
                "USE_WEBSOCKETS": "False"
            },
            "args": [
                "run",
                "--no-debugger",
                "--no-reload",
                "-h",
                "localhost",
                "-p",
                "8000"
            ],
            "jinja": true,
            "autoStartBrowser": false
        },
        {
            "name": "Debug Frontend (Vite + Chrome)",
            "type": "chrome",
            "request": "launch",
            //"preLaunchTask": "Start Vite Dev Server",
            "url": "http://localhost:5173",
            "webRoot": "${workspaceFolder}/src",
            "sourceMapPathOverrides": {
                "webpack:///./src/*": "${webRoot}/*",
                "webpack:///src/*": "${webRoot}/*",
                "webpack:///*": "${workspaceFolder}/*"
            }
        }
    ],
    "compounds": [
        {
            "name": "Debug Full Stack (Flask + Vite + Chrome)",
            "configurations": [
                "Python Debugger: Flask",
                "Debug Frontend (Vite + Chrome)"
            ]
        }
    ]
}
```

launch.json配置了两个launch。

- 第一个是Python Debugger: Flask，这个launch是用于启动后端的，等价于在终端执行  python -m flask run --no-debugger --no-reload -h localhost -p 8000
- 第二个是Debug Frontend (Vite + Chrome)，这个launch是用于在前端启动后attach前端进程到源码上便于调试，然后再使用chrome浏览器http://localhost:5173。并不是实际启动前端，attach之前必须保证前端进程已经启动。  注意到Debug Frontend (Vite + Chrome)配置了preLaunchTask，这个preLaunchTask对应了后面配置的tasks.json,用处是再Debug Frontend (Vite + Chrome)之前启动前端，这个配置可以按需使用。

### 3.配置tasks.json

创建.vscode/tasks.json

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Start Vite Dev Server",
            "type": "shell",
            "command": "~/.nvm/versions/node/v24.15.0/bin/pnpm",
            "args": ["dev"],
            "options": {
                "cwd": "${workspaceFolder}",
                "env": {
                    "no_proxy": "*",
                    "http_proxy": "",
                    "https_proxy": "",
                    "PATH": "~/.nvm/versions/node/v24.15.0/bin:${env:PATH}"
                }
            },
            "isBackground": true,
            "problemMatcher": {
                "pattern": {
                    "regexp": "."
                },
                "background": {
                    "activeOnStart": true,
                    "beginsPattern": "Local:",
                    "endsPattern": "."
                }
            }
        }
    ]
}
```

“Start Vite Dev Server” 这个 task 的作用是启动 Vite 前端开发服务器。逐项解释：

- “type”: “shell” — 以 shell 命令方式执行。
- “command”: “…/pnpm” + “args”: [“dev”] — 执行 pnpm dev，即启动 Vite 开发服务器（热更新）。
- “options”: { “cwd”: “${workspaceFolder}” } — 在项目根目录执行。
- “options”: { “env”: {…} } — 设置环境变量：
  - no_proxy=“*”、http_proxy=“”、https_proxy=“” — 禁用代理，避免请求被代理拦截。
  - PATH 中优先使用 nvm 下的 Node 24.15，确保使用正确的 Node 版本。
- “isBackground”: true — 标记为后台任务（长期运行，不会阻塞 VS Code）。
- “problemMatcher” — 告诉 VS Code 如何判断任务已启动成功：
  - “beginsPattern”: “Local:” — 当终端输出中出现 Local:（Vite 启动后打印的本地地址如 http://localhost:5173）时，任务就算启动完毕。
  - “background”: { “activeOnStart”: true } — 任务一启动就立即激活 problem matcher 监听。  总结：这是一个后台 shell 任务，用于在项目根目录执行 pnpm dev，启动 Vite 开发服务器。它是 Debug Frontend (Vite + Chrome) launch 配置的 preLaunchTask 前置依赖——调试前端之前必须先跑这个任务把 Vite 服务器拉起来。

### 4.启动后端

启动Python Debugger: Flask这个launch
 ![在这里插入图片描述](/assets/csdn/images/195fa1aed32e14fa0a23ccc8.png)

启动成功后可以看到Terminal输出如下
 ![在这里插入图片描述](/assets/csdn/images/c8ee731c14083156d9766658.png)

### 5.启动前端

1. 先启动task: Start Vite Dev Server ![在这里插入图片描述](/assets/csdn/images/be29494430df08b8e467c97f.png) ![[图片]](https://i-blog.csdnimg.cn/direct/6904752c250d493da0c329e31a58f4f4.png)  启动成功后Terminal会输出如下日志 ![在这里插入图片描述](/assets/csdn/images/c25b7e1f717a324d111969c5.png)

为了验证前端是否是以源码方式启动的，我修改了ttnn-visualizer主页左上角的标志为公司的标志

### 6.attach前端到源码

启动Debug Frontend (Vite + Chrome)这个launch
 ![在这里插入图片描述](/assets/csdn/images/6eb86765cbbde136421db418.png)

启动成功后，可以看到chrome浏览器打开了http://localhost:5173/
 7.断点调试
 两个launch和一个task按照顺序启动后，可以看到RUN AND DEBUG窗口如下
 ![在这里插入图片描述](/assets/csdn/images/658eba80902c155a64c10781.png)

CALL STACK对应着后端和前端两个进程
 BREAKPOINTS是我在源码中打的断点, *.py是后端的断点, *.tsx是前端的断点。
 例如，我在src/routes/Home.tsx的home方法打了一个断点，当我点击左上角图标时就会进入断点
 ![在这里插入图片描述](/assets/csdn/images/0ab5f36a9b06eb5fa1d0dd9f.png)
 ![在这里插入图片描述](/assets/csdn/images/2807a977de8e2001a7684006.png)

## 4.运行simple_text_demo.py生成report

### 1.生成report的前提条件

1. 安装tt-metal，安装方式见我的另一篇博客 从源码安装tt-metal
2. 参见tt_transformers文档的Choose your Model章节，选择一个可访问的model。 参考文档: Choose your Model  此处我选择 TinyLlama-1.1B-Chat-v1.0 ，因为TinyLlama-1.1B-Chat-v1.0免登录。

```bash
# 由于model.safetensors是个大文件，git不支持下载，因此需要安装git的扩展包，当然也可以不下载git-xet，手动下载model.safetensors文件也可
winget install git-xet
git clone git@hf.co:TinyLlama/TinyLlama-1.1B-Chat-v1.0
```

此处我把TinyLlama下载到了~/source/TinyLlama-1.1B-Chat-v1.0文件夹

### 2.生成memory report

参考文档 [ttnn-visiualizer Generating the Memory Report](https://docs.tenstorrent.com/tt-metal/latest/ttnn/ttnn/tutorials/tutorials/ttnn_visualizer.html#generating-the-memory-report)

- 启动虚拟环境

```bash
cd tt-metal
source python_env/bin/activate
```

- 设置环境变量

```bash
export TTNN_CONFIG_OVERRIDES='{
    "enable_fast_runtime_mode": false,
    "enable_logging": true,
    "report_name": "YOUR REPORT NAME",
    "enable_detailed_buffer_report": true,
    "enable_detailed_tensor_report": false,
    "enable_graph_report": true,
    "enable_graph_python_stack_traces": true,
    "enable_comparison_mode": false
}'
export HF_MODEL="~/source/TinyLlama-1.1B-Chat-v1.0"
export TT_VISIBLE_DEVICES="20,21"
export TT_INSTALL_DIR=~/source/stc-metal/install
export LD_LIBRARY_PATH=$TT_INSTALL_DIR/lib
```

- 运行simple_text_demo.py

```bash
pytest models/tt_transformers/demo/simple_text_demo.py -k "batch-1" -v
```

- 查看报告  报告会自动生成到 generated/ttnn/reports/{date}/。

### 3.生成performance report

参考文档 [ttnn-visiualizer Generating Performance Reports](https://docs.tenstorrent.com/tt-metal/latest/ttnn/ttnn/tutorials/tutorials/ttnn_visualizer.html#generating-the-memory-report)

1. 启动虚拟环境

```bash
cd tt-metal
source python_env/bin/activate
```

2. 环境变量

```bash
export TT_INSTALL_DIR=~/source/stc-metal/install
export LD_LIBRARY_PATH=$TT_INSTALL_DIR/lib
export HF_MODEL="~/source/TinyLlama-1.1B-Chat-v1.0"
export TT_VISIBLE_DEVICES="20,21" 
export MESH_DEVICE=N150
```

3. 通过 tracy 运行 pytest  注意这条命令生成的report体积巨大，大约大于3gb

```bash
python -m tracy -p -r -v -m pytest models/tt_transformers/demo/simple_text_demo.py -k "batch-1" -v
```

4. 或者增加参数，限制生成的report大小  这条命令生成的report只有十几mb

```bash
python -m tracy -p -r -v  \
--check-exit-code \
--op-support-count=2000 \
-m pytest models/tt_transformers/demo/simple_text_demo.py \
-k "'device-perf and performance'" -v \
--num_layers 2 \
--max_generated_tokens 2 \
--max_seq_len 1024 \
--mode prefill \
--batch_size 1 \
--data_parallel 1
```

分解如下：
 python -m tracy
 启动 Tracy profiler wrapper，而不是直接跑 pytest。

- -p  只 profile 已经标记/启用的 Tracy zones，减少无关 Python profiling 数据。
- -r  运行结束后生成 ops performance report。成功后一般会生成到：  generated/profiler/reports//
- -v  Tracy 输出更多日志，方便看 report 路径和错误。
- –check-exit-code  如果 pytest 子进程失败，就立刻让 Tracy 报错退出，不继续假装 post-process。这个很重要，否则你可能只看到 No device logs found，看不到真正失败原因。
- –op-support-count=2000  设置 profiler 最多支持记录约 2000 个 device programs/ops。默认可能不够，大模型/长序列会溢出；但设太大 report 会膨胀。这里 2000 是偏小、适合小报告的值。
- -m pytest  告诉 Tracy：要 profile 的目标是 Python module pytest。也就是等价于在 Tracy 里面跑 pytest。  models/tt_transformers/demo/simple_text_demo.py  pytest 要运行的测试文件。
- -k “‘device-perf and performance’”  pytest 的筛选表达式，只跑 test id 同时包含 device-perf 和 performance 的 case。  这里双层引号是为了防止 Tracy wrapper 把 and 当成普通命令参数。
- -v  这是传给 pytest 的 verbose，不是 Tracy 的 -v。会打印更详细的测试名和执行信息。
- –num_layers 2  只跑 2 层 transformer，而不是完整 TinyLlama 全层。大幅减少 ops 数和 report 大小。
- –max_generated_tokens 2  最多生成 2 个 token。对于 prefill 模式基本只是保持参数完整，不做长 decode。
- –max_seq_len 1024  最大上下文长度设为 1024，避免长上下文造成大量 profiler 数据。
- –mode prefill  只跑 prefill 阶段，不跑完整 decode loop。比 full 小很多。
- –batch_size 1  单用户 batch，最小 batch。
- –data_parallel 1  不做 data parallel，只跑一个 DP group，减少设备/子图数量。
- 简短说：这是一条“尽量小”的 performance report 生成命令，用 1 batch、2 层、prefill-only 来避免 simple_text_demo.py 默认完整 LLM demo 生成几 GB 的 report。

5. 报告会自动生成到 generated/profiler/reports/{date}/

### 4.问题解决

1. 假如在运行pytest结束后，报出以下错误。Appending device data阶段报错Device data missing: Op 1135616 not present in cpp_device_perf_report.csv for device 0 ![在这里插入图片描述](/assets/csdn/images/8bc85eba348bcb27dcac30ae.png)

说明日志太大缓存太小，无法收集日志，可以在运行前增加以下两个环境变量

```bash
export TT_METAL_PROFILER_PROGRAM_SUPPORT_COUNT=10000
export TT_METAL_DEVICE_PROFILER_BUFFER_SIZE_MB=64
```

2. ETH core heartbeat check failed on device

```bash
=
__________________________________________________________ ERROR collecting models/tt_transformers/demo/simple_text_demo.py __________________________________________________________
models/tt_transformers/demo/simple_text_demo.py:834: in <module>
    }.get(os.environ.get("MESH_DEVICE"), get_default_mesh_device_param())
models/tt_transformers/demo/simple_text_demo.py:226: in get_default_mesh_device_param
    if ttnn.using_distributed_env():
E   RuntimeError: ETH core heartbeat check failed on device ASIC ID: 375263551296648263, ETH core e8-0 (NOC0), post code: 2040000
```

原因是ETH 心跳错误（post code: 2040000）说明该卡上的以太网核心物理上不响应。ttnn.using_distributed_env() 尝试发现多卡拓扑时触发了这个问题。
 因此可以通过重置卡的方式来解决

```bash
tt-smi -r 20,21
```

## 5.导入report到ttnn-visualizer

由于我使用的是windows的浏览器访问呢linux服务端的方式打开ttnn-visualizer的，因此，我使用Remote Sync的方式打开report并导入。
 在此之前要将windows的公钥添加到linux的ssh配置中，添加方式见我的另一篇博客[将本地ssh公钥添加到远程，以便无密登录ssh](https://blog.csdn.net/ASDQWE09876/article/details/162029082)

### 1. 配置remote connection

- 点击Add new connection  ![在这里插入图片描述](/assets/csdn/images/690508dcb8abac24a2be1bd6.png)
- 输入ssh的host port username，如果已经添加本地公钥到linux服务器上，则SSH identity file可以不填，再填入Memory report folder path以及Performance report folder path，确定填写完整后点击 Run tests，等待测试通过，点击Add connection  ![在这里插入图片描述](/assets/csdn/images/f7b34d64f4efce6e871bc3c7.png)

### 2. 选择report

选择memory report
 选择performance report
 ![在这里插入图片描述](/assets/csdn/images/9691c57d61fbafde0bfd7709.png)

选好之后可以看到右侧出现两个绿色标志

### 3. 查看report

导入report成功后，可以看到菜单栏的所有按钮都可点击，说明导入成功，点击相应菜单即可查看report。
 ![在这里插入图片描述](/assets/csdn/images/0f4fbf7690640d51512a6c45.png)
