# 🚚 供应链知识管理平台 📚

<p align="center">
  <img src="./public/cvte-logo.svg" alt="CVTE Logo" width="64" />
</p>
<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB.svg?logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-%5E6.0-646CFF.svg?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6.svg?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC.svg?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Ant%20Design-^5-0170FE.svg?logo=antdesign&logoColor=white" alt="Ant Design" />
  <img src="https://img.shields.io/badge/Zustand-lightgrey.svg?logo=react&logoColor=white" alt="Zustand" />
  <img src="https://img.shields.io/badge/Build-Vite%20+%20TS-informational.svg" alt="Build" />
  <img src="https://img.shields.io/badge/License-Internal-important.svg" alt="License" />
</p>

> 一个面向供应链知识沉淀与传播的前端应用，集“知识可视化 + 文档中心 + 模块化学习”于一体。

## 目录

- [🧭 项目概述](#项目概述)
- [✨ 核心功能](#核心功能)
- [🧰 系统架构与技术栈](#系统架构与技术栈)
- [🏗️ 项目结构](#项目结构)
- [🖥️ 环境要求](#环境要求)
- [⚙️ 安装与启动](#安装与启动)
- [📖 使用说明](#使用说明)
- [🧩 配置说明](#配置说明)
- [🚀 部署指南](#部署指南)
- [🧑‍💻 开发规范](#开发规范)
- [🤝 贡献指南](#贡献指南)
- [🧪 测试与质量保障](#测试与质量保障)
- [❓ 常见问题 FAQ](#常见问题-faq)
- [📜 许可证](#许可证)

---

## 项目概述

本项目是一个专为供应链领域打造的知识管理平台，旨在整合、分享和应用供应链相关的专业知识。平台通过可视化的方式展示复杂的供应链流程和架构，并提供文档库与模块化学习能力，帮助用户系统地掌握供应链管理的核心概念与最佳实践。

应用特点：

- ✨ 面向学习与传播的“轻后端”前端应用，静态资源直出，部署简单
- 🧩 低耦合模块化设计，支持持续扩展新的知识模块/可视化页面/文档
- 🪄 友好的阅读体验：响应式布局、回到顶部、全屏预览、平滑滚动

---

## 核心功能

- 🧠 知识可视化：以 SVG 流程图与架构图呈现关键流程与体系结构
- 📚 文档中心：读取 public/documents 下的 Markdown 文档并在应用内渲染
- 🧩 模块化学习：按知识域/模块组织内容，便捷的导航与检索
- 🎛️ 交互体验：回到顶部、悬浮问答机器人（可开关/可调样式）、加载状态友好提示

---

## 🧰 系统架构与技术栈

### 技术选型

| 分类          | 技术              | 说明                             |
| ------------- | ----------------- | -------------------------------- |
| 前端框架      | React 18          | 组合式组件、函数式编程           |
| 路由          | React Router      | 单页应用路由与导航               |
| 状态管理      | Zustand           | 轻量状态管理（如供应链模块数据） |
| UI 组件       | Ant Design        | 表单、表格、布局等通用组件       |
| 样式          | Tailwind CSS      | 原子化样式，快速构建一致 UI      |
| Markdown 渲染 | react-markdown 等 | 将 Markdown 文档渲染为 HTML      |
| 构建工具      | Vite + TypeScript | 极速开发与类型安全               |

### 架构与模块划分

- Pages：页面级组件（Home、Knowledge、DocumentViewer 等）
- Components：通用/复用组件（Navbar、MarkdownViewer、DomainCard、TechBackground 等）
- Store：Zustand 状态（如 supplyChainStore、useAppStore）
- Public 静态资源：SVG/Drawio/Markdown 文档统一放置在 public/
- 数据：静态 JSON（如 categories.json、modules.json、relationships.json）

数据流说明：

- UI 状态与轻量数据通过 Zustand 管理，页面间共享简单、解耦
- 文档数据通过 fetch 从 public/documents 动态加载，避免打包时耦合
- 可视化素材（svg/drawio）从 public/svgs 或 public/drawios 直接引用

---

## 🏗️ 项目结构

```
metric_management_platform/
├── 📁 .trae/                       # Trae 配置目录
│   ├── 📁 documents/                # 开发文档和需求分析
│   └── 📁 rules/                    # 项目规则和规范
├── 📄 README.md                     # 项目说明文档
├── 📄 package.json                  # 项目依赖和脚本
├── 📄 vite.config.ts               # Vite 构建配置
├── 📄 tailwind.config.js           # Tailwind CSS 配置
├── 📄 tsconfig.json                # TypeScript 配置
├── 📁 public/                      # 静态资源目录
│   ├── 🖼️ cvte-logo.svg            # CVTE 品牌Logo
│   ├── 📁 documents/               # Markdown 文档库
│   │   ├── 📄 CVTE供应链管理知识库.md
│   │   ├── 📄 供应链域术语.md
│   │   └── 📄 ... (更多知识文档)
│   ├── 📁 svgs/                    # SVG 流程图素材
│   │   ├── 🖼️ 00-供应链系统架构图.svg
│   │   └── 🖼️ ... (36个供应链流程图)
│   └── 📁 drawios/                 # Draw.io 源文件
├── 📁 src/                         # 源代码目录
│   ├── 📄 main.tsx                 # 应用入口
│   ├── 📄 App.tsx                  # 根组件
│   ├── 📁 pages/                   # 页面组件
│   │   ├── 🏠 Home.tsx             # 首页
│   │   ├── 📚 Knowledge.tsx        # 知识库页面
│   │   ├── 📄 DocumentViewer.tsx   # 文档阅读器
│   │   ├── 🏭 ProductIntroduction.tsx # 产品介绍
│   │   └── 📁 SupplyChain/         # 供应链模块页面
│   ├── 📁 components/              # 通用组件
│   │   ├── 🧭 Navbar.tsx           # 导航栏
│   │   ├── 🃏 DomainCard.tsx       # 领域卡片
│   │   ├── 📊 DomainsSection.tsx   # 领域展示区
│   │   ├── 📋 MarkdownViewer.tsx   # Markdown 渲染器
│   │   └── 🎨 TechBackground.tsx   # 科技背景组件
│   ├── 📁 store/                   # 状态管理
│   │   ├── 📦 supplyChainStore.ts  # 供应链数据状态
│   │   └── 🏪 useAppStore.ts       # 应用全局状态
│   ├── 📁 data/                    # 静态数据
│   │   ├── 📊 categories.json      # 分类数据
│   │   ├── 📦 modules.json         # 模块数据
│   │   └── 🔗 relationships.json   # 关系数据
│   ├── 📁 types/                   # TypeScript 类型定义
│   ├── 📁 hooks/                   # 自定义 Hooks
│   ├── 📁 utils/                   # 工具函数
│   └── 📄 index.css                # 全局样式
└── 📁 供应链知识库/                # 开发过程文档和工具
    ├── 📁 00-产品原型设计/
    ├── 📁 01-流程可视化界面/
    ├── 📁 02-流程图表/
    ├── 📁 03-文档资料/
    ├── 📁 04-数据文件/
    ├── 📁 05-模板文件/
    └── 📁 tools/                   # 辅助工具脚本
```

### 📂 核心目录说明

| 目录 | 功能 | 说明 |
|------|------|------|
| `src/pages` | 页面组件 | 各功能页面的主要实现，包括路由配置 |
| `src/components` | 通用组件 | 可复用的UI组件，遵循原子化设计 |
| `src/store` | 状态管理 | 基于Zustand的轻量级状态管理 |
| `public/documents` | 文档库 | Markdown格式的知识文档，支持动态加载 |
| `public/svgs` | 图形素材 | 供应链流程图和架构图的SVG文件 |
| `src/data` | 静态数据 | JSON格式的配置数据和元数据 |

---

## 🖥️ 环境要求

### 📋 系统要求

| 环境 | 版本要求 | 说明 |
|------|----------|------|
| **Node.js** | `>= 18.0.0` | 推荐使用 LTS 版本 |
| **包管理器** | `pnpm >= 8.0` 或 `npm >= 9.0` | 推荐使用 pnpm |
| **浏览器** | 现代浏览器 | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| **操作系统** | Windows 10+, macOS 10.15+, Ubuntu 20.04+ | 跨平台支持 |

### 🔧 开发环境推荐

- **编辑器**: VS Code + 推荐扩展包
- **Git**: 版本管理和协作
- **终端**: 支持 PowerShell / Bash / Zsh

### 📦 VS Code 推荐扩展

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode", 
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "yoavbls.pretty-ts-errors"
  ]
}
```

---

## ⚙️ 安装与启动

### 🚀 快速开始

```bash
# 1️⃣ 克隆项目
git clone <项目地址>
cd metric_management_platform

# 2️⃣ 安装依赖 (推荐使用 pnpm)
pnpm install
# 或使用 npm
npm install

# 3️⃣ 启动开发服务器
pnpm dev
# 或使用 npm
npm run dev

# 4️⃣ 打开浏览器访问 http://localhost:5173
```

### 📝 可用脚本

| 脚本 | 功能 | 说明 |
|------|------|------|
| `pnpm dev` | 启动开发服务器 | 热重载，默认端口5173 |
| `pnpm build` | 构建生产版本 | TypeScript编译 + Vite打包 |
| `pnpm preview` | 预览生产构建 | 本地预览打包后的应用 |
| `pnpm lint` | 代码质量检查 | ESLint规则检查 |
| `pnpm check` | TypeScript类型检查 | 无输出的类型验证 |

### 🔧 端口配置

如需修改默认端口，可在 `vite.config.ts` 中配置：

```typescript
export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0'  // 允许外部访问
  }
})
```

### 🌐 网络访问

- **本地访问**: `http://localhost:5173`
- **网络访问**: `http://[your-ip]:5173` (需配置 host: '0.0.0.0')

---

## 📖 使用说明

### 🧭 页面导航

| 页面 | 路由 | 功能 | 描述 |
|------|------|------|------|
| **首页** | `/` | 平台概览 | 展示供应链知识体系和快速入口 |
| **知识库** | `/knowledge` | 文档中心 | 浏览和搜索供应链知识文档 |
| **文档详情** | `/documents/:id` | 文档阅读 | Markdown文档的详细阅读界面 |
| **产品介绍** | `/product` | 产品说明 | 平台功能介绍和使用指南 |
| **供应链地图** | `/supply-chain/knowledge-map` | 知识图谱 | 交互式供应链知识体系图 |
| **流程可视化** | `/supply-chain/process-visual` | 流程图表 | 36个供应链流程的可视化展示 |

### 📚 文档系统使用

#### 🔍 文档访问方式

1. **通过知识库页面**: 
   - 访问 `/knowledge`
   - 浏览分类文档列表
   - 点击文档标题进入详情

2. **直接URL访问**: 
   - 格式: `/documents/{document-id}`
   - 示例: `/documents/cvte-supply-chain-knowledge`

#### 📄 支持的文档类型

- **知识库文档**: 行业供应链领域知识库、CVTE供应链管理知识库
- **理论文档**: 采购与供应链管理理论、三道防线理论等
- **实践指南**: 需求预测、库存计划、供应商管理等
- **术语标准**: 供应链域术语和概念定义

#### 🎛️ 文档功能

- **📱 响应式阅读**: 支持桌面、平板、移动设备
- **🔍 全文搜索**: 快速定位关键内容
- **🏷️ 标签筛选**: 按分类和标签过滤文档
- **📤 文档分享**: 复制链接分享给他人
- **⬆️ 回到顶部**: 长文档的快速导航

### 🖼️ 可视化系统

#### 📊 供应链知识图谱
- **功能**: 交互式展示供应链各领域关系
- **操作**: 
  - 点击节点查看详细信息
  - 拖拽移动节点位置
  - 缩放调整视图范围
  - 重置回初始状态

#### 📈 流程图表系统
- **覆盖范围**: 36个核心供应链流程
- **图表类型**: 战略规划、执行管控、风险管理、绩效评估
- **交互功能**:
  - 🔍 图表放大/缩小
  - 📱 全屏预览模式
  - 🔄 图表重置和导航

### 🔎 搜索与筛选

#### 🏷️ 文档分类

| 分类 | 内容范围 | 文档数量 |
|------|----------|----------|
| **核心理论** | 供应链管理基础理论和方法论 | 3篇 |
| **解决方案** | 针对具体问题的解决方案 | 2篇 |
| **技术方法** | 需求预测、库存计划等技术 | 1篇 |
| **职业发展** | 供应链专业人士成长路径 | 1篇 |
| **CVTE实践** | 企业实践案例和经验 | 1篇 |
| **术语标准** | 标准术语和概念定义 | 1篇 |

#### 🏷️ 常用标签

- `采购管理` `供应链理论` `实践指南`
- `需求预测` `库存计划` `执行管理` 
- `成本控制` `库存优化` `资产管理`
- `职业发展` `能力建设` `专家成长`

---

## 🧩 配置说明

### ⚙️ 环境变量配置

创建 `.env` 文件（请勿提交到版本控制）：

```bash
# 开发环境配置
VITE_APP_TITLE="供应链知识管理平台"
VITE_API_BASE_URL="https://api.example.com"

# 可选：分析和监控
VITE_ANALYTICS_ID="your-analytics-id"

# 可选：第三方服务
VITE_SUPABASE_URL="your-supabase-url"
VITE_SUPABASE_KEY="your-supabase-anon-key"
```

### 🎨 样式配置

#### Tailwind CSS 定制

在 `tailwind.config.js` 中自定义主题：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1e40af',
          secondary: '#3b82f6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    }
  }
}
```

#### 全局样式定制

在 `src/index.css` 中调整全局样式：

```css
/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
}

/* 自定义代码高亮主题 */
.hljs {
  background: #1e293b !important;
}
```

### 🔗 路由配置

路由配置位于 `src/App.tsx`：

```typescript
// 添加新路由
<Route path="/new-page" element={<NewPage />} />
```

### 📄 文档映射

文档ID与文件的映射关系在 `src/pages/DocumentViewer.tsx` 的 `documentMap` 中定义：

```typescript
const documentMap: Record<string, DocumentInfo> = {
  'new-document': {
    id: 'new-document',
    title: '新文档标题',
    filePath: '新文档.md',
    category: '分类',
    tags: ['标签1', '标签2']
  }
}
```

### 🎛️ 组件配置

#### Navbar 菜单项

在 `src/components/Navbar.tsx` 中配置导航菜单：

```typescript
const menuItems = [
  { 
    name: '新页面', 
    path: '/new-page',
    icon: <Icon className="w-4 h-4" />,
    colorClass: 'text-blue-400'
  }
]
```

---

## 🚀 部署指南

### 📦 构建准备

```bash
# 1️⃣ 安装依赖
pnpm install

# 2️⃣ 类型检查
pnpm check

# 3️⃣ 代码质量检查
pnpm lint

# 4️⃣ 构建生产版本
pnpm build
```

### 🌐 部署选项

#### 1️⃣ 静态网站托管 (推荐)

##### Vercel 部署
```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署到 Vercel
vercel --prod
```

##### Netlify 部署
```bash
# 安装 Netlify CLI  
npm i -g netlify-cli

# 部署到 Netlify
netlify deploy --prod --dir=dist
```

##### GitHub Pages 部署
```bash
# 配置 vite.config.ts 中的 base 路径
export default defineConfig({
  base: '/metric_management_platform/',
  // ... 其他配置
})

# 构建并推送到 gh-pages 分支
pnpm build
git subtree push --prefix dist origin gh-pages
```

#### 2️⃣ 服务器部署

##### Docker 部署
```dockerfile
# Dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# 构建并运行
docker build -t supply-chain-platform .
docker run -p 80:80 supply-chain-platform
```

##### 传统服务器部署
```bash
# 构建项目
pnpm build

# 将 dist/ 目录上传到服务器
scp -r dist/* user@server:/var/www/html/

# 配置 Nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 🔧 部署配置

#### 环境变量设置

生产环境需要配置的环境变量：

```bash
# Vercel/Netlify 环境变量
VITE_APP_TITLE="供应链知识管理平台"
VITE_API_BASE_URL="https://your-api-domain.com"
```

#### 性能优化配置

在 `vite.config.ts` 中添加优化选项：

```typescript
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          antd: ['antd'],
          utils: ['lucide-react', 'framer-motion']
        }
      }
    },
    sourcemap: false,  // 生产环境关闭 sourcemap
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true  // 移除 console 语句
      }
    }
  }
})
```

### 🔍 部署验证

部署后验证清单：

- ✅ 页面正常加载和路由跳转
- ✅ 文档能够正确加载和显示
- ✅ SVG图表正常渲染  
- ✅ 响应式布局在各设备正常
- ✅ 搜索和筛选功能正常
- ✅ 性能指标符合预期（Lighthouse 90+）

---

## 🧑‍💻 开发规范

### 📋 代码规范

#### TypeScript 规范
```typescript
// ✅ 推荐：明确的类型定义
interface DocumentInfo {
  id: string;
  title: string;
  description: string;
  filePath: string;
  category: string;
  tags: string[];
}

// ❌ 避免：使用 any 类型
const data: any = {};

// ✅ 推荐：使用泛型和联合类型
type Status = 'loading' | 'success' | 'error';
```

#### React 组件规范
```typescript
// ✅ 推荐：函数组件 + TypeScript
interface Props {
  title: string;
  onClose?: () => void;
}

const Modal: React.FC<Props> = ({ title, onClose }) => {
  return <div>{title}</div>;
};

// ✅ 推荐：使用 memo 优化性能
export default React.memo(Modal);
```

#### CSS/Tailwind 规范
```tsx
// ✅ 推荐：语义化的 class 组合
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  
// ✅ 推荐：使用 clsx 处理条件样式
className={clsx(
  'base-styles',
  isActive && 'active-styles',
  size === 'large' && 'large-styles'
)}

// ❌ 避免：过长的 className
<div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white font-bold text-2xl">
```

### 📁 文件组织规范

#### 目录命名
- **组件目录**: PascalCase (`components/DomainCard/`)
- **页面目录**: PascalCase (`pages/SupplyChain/`)
- **工具目录**: camelCase (`utils/formatDate/`)
- **资源目录**: kebab-case (`assets/icons/`)

#### 文件命名
- **组件文件**: `ComponentName.tsx`
- **页面文件**: `PageName.tsx`  
- **工具文件**: `utilityName.ts`
- **类型文件**: `types.ts` 或 `ComponentName.types.ts`
- **样式文件**: `ComponentName.module.css`

#### 导入顺序
```typescript
// 1. React 相关
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// 2. 第三方库
import { Link } from 'react-router-dom';
import { Search, Book } from 'lucide-react';

// 3. 内部模块 (按路径层级)
import MarkdownViewer from '@/components/MarkdownViewer';
import { useAppStore } from '@/store/useAppStore';
import { DocumentInfo } from '@/types/document';
```

### 🔧 Git 提交规范

#### Commit Message 格式
```bash
<type>(<scope>): <subject>

<body>

<footer>
```

#### Commit 类型
- `feat`: 新功能
- `fix`: Bug 修复  
- `docs`: 文档更新
- `style`: 样式修改（不影响功能）
- `refactor`: 重构代码
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建工具、依赖更新

#### 示例
```bash
feat(components): 新增 DocumentViewer 组件

- 支持 Markdown 文档渲染
- 添加文档元信息展示
- 集成回到顶部功能

Closes #123
```

### 📊 性能规范

#### 组件性能
```typescript
// ✅ 使用 React.memo 避免不必要的重渲染
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{data.title}</div>;
});

// ✅ 使用 useMemo 缓存计算结果
const filteredDocs = useMemo(() => {
  return documents.filter(doc => doc.category === selectedCategory);
}, [documents, selectedCategory]);

// ✅ 使用 useCallback 缓存函数
const handleClick = useCallback((id: string) => {
  onDocumentSelect(id);
}, [onDocumentSelect]);
```

#### 资源优化
- **图片**: 优先使用 SVG，大图使用 WebP 格式
- **字体**: 使用 font-display: swap 避免阻塞渲染
- **代码分割**: 按页面或功能模块进行代码分割

### 🔒 安全规范

#### 敏感信息管理
```bash
// ✅ 使用环境变量
VITE_API_KEY=your-api-key

// ❌ 硬编码在代码中
const API_KEY = 'sk-1234567890';
```

#### XSS 防护
```typescript
// ✅ 使用 dangerouslySetInnerHTML 时要格外小心
import DOMPurify from 'dompurify';

const safeHTML = DOMPurify.sanitize(htmlContent);
<div dangerouslySetInnerHTML={{ __html: safeHTML }} />
```

---

## 🤝 贡献指南

### 🚀 快速开始贡献

#### 1️⃣ Fork 和 Clone
```bash
# Fork 项目到你的 GitHub 账户
# 然后 Clone 到本地
git clone https://github.com/your-username/metric_management_platform.git
cd metric_management_platform

# 添加上游仓库
git remote add upstream https://github.com/original-repo/metric_management_platform.git
```

#### 2️⃣ 创建功能分支
```bash
# 从 main 分支创建新分支
git checkout -b feature/your-feature-name

# 或者修复 Bug
git checkout -b fix/your-bug-fix
```

#### 3️⃣ 开发和测试
```bash
# 安装依赖
pnpm install

# 启动开发环境
pnpm dev

# 运行代码检查
pnpm lint

# 类型检查
pnpm check
```

#### 4️⃣ 提交和推送
```bash
# 添加修改的文件
git add .

# 提交（遵循提交规范）
git commit -m "feat(components): 添加新的文档搜索组件"

# 推送到你的 Fork
git push origin feature/your-feature-name
```

#### 5️⃣ 创建 Pull Request
1. 前往 GitHub 创建 Pull Request
2. 填写详细的 PR 描述
3. 等待 Code Review
4. 根据反馈进行修改

### 📋 贡献类型

#### 🐛 Bug 修复
- 在 Issues 中报告 Bug
- 提供复现步骤和环境信息
- 创建修复分支并提交 PR
- 添加相应的测试用例

#### ✨ 新功能开发
- 先在 Issues 中讨论功能需求
- 获得维护者同意后开始开发
- 遵循现有的设计模式和代码规范
- 编写相应的文档和测试

#### 📚 文档改进
- 修正文档中的错误
- 添加使用示例和最佳实践
- 改进 API 文档和注释
- 翻译文档到其他语言

#### 🎨 UI/UX 改进
- 提升用户体验
- 优化界面设计
- 改进无障碍性
- 增强响应式布局

### 📝 PR 审查清单

#### 代码质量
- [ ] 代码遵循项目的编码规范
- [ ] 通过所有 ESLint 检查
- [ ] TypeScript 类型定义完整
- [ ] 没有 console.log 等调试代码

#### 功能完整性  
- [ ] 功能按预期工作
- [ ] 处理了边界情况和异常
- [ ] 不会破坏现有功能
- [ ] 性能没有明显退化

#### 文档和测试
- [ ] 更新了相关文档
- [ ] 添加了适当的注释
- [ ] 包含必要的测试用例
- [ ] README 或 CHANGELOG 已更新

#### UI/UX
- [ ] 界面在各设备上正常显示
- [ ] 遵循设计系统和风格指南
- [ ] 具备良好的无障碍性
- [ ] 加载状态和错误处理友好

### 🏆 贡献者识别

#### 贡献者徽章
我们为不同类型的贡献者提供识别徽章：

- 🥇 **核心贡献者**: 长期活跃的重要贡献者  
- 🐛 **Bug 猎手**: 发现和修复重要 Bug
- 📚 **文档专家**: 显著改进项目文档
- 🎨 **设计师**: 改进 UI/UX 设计
- 🌍 **本地化专家**: 翻译和国际化贡献

#### 贡献统计
- 所有贡献者将在 README 中获得署名
- 定期发布贡献者统计报告
- 在项目 Release Notes 中感谢贡献者

### 🤔 获得帮助

#### 社区支持
- **GitHub Issues**: 报告 Bug 和功能请求
- **GitHub Discussions**: 一般讨论和问答
- **Code Review**: 在 PR 中获得代码反馈

#### 联系维护者
如果你有以下需求：
- 讨论重大功能变更
- 成为长期贡献者
- 报告安全漏洞

请通过以下方式联系：
- 📧 Email: [维护者邮箱]
- 💬 GitHub: @[维护者用户名]

### 📜 行为准则

我们致力于营造一个开放、友好、多元化和包容的社区环境：

#### ✅ 我们鼓励
- 对新手友好和耐心
- 建设性的讨论和反馈
- 分享知识和经验
- 尊重不同的观点和经验

#### ❌ 我们不容忍
- 人身攻击或骚扰行为
- 歧视性言论
- 垃圾信息或广告
- 恶意行为或破坏

违反行为准则的行为将被警告或禁止参与社区。

---

## 🧪 测试与质量保障

### 🔍 代码质量工具

#### ESLint 配置
项目使用 ESLint 进行代码质量检查：

```bash
# 运行 ESLint 检查
pnpm lint

# 自动修复可修复的问题
pnpm lint --fix
```

**ESLint 规则覆盖范围**：
- TypeScript 类型安全
- React Hooks 最佳实践  
- 代码风格一致性
- 潜在 Bug 检测
- 性能优化提示

#### TypeScript 严格模式
```json
// tsconfig.json 严格配置
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noImplicitReturns": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

### 🧪 测试策略

#### 测试类型和覆盖范围

| 测试类型 | 工具 | 覆盖范围 | 目标覆盖率 |
|----------|------|----------|------------|
| **单元测试** | Jest + Testing Library | 组件逻辑、工具函数 | 80%+ |
| **集成测试** | Testing Library | 页面交互、数据流 | 70%+ |
| **E2E测试** | Playwright | 关键用户流程 | 核心功能100% |
| **视觉回归** | Chromatic | UI组件外观 | 重要组件100% |

#### 测试命令
```bash
# 运行所有测试
pnpm test

# 监听模式运行测试
pnpm test:watch

# 生成覆盖率报告  
pnpm test:coverage

# 运行 E2E 测试
pnpm test:e2e

# 视觉测试
pnpm test:visual
```

#### 单元测试示例
```typescript
// components/__tests__/DomainCard.test.tsx
import { render, screen } from '@testing-library/react';
import { DomainCard } from '../DomainCard';

describe('DomainCard', () => {
  const mockProps = {
    title: '供应链规划',
    description: '需求预测与主计划',
    icon: 'Target',
    color: 'blue',
    gradient: 'from-blue-500 to-blue-700'
  };

  it('renders card with correct title and description', () => {
    render(<DomainCard {...mockProps} />);
    
    expect(screen.getByText('供应链规划')).toBeInTheDocument();
    expect(screen.getByText('需求预测与主计划')).toBeInTheDocument();
  });

  it('applies correct gradient classes', () => {
    render(<DomainCard {...mockProps} />);
    
    const card = screen.getByRole('article');
    expect(card).toHaveClass('from-blue-500', 'to-blue-700');
  });
});
```

### 🚀 性能监控

#### 性能指标目标

| 指标 | 目标值 | 测量工具 |
|------|--------|----------|
| **首次内容绘制 (FCP)** | < 1.5s | Lighthouse |
| **最大内容绘制 (LCP)** | < 2.5s | Lighthouse |
| **首次输入延迟 (FID)** | < 100ms | Web Vitals |
| **累积布局偏移 (CLS)** | < 0.1 | Web Vitals |
| **Lighthouse 评分** | > 90 | CI/CD 自动检查 |

#### 性能监控工具
```bash
# 本地性能分析
pnpm build
pnpm preview
# 然后使用 Chrome DevTools 的 Lighthouse

# Bundle 分析
pnpm build:analyze

# 生产环境性能监控
# 集成 Web Vitals 到应用中
```

#### Bundle 大小控制
```typescript
// vite.config.ts - Bundle 分析配置
import { defineConfig } from 'vite';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    // 生成 bundle 分析报告
    visualizer({
      filename: 'dist/bundle-analysis.html',
      open: true
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['antd', 'lucide-react'],
          'router': ['react-router-dom']
        }
      }
    }
  }
});
```

### 🔒 安全测试

#### 安全扫描工具
```bash
# 依赖漏洞扫描
npm audit

# 自动修复已知漏洞
npm audit fix

# 高级安全扫描 (可选)
npx snyk test
```

#### 安全检查清单
- [ ] 无已知的高危依赖漏洞
- [ ] 敏感信息不在代码中硬编码
- [ ] 使用 HTTPS 进行所有外部请求
- [ ] 正确配置 CSP 头部
- [ ] 输入验证和 XSS 防护

### 📊 持续集成 (CI)

#### GitHub Actions 工作流
```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: TypeScript check
        run: pnpm check
      
      - name: Lint check  
        run: pnpm lint
      
      - name: Run tests
        run: pnpm test:coverage
      
      - name: Build check
        run: pnpm build
      
      - name: Lighthouse CI
        run: pnpm lighthouse:ci
```

#### 质量门控
每次 Pull Request 都必须通过：
- ✅ TypeScript 类型检查
- ✅ ESLint 代码规范检查  
- ✅ 单元测试通过率 > 80%
- ✅ 构建成功无错误
- ✅ Lighthouse 性能评分 > 90

### 📈 质量指标监控

#### 代码质量趋势
- **技术债务**: 通过 SonarQube 监控
- **复杂度**: 圈复杂度和认知复杂度跟踪
- **重复代码**: 代码重复率控制在 < 3%
- **测试覆盖率**: 趋势图和覆盖率报告

#### 发布质量保障
```bash
# 发布前质量检查脚本
#!/bin/bash
echo "🔍 运行发布前质量检查..."

# 1. 依赖检查
pnpm audit --audit-level high

# 2. 类型检查  
pnpm check

# 3. 代码规范
pnpm lint

# 4. 单元测试
pnpm test:coverage

# 5. E2E 测试
pnpm test:e2e

# 6. 构建测试
pnpm build

# 7. 性能检查
pnpm lighthouse:ci

echo "✅ 质量检查通过，可以发布！"
```

---

## ❓ 常见问题 FAQ

### 🚀 安装和启动问题

#### Q: 安装依赖时出现网络超时错误？
**A: 网络问题解决方案**
```bash
# 1. 使用国内镜像源
pnpm config set registry https://registry.npmmirror.com

# 2. 或者使用 cnpm
npm install -g cnpm --registry=https://registry.npmmirror.com
cnpm install

# 3. 使用代理（如果有）
pnpm config set proxy http://proxy.company.com:8080
pnpm config set https-proxy http://proxy.company.com:8080
```

#### Q: 启动时端口冲突如何解决？
**A: 端口配置方案**
```bash
# 方法1: 使用其他端口启动
pnpm dev --port 3000

# 方法2: 修改 vite.config.ts
export default defineConfig({
  server: {
    port: 3000,
    strictPort: true  // 端口被占用时不自动尝试其他端口
  }
})

# 方法3: 查找并关闭占用端口的进程
# Windows
netstat -ano | findstr :5173
taskkill /PID <进程ID> /F

# macOS/Linux  
lsof -i :5173
kill -9 <进程ID>
```

#### Q: TypeScript 类型错误如何处理？
**A: 类型问题排查**
```bash
# 1. 清理并重装依赖
rm -rf node_modules package-lock.json
pnpm install

# 2. 重启 TypeScript 服务 (VS Code)
Ctrl+Shift+P -> "TypeScript: Restart TS Server"

# 3. 检查类型定义
pnpm check --noEmit

# 4. 更新类型定义包
pnpm update @types/node @types/react @types/react-dom
```

### 📄 文档相关问题  

#### Q: 文档加载失败或显示空白？
**A: 文档路径检查**
```typescript
// 1. 检查文件路径是否正确
// 文档应放在 public/documents/ 目录下
public/
└── documents/
    ├── CVTE供应链管理知识库.md
    ├── 供应链域术语.md
    └── ...

// 2. 检查 DocumentViewer.tsx 中的路径映射
const documentMap: Record<string, DocumentInfo> = {
  'cvte-supply-chain-knowledge': {
    filePath: 'CVTE供应链管理知识库.md',  // 确保文件名完全匹配
    // ...
  }
}

// 3. 检查文档 ID 和 URL 路径匹配
// URL: /documents/cvte-supply-chain-knowledge
// ID: cvte-supply-chain-knowledge
```

#### Q: Markdown 渲染样式异常？
**A: 样式问题解决**
```css
/* 在 index.css 中添加 Markdown 样式重置 */
.markdown-content h1,
.markdown-content h2,
.markdown-content h3 {
  color: inherit !important;
  margin-top: 2rem !important;
  margin-bottom: 1rem !important;
}

.markdown-content p {
  margin-bottom: 1rem !important;
  line-height: 1.6 !important;
}

.markdown-content code {
  background: rgba(255, 255, 255, 0.1) !important;
  padding: 0.2rem 0.4rem !important;
  border-radius: 0.25rem !important;
}
```

#### Q: 如何添加新的文档？
**A: 添加文档步骤**
```bash
# 1. 将 Markdown 文件放到 public/documents/
public/documents/新文档.md

# 2. 在 DocumentViewer.tsx 中添加映射
const documentMap: Record<string, DocumentInfo> = {
  'new-document-id': {
    id: 'new-document-id',
    title: '新文档标题',
    description: '文档描述',
    filePath: '新文档.md',
    category: '文档分类',
    tags: ['标签1', '标签2']
  }
}

# 3. 在 Knowledge.tsx 中添加到文档列表
const documents: Document[] = [
  {
    id: 'new-document-id',
    title: '新文档标题',
    path: 'new-document-id',
    // ...其他属性
  }
]
```

### 🎨 样式和布局问题

#### Q: 响应式布局在移动设备显示异常？  
**A: 响应式问题排查**
```html
<!-- 1. 确保 HTML 中有 viewport meta 标签 -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- 2. 检查 Tailwind 响应式类的使用 -->
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  <!-- 内容 -->
</div>

<!-- 3. 使用 Chrome DevTools 调试 -->
<!-- F12 -> 设备模拟器 -> 选择目标设备 -->
```

#### Q: 深色模式切换不生效？
**A: 主题切换实现**
```typescript
// useTheme.ts
export const useTheme = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  
  useEffect(() => {
    // 从 localStorage 读取保存的主题
    const saved = localStorage.getItem('theme') as 'light' | 'dark';
    if (saved) setTheme(saved);
  }, []);
  
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // 切换根元素的 class
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };
  
  return { theme, toggleTheme };
};
```

### 🔧 性能优化问题

#### Q: 页面加载缓慢如何优化？
**A: 性能优化策略**
```typescript
// 1. 使用 React.lazy 进行代码分割
const DocumentViewer = lazy(() => import('./pages/DocumentViewer'));
const SupplyChain = lazy(() => import('./pages/SupplyChain'));

// 2. 使用 Suspense 包装
<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/documents/:id" element={<DocumentViewer />} />
  </Routes>
</Suspense>

// 3. 优化图片加载
<img 
  src={imageSrc}
  loading="lazy"  // 懒加载
  alt="描述"
/>

// 4. 使用 useMemo 缓存计算结果
const filteredDocs = useMemo(() => {
  return documents.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [documents, searchTerm]);
```

#### Q: Bundle 体积过大如何处理？
**A: Bundle 优化方案**
```typescript
// vite.config.ts 优化配置
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // 将大型库分离到独立 chunk
          'react': ['react', 'react-dom'],
          'antd': ['antd'],
          'framer-motion': ['framer-motion'],
          'markdown': ['react-markdown', 'remark-gfm', 'rehype-highlight']
        }
      }
    }
  }
});

