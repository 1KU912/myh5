# 封面图片说明

## 封面图片位置

封面图片应放置在项目根目录的 `images/` 文件夹中，文件名为 `cover.jpg`

## 当前设置

- **文件路径**：`images/cover.jpg`
- **格式**：JPG（推荐）或 PNG
- **分辨率建议**：1920x1080 或更高
- **透明度**：封面会有一个半透明的渐变遮罩层，使文字更清晰

## 更换封面步骤

1. 准备你的封面图片（建议尺寸：1920x1080）
2. 将图片重命名为 `cover.jpg`
3. 将图片放到 `images/` 目录下
4. 如果使用其他文件名或格式，需要修改 `styles.css` 中的路径：

```css
.menu-background {
    background-image: url('images/你的封面文件名.jpg');
}
```

## 调整封面效果

如果需要调整封面的显示效果，可以修改 `styles.css` 中的以下属性：

- **透明度**：修改 `.menu-background` 的 `opacity` 值（0-1之间）
- **遮罩层颜色**：修改 `.menu-background::after` 的 `background` 渐变颜色
- **背景位置**：修改 `background-position`（如 `center top`、`center bottom` 等）
- **背景大小**：修改 `background-size`（如 `cover`、`contain`、`100% 100%` 等）

## 注意事项

- 确保图片文件路径正确
- 建议使用压缩后的图片以提升加载速度
- 封面图片应该与游戏主题相符
- 如果封面图片加载失败，会显示默认的渐变背景


