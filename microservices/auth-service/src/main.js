const express = require('express');
const { loginAPI } = require('./infrastructure/http/authController');

const app = express();
const PORT = process.env.PORT || 3002; // Dinámico para GCP

app.use(express.json());

// Endpoint de monitoreo para GCP Cloud Run
app.get('/health', (req, res) => {
    res.status(200).json({ status: "UP", service: "auth-service" });
});

// Ruta de Login
app.post('/api/v1/auth/login', loginAPI);

app.listen(PORT, () => {
    console.log(`Auth-Service corriendo en el puerto: ${PORT}`);
});
