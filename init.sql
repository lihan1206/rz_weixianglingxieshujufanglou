-- 设置字符集
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- 初始化维响零泄数据防泄漏系统数据库
CREATE DATABASE IF NOT EXISTS dlp_system DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dlp_system;

-- 1. 角色表
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    permissions JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. 用户表
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
);

-- 3. 敏感数据识别规则表
CREATE TABLE IF NOT EXISTS sensitive_rules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    pattern VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. 数据分类表
CREATE TABLE IF NOT EXISTS data_classification (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    level INT NOT NULL, -- 级别越高越机密
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. 数据源配置表
CREATE TABLE IF NOT EXISTS data_sources (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    connection_string VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. 数据访问日志表
CREATE TABLE IF NOT EXISTS data_access_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    data_id VARCHAR(100),
    details TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    terminal_device VARCHAR(255)
);

-- 7. DLP策略表
CREATE TABLE IF NOT EXISTS dlp_policies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    rule_type VARCHAR(50) NOT NULL,
    action VARCHAR(50) NOT NULL, -- 如 block, alert, log
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 8. 告警日志表
CREATE TABLE IF NOT EXISTS detection_alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    policy_id INT,
    user_id INT,
    event_details TEXT,
    event_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'pending' -- pending, resolved, ignored
);

-- 插入种子数据
INSERT INTO roles (name, permissions) VALUES 
('管理员', '["ALL"]'),
('安全员', '["READ_ALL", "MANAGE_RULES", "VIEW_ALERTS"]'),
('普通用户', '["READ_OWN"]');

-- 密码为 123456 的 bcrypt hash: $2b$10$xyz... 
-- 为了简便，可以先插入并在后端验证时不比较或者使用一个硬编码的hash（使用 Bcrypt，123456加密后通常是对应的格式。下面是一个通用的123456的bcrypt hash）
INSERT INTO users (username, password_hash, role_id) VALUES 
('admin', '$2a$10$wBma/YmOOMiRTYh5n.I0quxZqW.44/vT2jUQK74lY15yT1M6uC7A.', 1),
('security', '$2a$10$wBma/YmOOMiRTYh5n.I0quxZqW.44/vT2jUQK74lY15yT1M6uC7A.', 2);

INSERT INTO data_classification (name, level, description) VALUES
('公开', 1, '可以对外部公开的数据'),
('内部', 2, '仅限公司内部员工访问的数据'),
('机密', 3, '仅限特定部门或高层人员访问的数据'),
('绝密', 4, '生死攸关的最高机密数据');

INSERT INTO sensitive_rules (name, pattern, type, description) VALUES
('身份证号识别', '^[1-9]\\d{5}(18|19|20)\\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\\d{3}[0-9Xx]$', 'REGEX', '中国大陆第二代身份证号码'),
('手机号识别', '^1[3-9]\\d{9}$', 'REGEX', '中国大陆手机号'),
('银行卡号识别', '^([1-9]{1})(\\d{14}|\\d{18})$', 'REGEX', '国内标准银行卡号');

INSERT INTO dlp_policies (name, rule_type, action, status) VALUES
('禁止复制身份证号', '身份证号识别', 'block', 'active'),
('手机号发送告警', '手机号识别', 'alert', 'active');

INSERT INTO detection_alerts (policy_id, user_id, event_details, status) VALUES
(1, 2, '尝试复制包含身份证号的文件', 'pending'),
(2, 2, '通过邮件发送大量手机号列表', 'resolved');
