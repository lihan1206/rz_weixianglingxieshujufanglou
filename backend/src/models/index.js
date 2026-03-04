const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME || 'dlp_system',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || 'root',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        charset: 'utf8mb4',
        dialectOptions: {
            charset: 'utf8mb4',
            collation: 'utf8mb4_unicode_ci',
        },
        logging: false, // 禁用日志以保持标准输出整洁
        define: {
            underscored: true,
            timestamps: true,
        },
    }
);

const Role = sequelize.define('Role', {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    permissions: { type: DataTypes.JSON },
}, { tableName: 'roles' });

const User = sequelize.define('User', {
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    role_id: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'users' });

const SensitiveRule = sequelize.define('SensitiveRule', {
    name: { type: DataTypes.STRING, allowNull: false },
    pattern: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
}, { tableName: 'sensitive_rules' });

const DataClassification = sequelize.define('DataClassification', {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    level: { type: DataTypes.INTEGER, allowNull: false },
    description: { type: DataTypes.TEXT },
}, { tableName: 'data_classification', timestamps: false });

const DataLog = sequelize.define('DataLog', {
    user_id: { type: DataTypes.INTEGER },
    action: { type: DataTypes.STRING, allowNull: false },
    data_id: { type: DataTypes.STRING },
    details: { type: DataTypes.TEXT },
    ip_address: { type: DataTypes.STRING },
    terminal_device: { type: DataTypes.STRING },
}, { tableName: 'data_access_logs', updatedAt: false, createdAt: 'timestamp' });

const Policy = sequelize.define('Policy', {
    name: { type: DataTypes.STRING, allowNull: false },
    rule_type: { type: DataTypes.STRING, allowNull: false },
    action: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: 'active' },
}, { tableName: 'dlp_policies' });

const Alert = sequelize.define('Alert', {
    policy_id: { type: DataTypes.INTEGER },
    user_id: { type: DataTypes.INTEGER },
    event_details: { type: DataTypes.TEXT },
    status: { type: DataTypes.STRING, defaultValue: 'pending' },
}, { tableName: 'detection_alerts', updatedAt: false, createdAt: 'event_time' });

// Associations
User.belongsTo(Role, { foreignKey: 'role_id' });
Role.hasMany(User, { foreignKey: 'role_id' });

Alert.belongsTo(Policy, { foreignKey: 'policy_id' });
Alert.belongsTo(User, { foreignKey: 'user_id' });

module.exports = {
    sequelize,
    Role,
    User,
    SensitiveRule,
    DataClassification,
    DataLog,
    Policy,
    Alert,
};
