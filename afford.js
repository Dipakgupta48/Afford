const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// 🔍 Logging Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    console.log('Headers:', req.headers);
    console.log('Body:', req.body);
    next();
});

// 📝 Register Route
app.post('/register', async (req, res) => {
    try {
        const response = await axios.post('http://20.244.56.144/evaluation-service/register/', req.body);
        console.log('Register Response:', response.data);
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error('Register Error:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({ error: 'Registration failed' });
    }
});

// 🔐 Auth Route
app.post('/auth', async (req, res) => {
    try {
        const response = await axios.post('http://20.244.56.144/evaluation-service/auth', req.body);
        console.log('Auth Response:', response.data);
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error('Auth Error:', error.response?.data || error.message);
        res.status(error.response?.status || 500).json({ error: 'Authentication failed' });
    }
});

// 🚀 Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
