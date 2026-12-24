---
id: "csdn-161226286"
title: "将python项目打包成pip模块时解决pip install报错UnicodeDecodeError: ‘gbk‘ codec can‘t decode byte 0x8e ..."
date: "2026-05-19"
createdAt: "2026-05-19"
category: "Python"
tags: ["python","pip","开发语言"]
excerpt: "用 Path.read_text(encoding=“utf-8”) 读取 README。setup.py有如下代码。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/161226286"
---

# 将python项目打包成pip模块时解决pip install报错UnicodeDecodeError: ‘gbk‘ codec can‘t decode byte 0x8e ...
## 报错信息如下

```python
(my_venv) C:\source\learning_python\pip_package>pip install -e .
Obtaining file:///C:/source/learning_python/pip_package
  Installing build dependencies ... done
  Checking if build backend supports build_editable ... done
  Getting requirements to build editable ... error
  error: subprocess-exited-with-error

  × Getting requirements to build editable did not run successfully.
  │ exit code: 1
  ╰─> [23 lines of output]
      Traceback (most recent call last):
        File "C:\source\learning_python\pip_package\my_venv\Lib\site-packages\pip\_vendor\pyproject_hooks\_in_process\_in_process.py", line 353, in <module>        
          main()
        File "C:\source\learning_python\pip_package\my_venv\Lib\site-packages\pip\_vendor\pyproject_hooks\_in_process\_in_process.py", line 335, in main
          json_out['return_val'] = hook(**hook_input['kwargs'])
                                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        File "C:\source\learning_python\pip_package\my_venv\Lib\site-packages\pip\_vendor\pyproject_hooks\_in_process\_in_process.py", line 132, in get_requires_for_build_editable
          return hook(config_settings)
                 ^^^^^^^^^^^^^^^^^^^^^
        File "C:\Users\enjing.guo\AppData\Local\Temp\pip-build-env-9nqed278\overlay\Lib\site-packages\setuptools\build_meta.py", line 481, in get_requires_for_build_editable
          return self.get_requires_for_build_wheel(config_settings)
                 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        File "C:\Users\enjing.guo\AppData\Local\Temp\pip-build-env-9nqed278\overlay\Lib\site-packages\setuptools\build_meta.py", line 333, in get_requires_for_build_wheel
          return self._get_build_requires(config_settings, requirements=[])
                 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        File "C:\Users\enjing.guo\AppData\Local\Temp\pip-build-env-9nqed278\overlay\Lib\site-packages\setuptools\build_meta.py", line 301, in _get_build_requires   
          self.run_setup()
        File "C:\Users\enjing.guo\AppData\Local\Temp\pip-build-env-9nqed278\overlay\Lib\site-packages\setuptools\build_meta.py", line 520, in run_setup
          super().run_setup(setup_script=setup_script)
        File "C:\Users\enjing.guo\AppData\Local\Temp\pip-build-env-9nqed278\overlay\Lib\site-packages\setuptools\build_meta.py", line 317, in run_setup
          exec(code, locals())
        File "<string>", line 16, in <module>
      UnicodeDecodeError: 'gbk' codec can't decode byte 0x8e in position 35: illegal multibyte sequence
      [end of output]
```

## 原因

setup.py有如下代码

```bash
long_description=open('README.md').read()
```

在 Windows 上，open() 默认使用 GBK，而 README.md 是 UTF-8（含中文），因此出现：
 UnicodeDecodeError: ‘gbk’ codec can’t decode byte 0x8e …

## 修复方法

用 Path.read_text(encoding=“utf-8”) 读取 README。

```bash
ROOT = Path(__file__).parent
README = (ROOT / "README.md").read_text(encoding="utf-8")
```
