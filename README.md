# 维摩客 · weimo-home

[weimo.ink](https://weimo.ink) 的首页，使用 React、TypeScript、Vite 和 Weimo UI 的 MiniSiteTemplate。页面提供[微墨·豆瓣](https://weimo.ink/douban)和[康熙字典版面数据集](https://weimo.ink/kxzd-dataset)两个入口，支持浅色、深色及跟随系统主题。

## 本地开发

使用 `.nvmrc` 指定的 Node.js 版本及 pnpm 11.9.0。在仓库根目录运行

```sh
pnpm install --frozen-lockfile
pnpm dev
```

访问 [localhost:5173](http://localhost:5173)。首页的两个入口直接访问线上地址。开发首页只需这个仓库，无需 Rust 工具链。使用以下本地代理联调时再启动对应服务。

| 路径 | 本地服务 |
| --- | --- |
| `/timu/` | 题目，端口 5174 |
| `/biji/` | 笔记，端口 5175 |
| `/ocr-dashboard/` | 图片控制台，端口 5177 |
| `/ocr/` | OCR API，端口 8010 |

## 验证与构建

```sh
pnpm test
pnpm lint
pnpm build
pnpm preview
```

将 `dist/` 发布到站点根路径。页脚默认显示 `package.json` 中的版本号，联合发布时可通过环境变量 `WEIMO_VERSION` 覆盖，填写不带 v 前缀的版本号。
