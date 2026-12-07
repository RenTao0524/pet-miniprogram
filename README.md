# 宠物小程序（pet-miniprogram）

基于 [Taro](https://taro-docs.jd.com/) 4.x + React + TypeScript 的微信小程序 starter 项目，主题为“宠物”。

本项目提供一个可直接运行的微信小程序基础结构，包含首页、宠物列表、我的三个 Tab 页面，并预留了后端 API 基础地址配置入口，方便后续接入 sibling Java 后端仓库。

---

## 前置条件

- **Node.js**：建议使用 **Node 18.x / 20.x / 22.x**（LTS 版本）。
- **包管理器**：本仓库默认使用 `npm`。
- **微信开发者工具**：下载并安装最新版 [WeChat DevTools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)。

---

## 安装依赖

在项目根目录执行：

```bash
npm install
```

---

## 开发构建（微信小程序）

启动监听模式，实时编译到 `dist/` 目录：

```bash
npm run dev:weapp
```

初次运行后，会在项目根目录生成 `dist/` 文件夹。

---

## 在微信开发者工具中打开

1. 打开微信开发者工具。
2. 选择 **导入项目**。
3. 项目目录选择本仓库根目录。
4. AppID 可选择测试号（touristappid）或填入你自己的小程序 AppID。
5. 确认后，即可在模拟器中看到首页、宠物列表、我的三个 Tab 页面。

> **提示**：`project.config.json` 中的 `miniprogramRoot` 已指向 `./dist`，微信开发者工具会自动读取 `dist/` 目录下编译后的小程序代码。

---

## 生产构建

```bash
npm run build:weapp
```

构建产物同样输出到 `dist/` 目录，可在微信开发者工具中上传发布。

---

## 项目结构

```
.
├── babel.config.js           # Babel 配置
├── config/                   # Taro 编译配置
│   ├── dev.ts                # 开发环境配置
│   ├── index.ts              # 基础配置
│   └── prod.ts               # 生产环境配置
├── dist/                     # 编译产物（.gitignore 忽略）
├── package.json              # 项目依赖与脚本
├── project.config.json       # 微信小程序项目配置
├── src/
│   ├── app.config.ts         # 全局页面与 Tab 配置
│   ├── app.tsx               # 应用入口组件
│   ├── app.scss              # 全局样式
│   ├── config/
│   │   └── api.ts            # 后端 API 基础地址与接口占位配置
│   ├── index.html            # H5 入口（微信小程序构建不使用）
│   ├── assets/               # 静态资源目录
│   └── pages/
│       ├── home/             # 首页
│       ├── pets/             # 宠物列表（占位数据）
│       └── profile/          # 我的
├── types/
│   └── global.d.ts           # 全局类型声明
└── .env.*                    # 环境变量配置
```

---

## 接入后端 API（可选）

 sibling Java 后端仓库地址：

```text
https://github.com/RenTao0524/pet-api
```

已在 `src/config/api.ts` 中预留 API 基础地址占位，并说明接入方式。后续接入时：

1. 在 `.env.development` 和 `.env.production` 中取消注释并设置真实的 `TARO_APP_API_BASE_URL`。
2. 在 `src/config/api.ts` 中通过 `process.env.TARO_APP_API_BASE_URL` 读取并使用。
3. 将页面中的占位数据替换为真实接口请求。

---

## 技术栈

- Taro 4.x
- React 18
- TypeScript
- Webpack 5
- 微信小程序（weapp）

---

## 注意事项

- 当前 TabBar 图标使用占位路径（`src/assets/icons/`），请自行准备 81×81 px 的 PNG 图标并替换。
- 本项目不集成 ESLint、Husky、Lint-staged 等工具，以保持依赖最小化；如需可在后续自行添加。
