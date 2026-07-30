const express = require('express');
const proxy = require('express-http-proxy');

const app = express();
const PORT = process.env.PORT || 3000; // El Gateway usará el puerto principal 3000

// -----------------------------------------------------------------------------
// CONFIGURACIÓN DE RUTAS DE MICROSERVICIOS (URLs dinámicas para GCP)
// -----------------------------------------------------------------------------
// En local usarán localhost, pero en GCP Cloud Run inyectaremos las URLs reales
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:3002';
const CLIENTES_SERVICE_URL = process.env.CLIENTES_SERVICE_URL || 'http://localhost:3001';

// Middleware para habilitar CORS simple (Crucial para que Angular/React no se bloqueen)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    next();
});

// Endpoint de monitoreo para GCP Cloud Run del Gateway
app.get('/health', (req, res) => {
    res.status(200).json({ status: "UP", service: "api-gateway" });
});

// -----------------------------------------------------------------------------
// REDIRECCIONAMIENTO DE TRÁFICO (PROXIES)
// -----------------------------------------------------------------------------

// 1. Todo lo que vaya a /api/v1/auth/* se redirige al auth-service
app.use('/api/v1/auth', proxy(AUTH_SERVICE_URL, {
    proxyReqPathResolver: (req) => {
        // Mantiene la ruta original ej: /api/v1/auth/login -> http://localhost:3002/api/v1/auth/login
        return req.originalUrl; 
    }
}));

// 2. Todo lo que vaya a /api/v1/clientes/* se redirige al clientes-service
app.use('/api/v1/clientes', proxy(CLIENTES_SERVICE_URL, {
    proxyReqPathResolver: (req) => {
        return req.originalUrl;
    }
}));

// -----------------------------------------------------------------------------
// ARRANQUE DEL GATEWAY
// -----------------------------------------------------------------------------
app.listen(PORT, () => {
    console.log(`API Gateway del ERP corriendo en http://localhost:${PORT}`);
    console.log(`Enrutando Auth hacia: ${AUTH_SERVICE_URL}`);
    console.log(`Enrutando Clientes hacia: ${CLIENTES_SERVICE_URL}`);
});
