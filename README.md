# 供应链知识管理平台

## 项目概述

### 项目名称

供应链知识管理平台

### 项目简介

本项目是一个专为供应链领域打造的知识管理平台，旨在整合、分享和应用供应链相关的专业知识。平台通过可视化的方式展示复杂的供应链流程和架构，并提供丰富的文档库，帮助用户系统地学习和掌握供应链管理的核心概念。

### 主要功能

- **知识可视化**：通过SVG流程图和架构图，直观展示供应链的各个环节。
- **文档中心**：提供Markdown格式的专业文档，涵盖供应链战略、计划、执行等多个领域。
- **模块化学习**：将知识划分为不同的模块，方便用户按需学习。
- **全屏预览**：支持图片和流程图的全屏查看，提升阅读体验。
- **响应式设计**：适配不同尺寸的设备，确保在桌面和移动端都有良好的用户体验。

### 技术栈

- **前端框架**: React 18
- **路由管理**: React Router
- **状态管理**: Zustand
- **UI组件库**: Ant Design
- **样式方案**: Tailwind CSS
- **Markdown渲染**: React Markdown
- **构建工具**: Vite
- **语言**: TypeScript

## 环境要求

### 系统要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 依赖项

项目依赖项请参考 `package.json` 文件。主要依赖包括：

- `react`, `react-dom`
- `react-router-dom`
- `zustand`
- `antd`
- `tailwindcss`
- `vite`
- `typescript`

### 安装指南

1.  **克隆项目**
    ```bash
    git clone <repository-url>
    cd metric_management_platform
    ```

2.  **安装依赖**
    使用 `pnpm` 进行安装，以确保依赖版本的一致性。
    ```bash
    pnpm install
    ```

## 使用说明

### 快速开始指南

1.  **启动开发环境**
    ```bash
    pnpm dev
    ```
    项目将在 `http://localhost:5173` 启动。

2.  **项目构建**
    ```bash
    pnpm build
    ```
    构建产物将输出到 `dist` 目录。

3.  **本地预览构建产物**
    ```bash
    pnpm preview
    ```

### 常见命令

- `pnpm dev`: 启动开发服务器
- `pnpm build`: 构建生产版本
- `pnpm lint`: 执行代码风格检查
- `pnpm preview`: 预览生产版本
- `pnpm check`: 执行TypeScript类型检查

## 项目结构

### 目录结构说明

```
.
├── public/                # 静态资源，如图片、SVG和Markdown文档
├── src/
│   ├── assets/            # 静态资源，如图片
│   ├── components/        # 可复用的React组件
│   ├── data/              # JSON格式的静态数据
│   ├── hooks/             # 自定义React Hooks
│   ├── lib/               # 工具函数
│   ├── pages/             # 页面级组件
│   ├── store/             # Zustand状态管理
│   ├── types/             # TypeScript类型定义
│   ├── App.tsx            # 应用根组件
│   ├── main.tsx           # 应用入口文件
│   └── index.css          # 全局样式
├── .gitignore             # Git忽略文件
├── package.json           # 项目元数据和依赖管理
├── README.md              # 项目说明文档
└── vite.config.ts         # Vite配置文件
```

### 核心文件介绍

- **`src/main.tsx`**: 项目的入口文件，负责渲染React根组件。
- **`src/App.tsx`**: 应用的主组件，包含路由配置和全局布局。
- **`src/pages/`**: 存放所有页面级组件，每个文件对应一个页面。
- **`src/components/`**: 存放可复用的UI组件，如导航栏、卡片等。
- **`src/store/`**: 使用Zustand进行全局状态管理，例如管理供应链数据的`supplyChainStore`。
- **`public/`**: 存放不会被Vite处理的静态资源，如SVG流程图和Markdown文档，可以直接通过URL访问。
- **`vite.config.ts`**: Vite的配置文件，用于配置开发服务器、构建选项和插件。