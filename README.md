# 个人网站 GitHub Pages 模板

这是一个可以直接发布到 GitHub Pages 的静态个人网站。

## 修改内容

1. 打开 `index.html`，把「你的名字」、简介、项目、邮箱和社交链接改成你的真实信息。
2. 打开 `styles.css`，如果你想换颜色，可以修改开头 `:root` 里的变量。
3. 如果你有自己的域名，可以后续在 GitHub Pages 设置里绑定。

## 发布到 GitHub

1. 在 GitHub 新建一个仓库，例如 `yourname.github.io`。
2. 把这些文件上传到仓库根目录：`index.html`、`styles.css`、`script.js`、`README.md`。
3. 进入仓库的 `Settings` -> `Pages`。
4. 在 `Build and deployment` 中选择 `Deploy from a branch`。
5. Branch 选择 `main`，文件夹选择 `/root`，然后保存。

几分钟后，你的网站通常会出现在：

```text
https://yourname.github.io/
```

如果仓库不是 `yourname.github.io`，网址通常是：

```text
https://yourname.github.io/repository-name/
```