// 使用 Bundle 分析
pnpm add -D rollup-plugin-visualizer
// 构建后查看 dist/bundle-analysis.html
```

### 🔒 部署相关问题

#### Q: 部署到子路径时路由不工作？
**A: 子路径部署配置**
```typescript
// vite.config.ts
export default defineConfig({
  base: '/metric_management_platform/',  // 设置基础路径
});

// App.tsx 中的 Router 配置
<BrowserRouter basename="/metric_management_platform">
  <Routes>
    {/* 路由配置 */}
  </Routes>
</BrowserRouter>

// Nginx 配置
location /metric_management_platform/ {
    alias /var/www/html/;
    try_files $uri $uri/ /metric_management_platform/index.html;
}
```

#### Q: 静态资源加载失败？
**A: 资源路径配置**
```typescript
// 确保静态资源使用正确的基础路径
// ❌ 错误的绝对路径
<img src="/images/logo.svg" />

// ✅ 正确的相对路径或使用 import
import logoSvg from '/images/logo.svg';
<img src={logoSvg} />

// 或者使用 public 目录
<img src="./images/logo.svg" />
```

### 🔍 调试和开发工具

#### Q: 如何调试 React 组件状态？
**A: 调试工具使用**
```typescript
// 1. 安装 React DevTools 浏览器扩展

