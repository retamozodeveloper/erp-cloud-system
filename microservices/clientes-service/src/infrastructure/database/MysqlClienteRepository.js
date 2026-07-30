const ClienteRepository = require('../../domain/repositories/ClienteRepository');
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'clave_maestra_root_123',
    database: process.env.DB_NAME || 'erp_clientes',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// FUNCIÓN AUTOMÁTICA: Crea la tabla de clientes si no existe
const inicializarTablaClientes = async () => {
    let conectado = false;
    let intentos = 0;
    const maxIntentos = 10;
    while (!conectado && intentos < maxIntentos) {
        try {
             intentos++;
                const queryTabla = `
                    CREATE TABLE IF NOT EXISTS clientes (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        nombre VARCHAR(255) NOT NULL,
                        ruc VARCHAR(11) NOT NULL UNIQUE,
                        creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    );
                `;
                await pool.execute(queryTabla);
                console.log("[Clientes-Service]: Tabla 'clientes' verificada/creada correctamente en MySQL.");
             conectado = true; // Éxito en la conexión
            } catch (error) {
                console.log(` [Clientes-Service]: Esperando que MySQL esté listo... (Intento ${intentos}/${maxIntentos})`);
                // Esperar 3 segundos antes de volver a intentar
                await new Promise(resolve => setTimeout(resolve, 3000));
            }

    }
    if (!conectado) {
            console.error("[Cliente-Service]: No se pudo conectar a la base de datos tras varios intentos.");
        }

    
};

inicializarTablaClientes();

class MysqlClienteRepository extends ClienteRepository {
    async guardar(cliente) {
        const query = 'INSERT INTO clientes (nombre, ruc, creado_en) VALUES (?, ?, ?)';
        const [resultado] = await pool.execute(query, [cliente.nombre, cliente.ruc, cliente.creadoEn]);
        return { id: resultado.insertId, ...cliente };
    }

    async buscarTodos() {
        const [filas] = await pool.execute('SELECT * FROM clientes');
        return filas;
    }
}

module.exports = MysqlClienteRepository;