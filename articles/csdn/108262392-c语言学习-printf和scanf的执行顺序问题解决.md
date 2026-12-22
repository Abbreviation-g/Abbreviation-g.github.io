---
id: "csdn-108262392"
title: "C语言学习-printf和scanf的执行顺序问题解决"
date: "2020-08-27"
createdAt: "2020-08-27"
category: "c语言"
tags: ["c语言"]
excerpt: "#include <stdio.h>#include <stdlib.h>int main(void) { int dogs ; printf(\"How many dog do you have?\\n\"); scanf(\"%d\", &dogs); printf(\"So you have %d dogs. \" , dogs); return EXIT_SUCCESS;}期待执行顺序是，先输出\"How many dog do you have?\\n\"，."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/108262392"
---

# C语言学习-printf和scanf的执行顺序问题解决
```cpp
#include <stdio.h>
#include <stdlib.h>

int main(void) {
	int dogs ;
	printf("How many dog do you have?\n");

	scanf("%d", &dogs);
	printf("So you have %d dogs. " , dogs);

	return EXIT_SUCCESS;
}
```

期待执行顺序是，先输出"How many dog do you have?\n"，然后等待用户输入。

然而实际执行结果却是![](/assets/csdn/images/a94808bfecfd74abe77005b0.png)

解决方法是刷新缓冲区，在printf语句之后scanf语句之前加入刷新缓冲的代码 fflush(stdout);

改正后的代码和执行结果如下

```cpp
#include <stdio.h>
#include <stdlib.h>

int main(void) {
	int dogs ;
	printf("How many dog do you have?\n");
	fflush(stdout);
	scanf("%d", &dogs);
	printf("So you have %d dogs. " , dogs);

	return EXIT_SUCCESS;
}
```

![](/assets/csdn/images/e5a0800fb1706a0b6768f5d8.png)