// 2. 使用 console.log 调试状态
useEffect(() => {
  console.log('Document state:', { document, loading });
}, [document, loading]);

// 3. 使用 React DevTools Profiler
// 在组件上右键 -> "Inspect" -> "Profiler" 标签

// 4. 使用 Zustand devtools
import { devtools } from 'zustand/middleware';

export const useAppStore = create<AppState>()(
  devtools(
    (set, get) => ({
      // store implementation
    }),
    { name: 'app-store' }  // 在 Redux DevTools 中显示
  )
);
```

### 📞 获取更多帮助

如果以上 FAQ 无法解决你的问题，可以通过以下方式获取帮助：

1. **🔍 搜索现有 Issues**: [GitHub Issues](https://github.com/your-repo/issues)
2. **💬 创建新 Issue**: 详细描述问题和复现步骤
3. **📚 查看文档**: 检查相关技术文档
4. **👥 社区讨论**: [GitHub Discussions](https://github.com/your-repo/discussions)

**创建 Issue 时请包含**：
- 操作系统和浏览器版本
- Node.js 和包管理器版本
- 错误信息和堆栈跟踪
- 复现步骤
- 期望行为和实际行为对比

---

## 📜 许可证

### 📋 许可协议

本项目采用 **MIT 许可证** 进行授权。

### 📖 许可内容

```
MIT License

