# 云屿 Yunyu

云屿是一个简洁的个人数字空间站点，包含个人博客与网盘界面。站点由纯静态 HTML / CSS / JavaScript 构成，再通过 Go 的 `embed` 打包为单个可执行文件，可直接在 Debian 13 等 Linux 系统上运行。

- 仓库地址：<https://github.com/GordonWen/yunyu>
- 发布页（含 Linux 二进制）：<https://github.com/GordonWen/yunyu/releases>

## 功能

- **首页**：站点概览、最近文章、空间用量展示
- **博客**：文章列表、关键词搜索、分类筛选、无结果状态与一键清除筛选
- **文章**：正文阅读、上一篇 / 下一篇跳转、无效文章提示
- **网盘**：新建文件夹、重命名、删除（带确认弹窗）、上传文件、当前目录搜索、列表 / 网格视图切换、2 GB 空间配额校验
- **登录**：邮箱与密码校验、密码显示切换、会话保持、未登录访问网盘自动跳转登录页
- **响应式布局**：适配桌面端与移动端

## 项目结构

```text
.
├── index.html          # 首页
├── blog.html           # 博客列表页
├── article.html        # 文章详情页
├── drive.html          # 网盘页
├── login.html          # 登录页
├── assets/
│   ├── css/
│   │   └── style.css   # 全站样式
│   └── js/
│       ├── store.js    # localStorage 封装、登录状态、网盘数据
│       ├── data.js     # 文章池、随机选文与发布日期
│       ├── ui.js       # 公共 UI（导航、年份、对话框等）
│       ├── home.js     # 首页逻辑
│       ├── blog.js     # 博客搜索与分类筛选
│       ├── article.js  # 文章渲染与上下篇
│       ├── login.js    # 登录页逻辑
│       └── drive.js    # 网盘逻辑
├── main.go             # Go 内嵌静态站点的 HTTP 服务
├── go.mod
├── install.sh          # Debian 安装脚本（systemd 开机自启）
└── dist/               # 本地交叉编译产物（已加入 .gitignore）
```

各页面脚本按 `store.js → data.js（首页 / 博客 / 文章页）→ ui.js → 页面脚本` 的顺序加载，共享全局命名空间 `window.Yunyu`。

## 安装与运行

### 方式一：Debian 一键安装（推荐）

适用于 Debian 13（其他使用 systemd 的 Debian 系发行版一般也可用）。脚本会：

1. 自动识别 CPU 架构（`amd64` / `arm64`），从 GitHub Releases 下载最新二进制；
2. 创建系统用户 `yunyu`，将程序安装到 `/usr/local/bin/yunyu`；
3. 写入 `/etc/systemd/system/yunyu.service`，设置开机自启并启动；
4. 从本机请求 `http://127.0.0.1:<端口>/` 做健康检查。

```bash
curl -fsSL https://raw.githubusercontent.com/GordonWen/yunyu/main/install.sh | sudo bash -s -- -p 47129
```

也可以先下载再执行：

```bash
curl -fsSL -O https://raw.githubusercontent.com/GordonWen/yunyu/main/install.sh
sudo bash install.sh -p 47129
```

脚本参数：

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| `-p, --port PORT` | 指定监听端口（1–65535） | `8080` |
| `-v, --version VER` | 指定 Release 版本，如 `v1.0.0` | 最新版本 |
| `-h, --help` | 显示帮助 | — |

常用服务管理命令：

```bash
systemctl status yunyu      # 查看状态
systemctl restart yunyu     # 重启服务
systemctl stop yunyu        # 停止服务
journalctl -u yunyu -f      # 查看实时日志
```

修改端口：重新执行安装命令并传入新的 `-p`，例如：

```bash
curl -fsSL https://raw.githubusercontent.com/GordonWen/yunyu/main/install.sh | sudo bash -s -- -p 8080
```

服务监听 `0.0.0.0:<端口>`。若从外部无法访问，请确认云服务商安全组以及系统防火墙（如 `ufw allow 47129/tcp`）已放行对应 TCP 端口。

### 方式二：直接运行单文件

从 [Releases](https://github.com/GordonWen/yunyu/releases) 下载对应架构的二进制：

- `yunyu-linux-amd64`（x86-64）
- `yunyu-linux-arm64`（aarch64）

```bash
chmod +x yunyu-linux-amd64
./yunyu-linux-amd64 -addr :8080
```

`-addr` 为监听地址，默认 `:8080`（即 `0.0.0.0:8080`），也可以写成 `:47129` 或 `127.0.0.1:8080`。启动后访问 `http://<服务器IP>:<端口>/`。

### 方式三：从源码构建

需要 Go 1.21 及以上版本。

```bash
# 本机直接运行
go run . -addr :8080

# 交叉编译 Debian / Linux 静态单文件
mkdir -p dist
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o dist/yunyu-linux-amd64 .
CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build -trimpath -ldflags="-s -w" -o dist/yunyu-linux-arm64 .
```

由于站点本身是纯静态的，也可以直接用浏览器打开 `index.html` 预览各页面。

## 使用方法

启动服务后访问 `http://<服务器IP>:<端口>/`：

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `/` 或 `/index.html` | 站点概览、最近文章、空间用量 |
| 博客 | `/blog.html` | 搜索标题 / 摘要 / 标签，按分类筛选 |
| 文章 | `/article.html?slug=<slug>` | 阅读正文，跳转上一篇 / 下一篇 |
| 网盘 | `/drive.html` | 文件夹与文件管理（需登录） |
| 登录 | `/login.html` | 登录后进入网盘 |

默认登录账号：

```text
邮箱：hello@yunyu.app
密码：yunyu123
```

## 数据说明

- 本项目为纯前端实现，没有后端接口与数据库；登录会话、文章选取结果、网盘文件树等均保存在浏览器 `localStorage` 中，更换浏览器或清除站点数据后会恢复初始状态。
- 首次访问时会从文章池中随机选取 6 篇，并以当天为基准生成 1 / 3 / 7 / 12 / 18 / 25 天前的发布日期；之后选取结果与绝对日期保持不变。
- 网盘中的"上传"仅记录文件名与大小等元数据，不保存真实文件内容；下载按钮仅作界面提示。单个文件大小与总量会在前端按 2 GB 配额校验。
