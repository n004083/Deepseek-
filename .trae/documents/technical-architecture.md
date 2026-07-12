# 智能惠农信贷系统 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    Browser["浏览器"] --> HTML["HTML 页面"]
    HTML --> CSS["TailWind CSS 样式"]
    HTML --> JS["JavaScript 交互"]
    JS --> LocalStorage["本地存储 (localStorage)"]
    CSS --> CDN["TailWind CDN"]
```

本项目为纯前端静态网站，采用 HTML + TailWind CSS + JavaScript 技术栈，无需后端服务器，数据通过 localStorage 进行模拟存储。

## 2. 技术说明

- **前端框架**：原生 HTML5 + CSS3 + JavaScript (ES6+)
- **CSS 框架**：TailWind CSS v3（通过 CDN 引入）
- **图标库**：Lucide Icons（通过 CDN 引入）
- **图表库**：Chart.js（通过 CDN 引入）
- **数据存储**：浏览器 localStorage（模拟后端数据）
- **构建工具**：无需构建工具，纯静态页面

## 3. 页面路由定义

| 页面文件 | 页面名称 | 说明 |
|-------|---------|------|
| index.html | 首页 | 新闻轮播、贷款产品、计算器、政策资讯 |
| loans.html | 贷款页面 | 产品列表、发布需求、智能匹配、贷款申请 |
| news.html | 新闻资讯 | 农业资讯、助农贷款资讯列表 |
| profile.html | 个人中心 | 个人信息、贷款申请管理 |
| bank.html | 银行中心 | 产品管理、审批管理、需求查看 |
| admin.html | 管理员中心 | 信用管理、用户管理、数据监测 |

## 4. 目录结构

```
/
├── index.html              # 首页
├── loans.html              # 贷款页面
├── news.html               # 新闻资讯
├── profile.html            # 个人中心
├── bank.html               # 银行中心
├── admin.html              # 管理员中心
├── css/
│   └── style.css           # 自定义样式
├── js/
│   ├── main.js             # 通用脚本
│   ├── data.js             # 模拟数据
│   ├── calculator.js       # 贷款计算器
│   └── charts.js           # 图表相关
└── assets/
    └── images/             # 图片资源
```

## 5. 数据模型

### 5.1 贷款产品 (LoanProduct)
```javascript
{
  id: string,
  name: string,
  bankName: string,
  interestRate: number,      // 年利率 %
  maxAmount: number,         // 最高额度（万元）
  term: string,              // 期限
  description: string,
  requirements: string[],    // 申请条件
  features: string[],        // 产品特点
  category: string,          // 分类：种植业/养殖业/农机/其他
  icon: string               // 图标名称
}
```

### 5.2 贷款申请 (LoanApplication)
```javascript
{
  id: string,
  productId: string,
  productName: string,
  applicantName: string,
  idCard: string,
  phone: string,
  address: string,
  amount: number,
  term: number,
  purpose: string,
  status: string,            // pending/approved/rejected
  submitDate: string,
  approveDate: string | null
}
```

### 5.3 新闻资讯 (News)
```javascript
{
  id: string,
  title: string,
  summary: string,
  category: string,          // 农业资讯/助农贷款/政策法规
  date: string,
  source: string,
  image: string
}
```

### 5.4 用户 (User)
```javascript
{
  id: string,
  username: string,
  name: string,
  phone: string,
  role: string,              // farmer/bank/admin
  creditScore: number,
  avatar: string
}
```

## 6. 核心功能实现方案

### 6.1 新闻轮播
- 使用原生 JavaScript 实现自动轮播
- 支持左右箭头切换和指示器点击
- 平滑过渡动画

### 6.2 贷款计算器
- 实时计算月供和总利息
- 支持等额本息还款方式
- 滑块 + 输入框双重交互

### 6.3 智能匹配
- 根据用户输入的贷款金额、期限、用途筛选产品
- 按匹配度排序展示
- 简单的评分算法

### 6.4 表单验证
- 实时表单验证
- 错误提示
- 提交前校验

### 6.5 数据持久化
- 使用 localStorage 存储用户数据、申请记录
- 页面加载时读取数据
- 模拟后端 API 延迟
