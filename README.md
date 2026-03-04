# 维响零泄数据防泄漏系统（DLP System）

企业级数据防泄漏平台，实现数据识别、监控、加密、拦截与审计的全链路防护。

## 🛠 技术栈
- **Frontend**: React 18 + Vite + Ant Design 5 + Tailwind CSS + ECharts
- **Backend**: Node.js 20 + Express + Sequelize ORM
- **Database**: MySQL 8.0
- **容器化**: Docker + Docker Compose

---

## 🚀 启动指南（How to Run）

1. 确保 **Docker Desktop** 已启动并正在运行。
2. 在项目根目录执行：

```sh
docker compose up --build
```

3. 等待所有容器构建并启动完成（首次构建约 3-5 分钟）。

---

## 🔗 服务地址（Services）

| 服务 | 地址 |
|---|---|
| 前端界面 | http://localhost:3000 |
| 后端 API | http://localhost:8000/api/health |
| 数据库 | localhost:3306（user: root / pass: root） |

---

## 🧪 测试账号

| 账号 | 密码 | 角色 |
|---|---|---|
| admin | 123456 | 管理员 |
| security | 123456 | 安全员 |

---

## 📦 功能模块

- **仪表盘**：实时统计、趋势图表、风险事件列表
- **敏感规则管理**：添加/删除正则、关键词等识别规则（删除含二次确认）
- **审计日志**：安全事件记录、支持 CSV 导出
- **系统设置**：安全策略配置、告警通知渠道设置
