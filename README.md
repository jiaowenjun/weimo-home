# 维摩客 · weimo-home

[weimo.ink](https://weimo.ink) 的首页，使用 React、TypeScript、Vite 和 [Weimo UI One 0.1.0](https://weimo.ink/one/guide/) 的 `MiniSite`。页面提供[微墨·豆瓣](https://weimo.ink/douban)和[康熙字典版面数据集](https://weimo.ink/kxzd-dataset)两个入口，支持浅色、深色及跟随系统主题。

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

## 页面组件

`src/components/weimo/` 是从[正式 Registry](https://weimo.ink/one/r/0.1.0/registry.json)安装并提交的源码。正常开发与构建只需以上冻结安装步骤。首次接入时使用以下命令，`components.json` 中的 `@weimo/mini-site` 指向同一版本。

```sh
npx shadcn@4.24.1 add https://weimo.ink/one/r/0.1.0/mini-site.json --dry-run
npx shadcn@4.24.1 add https://weimo.ink/one/r/0.1.0/mini-site.json
```

页面通过 `@/components/weimo/mini-site` 使用公开组件。主题按钮由 MiniSite 提供，Home 负责同步文档背景和浅深图标。GitHub 入口保留原生链接，样式在 `src/App.css`。升级前先在独立分支预演，核对共享文件和锁文件差异。可用 `git worktree add --detach ../home-before-one d67a34a` 复验迁移前版本。

## 验证与构建

```sh
pnpm test
pnpm lint
pnpm build
pnpm preview
```

将 `dist/` 发布到站点根路径。页脚默认显示 `package.json` 中的版本号，联合发布时可通过环境变量 `WEIMO_VERSION` 覆盖，填写不带 v 前缀的版本号。
