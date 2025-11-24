# GitHub Pages 部署指南

## 快速开始

### 1. 准备 GitHub 仓库

1. 在 GitHub 上创建一个新仓库
2. 仓库名称可以是：`youth-companion` 或你喜欢的名字
3. 选择 **Public**（公开）或 **Private**（私有）
4. **不要**初始化 README、.gitignore 或 license（我们已经有了）

### 2. 上传文件到 GitHub

#### 方法一：使用 GitHub Desktop（推荐新手）

1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)
2. 打开 GitHub Desktop
3. 点击 **File** → **Add Local Repository**
4. 选择项目文件夹
5. 点击 **Publish repository**
6. 选择你的 GitHub 账户和仓库名称
7. 点击 **Publish Repository**

#### 方法二：使用 Git 命令行

```bash
# 进入项目目录
cd 你的项目路径

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit: 青春陪伴游戏"

# 添加远程仓库（替换为你的实际仓库地址）
git remote add origin https://github.com/你的用户名/仓库名.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击 **Settings**（设置）
3. 在左侧菜单中找到 **Pages**
4. 在 **Source** 部分：
   - 选择 **Deploy from a branch**
   - Branch 选择 **main**（或 **master**）
   - Folder 选择 **/ (root)**
5. 点击 **Save**（保存）
6. 等待几分钟，GitHub 会显示你的网站地址

### 4. 访问你的游戏

部署完成后，你可以通过以下地址访问：
```
https://你的用户名.github.io/仓库名/
```

例如：
```
https://username.github.io/youth-companion/
```

## 更新游戏

当你修改了游戏内容后：

```bash
# 添加更改的文件
git add .

# 提交更改
git commit -m "更新游戏内容"

# 推送到 GitHub
git push
```

GitHub Pages 会自动更新（通常需要几分钟）。

## 自定义域名（可选）

如果你想使用自己的域名：

1. 在仓库的 **Settings** → **Pages** 中
2. 在 **Custom domain** 输入你的域名
3. 在你的域名 DNS 设置中添加 CNAME 记录指向 `你的用户名.github.io`

## 常见问题

### Q: 为什么我的图片/音频加载不出来？

A: 检查以下几点：
- 确保所有资源文件都已提交到 GitHub
- 检查文件路径是否正确（使用相对路径）
- 确保文件名大小写正确
- 清除浏览器缓存后重试

### Q: 音乐无法自动播放？

A: 这是浏览器的安全策略。用户需要先与页面交互（点击按钮）后才能播放音频。这是正常现象。

### Q: 如何更新游戏？

A: 修改文件后，使用 `git add .`、`git commit -m "更新说明"`、`git push` 推送到 GitHub 即可。

### Q: 部署后多久生效？

A: 通常 1-5 分钟，有时可能需要更长时间。如果超过 10 分钟仍未生效，检查 GitHub Pages 设置。

## 文件大小限制

GitHub 对单个文件有 100MB 的限制。如果图片或音频文件过大：

1. 压缩图片（使用工具如 TinyPNG）
2. 压缩音频（使用工具如 Audacity）
3. 或使用 Git LFS（Large File Storage）

## 隐私和安全

- 游戏使用 LocalStorage 存储存档，数据只保存在用户浏览器中
- 不收集任何用户数据
- 所有代码和资源都是公开的（如果仓库是 Public）

## 技术支持

如果遇到问题：
1. 检查 GitHub Pages 的状态页面
2. 查看浏览器控制台的错误信息
3. 确认所有文件路径正确
4. 检查 GitHub 仓库的文件是否完整

