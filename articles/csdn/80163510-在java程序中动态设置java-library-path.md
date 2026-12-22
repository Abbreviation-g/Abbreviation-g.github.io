---
id: "csdn-80163510"
title: "在java程序中动态设置java.library.path"
date: "2018-05-02"
createdAt: "2018-05-02"
category: "Java"
tags: ["Java"]
excerpt: "public static void addLibraryDir(String libraryPath) throws IOException { try { Field field = ClassLoader.class.getDeclaredField(\"usr_paths\"); field.setAccessible..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/80163510"
---

# 在java程序中动态设置java.library.path
```html
public static void addLibraryDir(String libraryPath) throws IOException {  
        try {  
            Field field = ClassLoader.class.getDeclaredField("usr_paths");  
            field.setAccessible(true);  
            String[] paths = (String[]) field.get(null);  
            for (int i = 0; i < paths.length; i++) {  
                if (libraryPath.equals(paths[i])) {  
                    return;  
                }  
            }  
  
            String[] tmp = new String[paths.length + 1];  
            System.arraycopy(paths, 0, tmp, 0, paths.length);  
            tmp[paths.length] = libraryPath;  
            field.set(null, tmp);  
        } catch (IllegalAccessException e) {  
            throw new IOException(  
                    "Failedto get permissions to set library path");  
        } catch (NoSuchFieldException e) {  
            throw new IOException(  
                    "Failedto get field handle to set library path");  
        }  
    }  
```

转载自https://blog.csdn.net/sinianliushui/article/details/68061035
