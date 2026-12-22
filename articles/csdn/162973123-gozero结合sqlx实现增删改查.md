---
id: "csdn-162973123"
title: "gozero结合sqlx实现增删改查"
date: "2026-07-17"
createdAt: "2026-07-17"
category: "golang"
tags: ["golang","go","gozero","sqlx"]
excerpt: "go-zero 使用 goctl 从 DDL 生成类型安全、零反射的数据访问代码。生成的 model 透明处理连接池、缓存、指标和链路追踪。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/162973123"
---

# gozero结合sqlx实现增删改查
参考链接
 [goctl api go](https://go-zero.dev/zh-cn/reference/cli-guide/api/#go)
 [go-zero MySQL](https://go-zero.dev/zh-cn/guides/database/mysql/)
 [goctl model mysql ddl 指令](https://go-zero.dev/zh-cn/guides/database/mysql/)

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

import "./api/focus.api"
```

#### api/focus.api

```go
syntax = "v1"

type (
	FocusIdPathRequest {
		Id int `path:"id"` //get传值
	}
	// 轮播图
	Focus {
		Id       int    `json:"id"`
		Title    string `json:"title"`
		Pic      string `json:"pic"`
		Link     string `json:"link"`
		Position int    `json:"position"`
	}
	// 增加轮播图的request
	AddFocusRequest {
		Title    string `form:"title"` // post传值
		Pic      string `form:"pic"`
		Link     string `form:"link"`
		Position int    `form:"position"`
	}
	// 修改轮播图
	// omitempty 表示json序列号时可以为空
	// optional 表示接收数据时可以为空
	UpdateFocusRequest {
		Id       int    `form:"id"` // put传值
		Title    string `form:"title,optional"`
		Pic      string `form:"pic,optional"`
		Link     string `form:"link,optional"`
		Position int    `form:"position,optional"`
	}
	// 删除轮播图
	DeleteFocusRequest {
		Id int `form:"id"`
	}
)

@server (
	group:  focus // 代表当前service代码块下的路由生成代码时都会被放到focus目录下
	prefix: /api/focus // 前缀
)
service shop-api {
	// http://localhost:8888/api/focus
	@handler GetFocus
	get / returns (CommonResponse)

	// http://localhost:8888/api/focus/oneFocus/1
	@handler GetFocusById
	get /oneFocus/:id (FocusIdPathRequest) returns (CommonResponse)

	// curl --location 'http://localhost:8888/api/focus/addFocus' \
	// --header 'Content-Type: application/x-www-form-urlencoded' \
	// --data-urlencode 'title=titlex' \
	// --data-urlencode 'pic=imagex' \
	// --data-urlencode 'link=linkx'
	@doc "增加轮播图"
	@handler AddFocus
	post /addFocus (AddFocusRequest) returns (CommonResponse)

	//curl --location --request PUT 'http://localhost:8888/api/focus/updateFocus' \
	// --header 'Content-Type: application/x-www-form-urlencoded' \
	// --data-urlencode 'title=titlex' \
	// --data-urlencode 'pic=imagex' \
	// --data-urlencode 'link=linkx' \
	// --data-urlencode 'id=222222'
	@doc "修改轮播图"
	@handler UpdateFocus
	put /updateFocus (UpdateFocusRequest) returns (CommonResponse)

	// curl --location --request DELETE 'http://localhost:8888/api/focus/deleteFoucs?id=123'
	@doc "删除轮播图"
	@handler DeleteFocus
	delete /deleteFoucs (DeleteFocusRequest) returns (CommonResponse)
}
```

### 2.生成代码

```bash
goctl api go --api shop.api --dir .
```

### 3.根据数据库表生成代码

创建文件夹`model\mysql`

#### model\mysql\focus.sql

```sql
CREATE TABLE `focus` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '名称',
  `pic` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '图片地址',
  `link` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '链接地址',
  `position` bigint NULL DEFAULT 0 COMMENT '排序位置',
  `create_at` timestamp(0) NULL DEFAULT CURRENT_TIMESTAMP(0) COMMENT '创建时间',
  `update_at` timestamp(0) NULL DEFAULT CURRENT_TIMESTAMP(0) ON UPDATE CURRENT_TIMESTAMP(0) COMMENT '更新时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
```

#### 生成代码

```bash
cd .\model\mysql
goctl model mysql ddl --src focus.sql --dir .
go mod tidy
```

goctl model mysql ddl详解,
 参考链接
 [go-zero MySQL](https://go-zero.dev/zh-cn/guides/database/mysql/)
 [goctl model mysql ddl 指令](https://go-zero.dev/zh-cn/guides/database/mysql/)

```bash
goctl model mysql ddl --help
Generate mysql model from ddl

Usage:
  goctl model mysql ddl [flags]

Flags:
      --branch string     The branch of the remote repo, it does work with --remote
  -c, --cache             Generate code with cache [optional]
      --database string   
  -d, --dir string        The target dir
  -h, --help              help for ddl
      --home string       The goctl home path of the template, --home and --remote cannot be set at the same time, if they are, --remote has higher priority
      --idea              For idea plugin [optional]
      --remote string     The remote git repo of the template, --home and --remote cannot be set at the same time, if they are, --remote has higher priority
                          The git repo directory must be consistent with the https://github.com/zeromicro/go-zero-template directory structure
  -s, --src string        The path or path globbing patterns of the ddl
      --style string      The file naming format, see [https://github.com/zeromicro/go-zero/blob/master/tools/goctl/config/readme.md]

Global Flags:
  -i, --ignore-columns strings   Ignore columns while creating or updating rows (default [create_at,created_at,create_time,update_at,updated_at,update_time])
  -p, --prefix string            The cache prefix, effective when --cache is true (default "cache")
      --strict                   Generate model in strict mode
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
	"zerosqlx/internal/config"
	"zerosqlx/model/mysql"

	"github.com/zeromicro/go-zero/core/stores/sqlx"
)

type ServiceContext struct {
	Config       config.Config
	FocusModel   mysql.FocusModel   // 轮播图的模型
}

func NewServiceContext(c config.Config) *ServiceContext {
	// 初始化数据库，和数据库建立连接
	conn := sqlx.NewMysql(c.Mysql.DataSource)
	return &ServiceContext{
		Config:       c,
		FocusModel:   mysql.NewFocusModel(conn),
	}
}
```

### 5.实现增删改查

#### 修改internal\logic\focus\addfocuslogic.go

```go
func (l *AddFocusLogic) AddFocus(req *types.AddFocusRequest) (resp *types.CommonResponse, err error) {
	data := &mysql.Focus{
		Title:    sql.NullString{String: req.Title, Valid: true},
		Pic:      sql.NullString{String: req.Pic, Valid: true},
		Link:     sql.NullString{String: req.Link, Valid: true},
		Position: int64(req.Position),
	}
	_, err = l.svcCtx.FocusModel.Insert(l.ctx, data)
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Message: "添加失败",
			Data:    err.Error(),
			Success: false,
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Message: "添加成功",
			Success: true,
		}, nil
	}
}
```

#### 修改internal\logic\focus\deletefocuslogic.go

```go
func (l *DeleteFocusLogic) DeleteFocus(req *types.DeleteFocusRequest) (resp *types.CommonResponse, err error) {
	id := req.Id
	err = l.svcCtx.FocusModel.Delete(l.ctx, int64(id))

	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Message: "删除失败",
			Data:    err.Error(),
			Success: false,
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Message: "删除成功",
			Success: true,
		}, nil
	}
}
```

#### 修改internal\logic\focus\getfocusbyidlogic.go

```go
func (l *GetFocusByIdLogic) GetFocusById(req *types.FocusIdPathRequest) (resp *types.CommonResponse, err error) {
	// 获取get传值
	id := req.Id
	// 查询数据库
	focus, err := l.svcCtx.FocusModel.FindOne(l.ctx, int64(id))
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Message: err.Error(),
			Success: false,
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Message: "查询成功",
			Success: true,
			Data: types.Focus{
				Id:       int(focus.Id),
				Title:    focus.Title.String,
				Pic:      focus.Pic.String,
				Link:     focus.Link.String,
				Position: int(focus.Position),
			},
		}, nil
	}
}
```

#### 修改internal\logic\focus\getfocuslogic.go

```go
func (l *GetFocusLogic) GetFocus() (resp *types.CommonResponse, err error) {
	// 获取轮播图数据
	focus, err := l.svcCtx.FocusModel.FindAll(l.ctx)
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Message: "查询失败",
			Success: false,
		}, err
	} else {
		var focusResp []*types.Focus
		for _, f := range focus {
			focusResp = append(focusResp, &types.Focus{
				Id:       int(f.Id),
				Title:    string(f.Title.String),
				Pic:      string(f.Pic.String),
				Link:     string(f.Link.String),
				Position: int(f.Position),
			})
		}
		return &types.CommonResponse{
			Code:    200,
			Message: "查询成功",
			Data:    focusResp,
			Success: true,
		}, err
	}
}
```

#### 修改internal\logic\focus\updatefocuslogic.go

```go
func (l *UpdateFocusLogic) UpdateFocus(req *types.UpdateFocusRequest) (resp *types.CommonResponse, err error) {
	// TODO title, pic, link, position可能为空，因此需要判断
	data := &mysql.Focus{
		Id:       int64(req.Id),
		Title:    sql.NullString{String: req.Title, Valid: true},
		Pic:      sql.NullString{String: req.Pic, Valid: true},
		Link:     sql.NullString{String: req.Link, Valid: true},
		Position: int64(req.Position),
	}
	err = l.svcCtx.FocusModel.Update(l.ctx, data)
	if err != nil {
		return &types.CommonResponse{
			Code:    500,
			Message: "修改失败",
			Data:    err.Error(),
			Success: false,
		}, nil
	} else {
		return &types.CommonResponse{
			Code:    200,
			Message: "修改成功",
			Success: true,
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
.\zerosqlx.exe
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
curl --location 'http://localhost:8888/api/focus'
```

```bash
curl --location 'http://localhost:8888/api/focus/oneFocus/1'
```

### 测试新增

```bash
curl --location 'http://localhost:8888/api/focus/addFocus' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'title=titlex' \
--data-urlencode 'pic=imagex' \
--data-urlencode 'link=linkx'
```

### 测试修改

```bash
curl --location --request PUT 'http://localhost:8888/api/focus/updateFocus' \
--header 'Content-Type: application/x-www-form-urlencoded' \
--data-urlencode 'title=titlex' \
--data-urlencode 'pic=imagex' \
--data-urlencode 'link=linkx' \
--data-urlencode 'id=222222'
```

### 测试删除

```bash
curl --location --request DELETE 'http://localhost:8888/api/focus/deleteFoucs?id=123'
```
