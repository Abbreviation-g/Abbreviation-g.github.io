---
id: "csdn-162971481"
title: "go-zero中集成gorm实现增删改查"
date: "2026-07-17"
createdAt: "2026-07-17"
category: "golang"
tags: ["golang","gozero","gorm"]
excerpt: "gozero结合gorm"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162971481"
---

# go-zero中集成gorm实现增删改查
参考链接
 [goctl api go](https://go-zero.dev/zh-cn/reference/cli-guide/api/#go)
 [GORM Guides](https://gorm.io/docs/)

## 1.创建一个

zerogorm

项目

### 1.准备好api文件

#### shop.api

```go
syntax = "v1"

type CommonResponse {
	Code    int         `json:"code"`
	Message string      `json:"message"`
	Data    interface{} `json:"data,omitempty"` // omitempty表示可以data返回也可以不返回
	Success bool        `json:"success"`
}

import "./api/user.api"
```

#### api/user.api

```go
syntax = "v1"

type (
	UserRequest {
		Id int `form:"id"` //get delete传值
	}
	AddUserRequest {
		Username string `form:"username"`
		Email    string `form:"email"`
		Age      int    `form:"age"`
	}
	UpdateUserRequest {
		Id       int    `form:"id"`
		Username string `form:"username,optional"`
		Email    string `form:"email,optional"`
		Age      int    `form:"age,optional"`
	}
)

@server (
	group:  user // 代表当前service代码块下的路由生成代码时都会被放到focus目录下
	prefix: /api/user // 前缀
)
service shop-api {
	// http://localhost:8888/api/user
	@handler GetUser
	get / returns (CommonResponse)

	// http://localhost:8888/api/user/oneUser?id=1
	@handler GetUserById
	get /oneUser (UserRequest) returns (CommonResponse)

	@handler AddUser
	post /addUser (AddUserRequest) returns (CommonResponse)

	@handler UpdateUser
	put /updateUser (UpdateUserRequest) returns (CommonResponse)

	@handler DeleteUser
	delete /deleteUser (UserRequest) returns (CommonResponse)
}
```

### 2.生成代码

```bash
goctl api go --api shop.api --dir .
```

### 3.安装gorm

[gorm doc](https://gorm.io/zh_CN/docs/index.html)

```bash
go get -u gorm.io/gorm
go get -u gorm.io/driver/mysql
go mod tidy
```

### 4.配置mysql连接

#### 修改etc\shop-api.yaml

在`etc\shop-api.yaml`中增加mysql连接的配置

```yaml
Name: shop-api
Host: 0.0.0.0
Port: 8888
# mysql连接
MySQL:
  DataSource: root:password@tcp(127.0.0.1:3306)/gozero?charset=utf8mb4&parseTime=True&loc=Local
```

#### 修改internal\config\config.go

`config.go`接收自定义的Mysql.DataSource

```go
package config

import "github.com/zeromicro/go-zero/rest"

type Config struct {
	rest.RestConf
	// 接收自定义的Mysql.DataSource
	Mysql struct {
		DataSource string
	}
}
```

#### 修改internal\svc\servicecontext.go

`internal\svc\servicecontext.go`中开启数据库连接，并且将数据库连接放入上下文

```go
package svc

import (
	"zerogorm/internal/config"

	"github.com/zeromicro/go-zero/core/logx"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

type ServiceContext struct {
	Config config.Config
	// 数据库连接
	DB     *gorm.DB
}

func NewServiceContext(c config.Config) *ServiceContext {
	// 开启数据库连接
	dbClient, err := gorm.Open(mysql.Open(c.Mysql.DataSource), &gorm.Config{})
	if err != nil {
		logx.Error("连接数据库失败", err)
		panic(err)
	}
	// 数据库连接放入上下文
	return &ServiceContext{
		Config: c,
		DB:     dbClient,
	}
}
```

### 5.使用数据库连接

#### 增加一个自定义类

models\gorm\user.go

```go
package gorm

type User struct {
	Id       int    `json:"id"`
	Username string `json:"username"`
	Email    string `json:"email"`
	Age      int    `json:"age"`
}

// 配置操作数据库的表
func (User) TableName() string {
	return "user"
}
```

#### 修改internal\logic\user\adduserlogic.go

```go
func (l *AddUserLogic) AddUser(req *types.AddUserRequest) (resp *types.CommonResponse, err error) {
	user := gorm.User{
		Username: req.Username,
		Age:      req.Age,
		Email:    req.Email,
	}
	err = l.svcCtx.DB.Create(&user).Error
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Success: false,
			Message: err.Error(),
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Success: true,
			Message: "添加成功",
		}, nil
	}
}
```

#### 修改internal\logic\user\deleteuserlogic.go

```go
func (l *DeleteUserLogic) DeleteUser(req *types.UserRequest) (resp *types.CommonResponse, err error) {
	id := req.Id
	user := gorm.User{}

	err = l.svcCtx.DB.Where("id=?", id).Delete(user).Error
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Success: false,
			Message: err.Error(),
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Success: true,
			Message: "删除成功",
		}, nil
	}
}
```

#### 修改internal\logic\user\getuserbyidlogic.go

```go
func (l *GetUserByIdLogic) GetUserById(req *types.UserRequest) (resp *types.CommonResponse, err error) {
	id := req.Id
	user := gorm.User{}
	err = l.svcCtx.DB.Where("id=?", id).First(&user).Error
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Success: false,
			Message: err.Error(),
		}, nil
	}
	return &types.CommonResponse{
		Code:    200,
		Success: true,
		Data:    user,
		Message: "查询成功",
	}, nil
}
```

#### 修改internal\logic\user\getuserlogic.go

```go
func (l *GetUserLogic) GetUser() (resp *types.CommonResponse, err error) {
	// 获取所有数据
	user := []gorm.User{}
	l.svcCtx.DB.Find(&user)
	return &types.CommonResponse{
		Code:    200,
		Message: "查询成功",
		Success: true,
		Data:    user,
	}, nil
}
```

#### 修改internal\logic\user\updateuserlogic.go

```go
func (l *UpdateUserLogic) UpdateUser(req *types.UpdateUserRequest) (resp *types.CommonResponse, err error) {
	user := gorm.User{
		Id:       req.Id,
		Username: req.Username,
		Age:      req.Age,
		Email:    req.Email,
	}
	// 1.更新所有字段使用save
	// err = l.svcCtx.DB.Save(&user).Error
	// 2.更新部分数据使用updates
	err = l.svcCtx.DB.Where("id=?", req.Id).Updates(&user).Error
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Success: false,
			Message: err.Error(),
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Success: true,
			Message: "修改成功",
		}, nil
	}
}
```

## 2.启动项目

### fresh运行启动

```bash
fresh
```

### go run运行启动

```bash
go run shop.go -f etc/shop-api.yaml
```

### 编译后运行启动

```bash
go build .
.\zerogorm.exe
```

### 调试启动

.vscode\launch.json

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Launch shop.go",
            "type": "go",
            "request": "launch",
            "mode": "auto",
            "program": "${workspaceFolder}/shop.go",
            "args": ["-f", "etc/shop-api.yaml"]
        }
    ]
}
```

## 3.测试项目

### 测试查询

```bash
curl --location 'http://localhost:8888/api/user'
```

```bash
curl --location 'http://localhost:8888/api/user/oneUser?id=1'
```

### 测试新增

```bash
curl --location 'http://localhost:8888/api/user/addUser' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'username=titlex' \
--data-urlencode 'age=22' \
--data-urlencode 'email=1'
```

### 测试修改

```bash
curl --location --request PUT 'http://localhost:8888/api/user/updateUser' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'username=77' \
--data-urlencode 'age=77' \
--data-urlencode 'email=77' \
--data-urlencode 'id=6'
```

### 测试删除

```bash
curl --location --request DELETE 'http://localhost:8888/api/user/deleteUser?id=4'
```
