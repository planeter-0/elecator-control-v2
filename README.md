# 梯控云管平台 v2

一个面向 IoT 梯控场景的现代化中后台前端项目。项目基于 React 18、TypeScript、Vite 和 Ant Design 5 实现，内置 Mock API 和演示账号，无需后端即可本地运行，适合用于展示前端工程化、权限控制、复杂列表、设备运维和 IoT 设备影子配置能力。

项目围绕 IoT 梯控管理业务进行独立设计与实现，采用按业务域组织的 TypeScript 单页应用结构。

## 在线演示

| 入口 | 地址 |
| --- | --- |
| 梯控云管平台 | http://152.136.231.179/elevator/ |

演示账号见下方账号表。

## 技术栈

| 类型 | 技术 |
| --- | --- |
| 框架 | React 18, TypeScript, Vite |
| UI | Ant Design 5, ProComponents |
| 路由 | React Router 6 |
| 数据请求 | TanStack Query |
| 状态管理 | Zustand |
| 图表 | ECharts |
| 测试 | Vitest, Testing Library |
| 工程工具 | ESLint, TypeScript, Vite |

## 功能模块

| 模块 | 功能 |
| --- | --- |
| 登录与权限 | 演示账号登录、路由壳、动态菜单、按钮级 RBAC 权限 |
| 运营总览 | 场所、电梯、IoT 在线率、故障数、机器人数量、趋势图、操作日志 |
| 场所管理 | 场所列表、状态筛选、详情抽屉、电梯入口 |
| 电梯设备 | 场所维度筛选、设备状态、楼层范围、通行方式 |
| IoT 运维 | 设备列表、连接状态、固件版本、信号强度、最近上报时间 |
| 设备影子 | reported / desired 对比、JSON 校验、期望值写入 Mock |
| 开发者与机器人 | 厂商账号、接入类型、机器人 token 状态 |
| 系统管理 | 用户、角色权限、参数配置 |

## 演示账号

| 账号 | 密码 | 角色 |
| --- | --- | --- |
| `admin` | `123456` | 平台管理员 |
| `operator` | `123456` | 运维专员 |
| `auditor` | `123456` | 审计观察员 |

不同账号会看到不同的菜单和操作权限，便于演示 RBAC 权限差异。

## 本地启动

安装依赖：

```bash
npm install
```

启动开发服务：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

本地预览构建产物：

```bash
npm run preview
```

## 质量验证

```bash
npm run lint
npm run test
npm run build
```

## 前端架构

```mermaid
flowchart TD
  A[React Router] --> B[AppShell]
  B --> C[PermissionGate]
  B --> D[Pages]
  D --> E[TanStack Query]
  E --> F[Mock API]
  B --> G[Zustand Auth Store]
  D --> H[Ant Design / ProComponents]
  D --> I[ECharts]
```

架构特点：

- 使用 React Router 管理页面路由和布局入口。
- 使用 Zustand 保存登录态、当前用户和权限信息。
- 使用 `PermissionGate` 封装按钮级权限控制。
- 使用 TanStack Query 管理异步请求、缓存和重新获取。
- 使用 Mock API 模拟真实后端返回，保证项目可离线演示。
- 使用 TypeScript 定义业务实体类型，降低跨页面维护成本。

## 设备影子设计

设备影子页面是项目中最能体现 IoT 场景的模块：

- `reported`：设备实际上报的当前状态。
- `desired`：平台希望设备达到的目标配置。
- JSON 校验：配置下发前进行格式校验，避免无效配置进入流程。
- Mock 写入：在无后端环境下模拟期望配置更新，方便演示完整交互。

这类设计常用于 IoT 平台中处理“云端配置”和“设备实际上报状态”之间的差异。

## 项目结构

```text
elevator-control-frontend
├── artifacts
│   └── device-shadow.png
├── public
├── src
│   ├── api
│   ├── assets
│   ├── components
│   ├── data
│   ├── pages
│   ├── store
│   ├── types
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 项目亮点

- 构建完整的 TypeScript 单页应用，页面、类型、Mock API 和状态管理按职责拆分。
- 支持多角色登录和按钮级权限控制，能直观看到平台管理员、运维专员和审计观察员之间的能力差异。
- 使用 TanStack Query 管理异步状态，使列表查询、详情抽屉和配置写入的状态流更清晰。
- 以设备影子为核心场景，展示 IoT 平台中 reported / desired 配置对比和配置下发流程。
- 保持无后端可运行，适合 GitHub 展示、面试现场演示和本地快速体验。

## 后续可增强

- 使用 MSW 接管 Mock API，使本地模拟更接近真实网络协议。
- 增加 Playwright E2E，覆盖登录、权限差异和设备影子编辑流程。
- 增加告警中心、权限树编辑和菜单拖拽排序等更完整的中后台能力。
- 对路由进行代码分割，进一步降低生产包体积。
