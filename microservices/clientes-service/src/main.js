const express = require('express');
const MysqlClienteRepository = require('./infrastructure/database/MysqlClienteRepository');
const CrearCliente = require('./application/use-cases/CrearCliente');
const { registrarClienteAPI } = require('./infrastructure/http/clientesController');

const app = express();

// -----------------------------------------------------------------------------
// 1. CONFIGURACIÓN DEL PUERTO PARA GOOGLE CLOUD RUN
// -----------------------------------------------------------------------------
// Google Cloud Run exige que tu contenedor escuche estrictamente en la variable 
// de entorno PORT. Si no existe, usamos el 3001 por defecto para desarrollo local.
const PORT = process.env.PORT || 3001;

// Middlewares globales de la infraestructura HTTP
app.use(express.json());

// -----------------------------------------------------------------------------
// 2. INYECCIÓN DE DEPENDENCIAS (Clean Architecture & SOLID)
// -----------------------------------------------------------------------------
// Paso A: Instanciamos el adaptador de infraestructura (MySQL)
const clienteRepository = new MysqlClienteRepository();

// Paso B: Inyectamos el repositorio en el Caso de Uso del negocio (DIP de SOLID)
const casoDeUsoCrearCliente = new CrearCliente(clienteRepository);

// Nota: En arquitecturas complejas, pasarías 'casoDeUsoCrearCliente' al controlador.
// Para mantener Express simple, nuestro controlador en 'clientesController.js' 
// ya importa e instancia el repositorio directamente, pero la regla de oro se mantiene:
// La infraestructura HTTP solo sirve de puente hacia el caso de uso.

// -----------------------------------------------------------------------------
// 3. ENDPOINT DE MONITOREO (Obligatorio para GCP Cloud Run)
// -----------------------------------------------------------------------------
// Google Cloud Platform necesita saber si tu microservicio está "vivo" y saludable.
// Este endpoint es consultado constantemente por los balanceadores de carga de GCP.
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: "UP", 
        timestamp: new Date(),
        service: "clientes-service"
    });
});

// -----------------------------------------------------------------------------
// 4. DEFINICIÓN DE LAS RUTAS DE LA API (REST / Versionamiento)
// -----------------------------------------------------------------------------
// Registramos la ruta POST usando la función inyectada indirectamente
const { verificarJWT } = require('./infrastructure/middlewares/authMiddleware');

// La ruta ahora está completamente protegida por JWT
app.post('/api/v1/clientes', verificarJWT, registrarClienteAPI);


//app.post('/api/v1/clientes', registrarClienteAPI);

// -----------------------------------------------------------------------------
// 5. MANEJADOR GLOBAL DE ERRORES (Escalabilidad y Robustez)
// -----------------------------------------------------------------------------
app.use((err, req, res, next) => {
    console.error(`[Error en Clientes-Service]: ${err.stack}`);
    res.status(500).json({
        status: "error",
        message: "Ocurrió un fallo inesperado en el microservicio de clientes."
    });
});

// -----------------------------------------------------------------------------
// 6. ARRANQUE DEL SERVIDOR
// -----------------------------------------------------------------------------
app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`Microservicio CLIENTES-SERVICE iniciado con éxito`);
    console.log(`Escuchando en el puerto: ${PORT}`);
    console.log(`Estado de salud disponible en: http://localhost:${PORT}/health`);
    console.log(`====================================================`);
});
