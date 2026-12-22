---
id: "csdn-86692412"
title: "Mybatis动态sql，比较datetime类型大小及大于小于号转义"
date: "2019-01-29"
createdAt: "2019-01-29"
category: "Mybatis"
tags: ["Mybatis","Mysql"]
excerpt: "<select id=\"fuzzySearchUserid\" parameterType=\"String\" resultType=\"com.joshvm.commons.bean.mysql.User\"> SELECT * FROM user <where> <if test=\"username!=null\"> user..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/86692412"
---

# Mybatis动态sql，比较datetime类型大小及大于小于号转义
```java
	<select id="fuzzySearchUserid" parameterType="String"
		resultType="com.commons.bean.mysql.User">
		SELECT
		*
		FROM
		user
		<where>
			<if test="username!=null">
				username LIKE '%${username}%'
			</if>
			<if test="nickname!=null">
				AND nickname LIKE '%${nickname}%'
			</if>
			<if test="email!=null">
				AND email LIKE '%${email}%'
			</if>
			<if test="state!=null">
				AND state = ${state}
			</if>
			<if test="createTimeBetween!=null">
				AND UNIX_TIMESTAMP(create_time) &gt;= ${createTimeBetween}
			</if>
			<if test="createTimeTo!=null">
				AND UNIX_TIMESTAMP(create_time) &lt;= ${createTimeTo}
			</if>
		</where>
	</select>
```