Copyright (c) 2024 CVTE 供应链知识管理平台

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 🎯 许可范围

#### ✅ 允许的使用
- **商业使用**: 可用于商业项目和产品
- **修改**: 可以修改源代码
- **分发**: 可以分发原始或修改后的代码
- **私人使用**: 可以私人使用和修改
- **专利使用**: 授予专利使用权

#### 📋 使用条件
- **包含许可证**: 分发时必须包含原始许可证
- **包含版权声明**: 必须保留原始版权声明
- **声明变更**: 如有修改需要声明变更内容

#### ❌ 免责声明
- **无担保**: 软件按"原样"提供，不提供任何担保
- **无责任**: 作者不承担使用软件造成的任何损失责任

### 🏗️ 第三方依赖许可

本项目使用的主要第三方库及其许可证：

| 依赖包 | 许可证 | 用途 |
|--------|--------|------|
| React | MIT | 前端框架 |
| Ant Design | MIT | UI 组件库 |
| Tailwind CSS | MIT | CSS 框架 |
| Vite | MIT | 构建工具 |
| TypeScript | Apache-2.0 | 类型系统 |
| Zustand | MIT | 状态管理 |
| React Router | MIT | 路由管理 |
| Framer Motion | MIT | 动画库 |
| Lucide React | ISC | 图标库 |
| React Markdown | MIT | Markdown 渲染 |

所有第三方依赖的完整许可信息请参考其各自的 `LICENSE` 文件。

### 🤝 贡献者许可

通过向本项目提交贡献，您同意：

1. **授权**: 您的贡献将按照本项目的 MIT 许可证进行授权
2. **原创性**: 您确认贡献内容是您的原创作品或您有权授权使用
3. **责任**: 您对贡献内容的合法性负责
4. **署名**: 您的贡献将在项目中获得适当署名

### 📞 许可证相关问题

如果您对许可证有任何疑问：

- **法律咨询**: 建议咨询专业法律顾问
- **使用指导**: 可在 GitHub Issues 中询问
- **商业合作**: 通过邮件联系项目维护者

### 🔗 相关资源

- [MIT 许可证官方文档](https://opensource.org/licenses/MIT)
- [开源许可证选择指南](https://choosealicense.com/)
- [GitHub 许可证说明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)

---

<div align="center">

### 🙏 致谢

感谢所有为项目做出贡献的开发者和社区成员！

**Made with ❤️ by CVTE Supply Chain Team**

[⭐ Star this project](https://github.com/your-repo/metric_management_platform) | [🐛 Report Bug](https://github.com/your-repo/issues) | [💡 Request Feature](https://github.com/your-repo/issues)

</div>
