# 青春陪伴 - 青少年性心理陪伴式GALGAME（H5）

## 项目简介

《青春陪伴》是一款以心理教育与情绪陪伴为核心的H5互动式视觉小说（Galgame）。游戏旨在帮助青少年更好地理解和面对成长过程中的困惑与挑战，聚焦性心理健康相关话题。

## 项目特点

- **清新治愈风格**：淡色系UI、温柔字体、轻量对话框
- **双路线设计**：女生视角（林若薇）和男生视角（周行止）
- **多分支剧情**：每个场景包含多个选择分支
- **信任度系统**：根据玩家选择影响角色反应强度
- **完整功能**：存档/读档、跳过已读、自动播放、移动端适配

## 技术栈

- HTML5
- CSS3（响应式设计）
- JavaScript（ES6+）
- LocalStorage（存档系统）

## 文件结构

```
项目根目录/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── data.js             # 游戏数据（对话、角色、分支）
├── game.js             # 游戏逻辑（状态机、对话系统）
├── README.md           # 说明文档
├── .gitignore          # Git 忽略文件配置
├── images/             # 图片资源目录
│   ├── backgrounds/    # 场景背景图片
│   ├── characters/     # 角色立绘
│   ├── cover.jpg       # 封面图片
│   └── README.md       # 图片说明
└── audio/              # 音频资源目录
    ├── bgm.mp3         # 背景音乐（MP3格式）
    ├── bgm.ogg         # 背景音乐（OGG格式，备选）
    └── README.md       # 音频说明
```

## 功能说明

### 核心功能

1. **对话系统**
   - 点击推进对话
   - 打字机效果显示文本
   - 角色立绘淡入动画

2. **分支选择**
   - 多选分支系统
   - 选择影响信任度和后续剧情

3. **信任度系统**
   - 根据玩家选择增减信任度
   - 可视化显示信任度进度条

4. **存档系统**
   - 自动保存游戏进度
   - 支持手动存档/读档
   - 使用LocalStorage存储

5. **其他功能**
   - 跳过已读内容
   - 自动播放模式
   - 返回主菜单
   - 移动端适配

## 使用方法

### 本地运行

1. 直接在浏览器中打开 `index.html` 即可开始游戏
2. 选择路线（女生视角/男生视角）
3. 通过点击对话框推进剧情
4. 在关键节点做出选择
5. 使用菜单功能进行存档、读档等操作

### GitHub Pages 部署

#### 方法一：通过 GitHub 网页界面

1. 在 GitHub 上创建一个新仓库
2. 将所有文件上传到仓库
3. 进入仓库的 **Settings** → **Pages**
4. 在 **Source** 中选择 **main** 分支（或你的主分支）
5. 选择 **/ (root)** 目录
6. 点击 **Save**
7. 等待几分钟，GitHub 会提供一个访问地址，格式为：`https://你的用户名.github.io/仓库名/`

#### 方法二：使用 Git 命令行

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/仓库名.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

然后在 GitHub 仓库设置中启用 GitHub Pages（参考方法一）。

#### 访问游戏

部署完成后，可以通过以下地址访问：
- `https://你的用户名.github.io/仓库名/`

#### 注意事项

- 确保所有资源文件（图片、音频）都已上传
- 如果使用相对路径，确保路径正确
- GitHub Pages 支持 HTTPS，适合部署游戏
- 首次部署可能需要几分钟时间

## 游戏路线

### 女生路线（林若薇）

- **场景一**：体育课更衣室外 - 身体焦虑、性羞耻
- **场景二**：夜晚走廊 - 性话题的羞耻感
- **场景三**：日落教室 - 性认同不确定

### 男生路线（周行止）

- **场景一**：操场 - 性取向困惑
- **场景二**：天台 - 性好奇与处理方式
- **场景三**：宿舍夜景 - 青春期身体焦虑

## 设计理念

> "好奇不是错，不确定不是错，害怕也不是错。  
> 错的是让你觉得这些必须一个人扛。"

游戏旨在通过互动式叙事，帮助青少年：
- 理解成长过程中的困惑是正常的
- 学会寻求帮助和支持
- 建立健康的性心理认知

## 注意事项

- 本游戏不包含任何露骨或色情内容
- 所有内容以心理教育和情绪陪伴为核心
- 适合中国青少年群体
- 建议在需要时寻求专业心理咨询支持

## 浏览器兼容性

- Chrome/Edge（推荐）
- Firefox
- Safari
- 移动端浏览器

## 开发说明

### 添加新场景

在 `data.js` 中的 `routes` 对象中添加新的场景数据：

```javascript
{
    id: "scene_id",
    name: "场景名称",
    background: "bg-classroom", // 背景样式
    characterSprite: "female", // 角色立绘
    dialogues: [
        {
            speaker: "角色名",
            text: "对话内容"
        }
    ],
    choices: [
        {
            text: "选项文本",
            next: "下一场景ID",
            trustChange: 5 // 信任度变化
        }
    ],
    next: "下一场景ID" // 无选择时直接跳转
}
```

### 修改样式

在 `styles.css` 中修改对应的样式类即可。

## 资源文件说明

### 图片资源

- **封面图片**：`images/cover.jpg` - 主菜单和路线选择界面的背景
- **场景背景**：`images/backgrounds/` - 各场景的背景图片
- **角色立绘**：`images/characters/` - 林若薇和周行止的立绘

详细说明请查看 `images/README.md`

### 音频资源

- **背景音乐**：`audio/bgm.mp3` - 游戏背景音乐

详细说明请查看 `audio/README.md`

## GitHub 部署

### 快速部署步骤

1. **创建 GitHub 仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/仓库名.git
   git push -u origin main
   ```

2. **启用 GitHub Pages**
   - 进入仓库的 **Settings** → **Pages**
   - Source 选择 **main** 分支，目录选择 **/ (root)**
   - 保存后等待几分钟即可访问

3. **访问地址**
   - `https://你的用户名.github.io/仓库名/`

### 部署注意事项

- ✅ 确保所有资源文件都已提交（图片、音频）
- ✅ 使用相对路径引用资源
- ✅ 首次部署后等待几分钟生效
- ✅ 如果修改了代码，需要重新 push 到 GitHub

## 许可证

本项目仅供教育用途。
