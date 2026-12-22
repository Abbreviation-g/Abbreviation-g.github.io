---
id: "csdn-85121371"
title: "SpringBoot URL 忽略大小写"
date: "2018-12-20"
createdAt: "2018-12-20"
category: "SpringBoot"
tags: ["SpringBoot"]
excerpt: "import org.springframework.context.annotation.Configuration;import org.springframework.util.AntPathMatcher;import org.springframework.web.servlet.config.annotation.PathMatchConfigurer;import org.s..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/85121371"
---

# SpringBoot URL 忽略大小写
```
import org.springframework.context.annotation.Configuration;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.servlet.config.annotation.PathMatchConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurationSupport;

@Configuration
public class SpringWebConfig extends WebMvcConfigurationSupport {

    @Override
    public void configurePathMatch(PathMatchConfigurer configurer) {
        AntPathMatcher pathMatcher = new AntPathMatcher();
        pathMatcher.setCaseSensitive(false);
        configurer.setPathMatcher(pathMatcher);
    }

}
```
