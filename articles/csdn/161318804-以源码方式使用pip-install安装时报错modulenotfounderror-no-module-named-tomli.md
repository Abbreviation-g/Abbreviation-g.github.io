---
id: "csdn-161318804"
title: "以源码方式使用pip install安装时报错ModuleNotFoundError: No module named ‘tomli‘"
date: "2026-05-22"
createdAt: "2026-05-22"
category: "Python"
tags: ["pip","python","android"]
excerpt: "但 pyproject.toml 的 [build-system].requires 里只有 setuptools 和 wheel。所以 pip install . --user 的隔离构建环境中没有 tomli，导致失败。将 tomli 添加到 [build-system].requires。现在构建时会先安装 tomli，setup.py 就能正常运行。setup.py 在执行时直接 import tomli。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/161318804"
---

# 以源码方式使用pip install安装时报错ModuleNotFoundError: No module named ‘tomli‘
报错信息如下

```python
Processing /root/temp/source/tt-smi
  Installing build dependencies ... done
  Getting requirements to build wheel ... error
  error: subprocess-exited-with-error

  × Getting requirements to build wheel did not run successfully.
  │ exit code: 1
  ╰─> [16 lines of output]
      Traceback (most recent call last):
        File "/usr/lib/python3/dist-packages/pip/_vendor/pep517/in_process/_in_process.py", line 363, in <module>
          main()
        File "/usr/lib/python3/dist-packages/pip/_vendor/pep517/in_process/_in_process.py", line 345, in main
          json_out['return_val'] = hook(**hook_input['kwargs'])
        File "/usr/lib/python3/dist-packages/pip/_vendor/pep517/in_process/_in_process.py", line 130, in get_requires_for_build_wheel
          return hook(config_settings)
        File "/usr/lib/python3/dist-packages/setuptools/build_meta.py", line 162, in get_requires_for_build_wheel
          return self._get_build_requires(
        File "/usr/lib/python3/dist-packages/setuptools/build_meta.py", line 143, in _get_build_requires
          self.run_setup()
        File "/usr/lib/python3/dist-packages/setuptools/build_meta.py", line 158, in run_setup
          exec(compile(code, __file__, 'exec'), locals())
        File "setup.py", line 8, in <module>
          import tomli
      ModuleNotFoundError: No module named 'tomli'
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
error: subprocess-exited-with-error

× Getting requirements to build wheel did not run successfully.
│ exit code: 1
╰─> See above for output.

note: This error originates from a subprocess, and is likely not a problem with pip.
```

原因分析:
 setup.py 在执行时直接 import tomli
 但 pyproject.toml 的 [build-system].requires 里只有 setuptools 和 wheel
 所以 pip install . --user 的隔离构建环境中没有 tomli，导致失败
 将 tomli 添加到 [build-system].requires
 ![在这里插入图片描述](/assets/csdn/images/6e7a700c26ebaa8511143330.png)

现在构建时会先安装 tomli，setup.py 就能正常运行。
 再次安装

```bash
pip install --editable . --user --force-reinstall
```
