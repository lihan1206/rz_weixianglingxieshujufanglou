const { SensitiveRule } = require('../models');

const getRules = async (req, res) => {
    try {
        const rules = await SensitiveRule.findAll();
        res.json(rules);
    } catch (error) {
        res.status(500).json({ message: '获取规则失败' });
    }
};

const createRule = async (req, res) => {
    try {
        const rule = await SensitiveRule.create(req.body);
        res.status(201).json(rule);
    } catch (error) {
        res.status(400).json({ message: '创建失败', error: error.message });
    }
};

const deleteRule = async (req, res) => {
    try {
        const { id } = req.params;
        await SensitiveRule.destroy({ where: { id } });
        res.json({ message: '删除成功' });
    } catch (error) {
        res.status(500).json({ message: '删除失败' });
    }
};

module.exports = { getRules, createRule, deleteRule };
