# 个人网站 GitHub Pages 模板

这是一个可以直接发布到 GitHub Pages 的静态个人网站。

## 修改内容

1. 打开 `index.html`，把「你的名字」、简介、项目、邮箱和社交链接改成你的真实信息。
2. 打开 `styles.css`，如果你想换颜色，可以修改开头 `:root` 里的变量。
3. 打开 `map.js`，在 `places` 数组里维护旅行地图地点、经纬度、照片、旅游时间和历史时段。
4. 如果你有自己的域名，可以后续在 GitHub Pages 设置里绑定。

## 旅行地图

`map.html` 使用 Leaflet 接入 OpenStreetMap 瓦片，并提供一个可切换的地形图层。
地点数据保存在 `map.js` 的 `places` 数组中：

```js
{
  name: "敦煌莫高窟",
  coordinates: [40.0372, 94.8091],
  travelTime: "2025-04-18 至 2025-04-21",
  historyPeriod: "十六国至元代，约 366-1368",
  timeline: { start: 366, end: 1368, label: "0366/1368" }
}
```

后续接入时间轴时，可以直接使用 `timeline.start` 和 `timeline.end` 做筛选、排序或联动。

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
