const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authController = require('./controllers/authController');
const ruleController = require('./controllers/ruleController');
const { Alert, DataLog } = require('./models');

const app = express();

app.use(cors());
app.use(express.json());

// Auth
app.post('/api/auth/login', authController.login);

// Rules
app.get('/api/rules', ruleController.getRules);
app.post('/api/rules', ruleController.createRule);
app.delete('/api/rules/:id', ruleController.deleteRule);

// Logs & Alerts (Simple List)
app.get('/api/logs', async (req, res) => {
    const logs = await DataLog.findAll({ limit: 50, order: [['timestamp', 'DESC']] });
    res.json(logs);
});

app.get('/api/alerts', async (req, res) => {
    const alerts = await Alert.findAll({ limit: 50, order: [['event_time', 'DESC']] });
    res.json(alerts);
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Retry DB connection with backoff and then start server
const PORT = process.env.PORT || 8000;

const connectWithRetry = (retries = 10, delay = 3000) => {
    sequelize.authenticate()
        .then(() => {
            console.log('[DLP] Database connected successfully.');
            app.listen(PORT, '0.0.0.0', () => {
                console.log(`[DLP] Backend server running on port ${PORT}`);
            });
        })
        .catch(err => {
            if (retries === 0) {
                console.error('[DLP] Fatal: Could not connect to database after retries.', err.message);
                process.exit(1);
            }
            console.warn(`[DLP] DB not ready yet, retrying in ${delay / 1000}s... (${retries} attempts left)`);
            setTimeout(() => connectWithRetry(retries - 1, delay), delay);
        });
};

connectWithRetry();
