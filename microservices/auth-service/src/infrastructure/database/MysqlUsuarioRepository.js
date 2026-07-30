const UsuarioRepository = require('../../domain/repositories/UsuarioRepository');
const mysql = require('mysql2/promise');

// Configuración de la conexión compartida
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'clave_maestra_root_123',
    database: process.env.DB_NAME || 'erp_auth',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// FUNCIÓN AUTOMÁTICA: Crea la tabla con reintentos automáticos si falla
const inicializarTablaUsuarios = async () => {
    let conectado = false;
    let intentos = 0;
    const maxIntentos = 10;

    while (!conectado && intentos < maxIntentos) {
        try {
            intentos++;
            const queryTabla = `
                CREATE TABLE IF NOT EXISTS usuarios (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    email VARCHAR(255) NOT NULL UNIQUE,
                    password VARCHAR(255) NOT NULL,
                    rol VARCHAR(50) NOT NULL DEFAULT 'operador',
                    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `;
            await pool.execute(queryTabla);
            console.log("[Auth-Service]: Tabla 'usuarios' verificada/creada correctamente en MySQL.");
            
            // INSERTAR USUARIO ADMIN DE PRUEBA
            const hashPrueba = '$2a$10$X729Ua1D6m8vKszQ5A3HieP/Z13AetJ1yL7C6BfXvYwY6YmU/wDfe'; 
            const [existeAdmin] = await pool.execute('SELECT * FROM usuarios WHERE email = ?', ['admin@erp.com']);
            if (existeAdmin.length === 0) {
                await pool.execute('INSERT INTO usuarios (email, password, rol) VALUES (?, ?, ?)', ['admin@erp.com', hashPrueba, 'admin']);
                console.log("[Auth-Service]: Usuario de prueba creado -> Correo: admin@erp.com | Clave: admin123");
            }
            
            conectado = true; // Éxito en la conexión
        } catch (error) {
            console.log(` [Auth-Service]: Esperando que MySQL esté listo... (Intento ${intentos}/${maxIntentos})`);
            // Esperar 3 segundos antes de volver a intentar
            await new Promise(resolve => setTimeout(resolve, 3000));
        }
    }

    if (!conectado) {
        console.error("[Auth-Service]: No se pudo conectar a la base de datos tras varios intentos.");
    }
};

// Ejecutar la inicialización automáticamente al levantar el repositorio
inicializarTablaUsuarios();


class MysqlUsuarioRepository extends UsuarioRepository {
    async buscarPorEmail(email) {
        const [filas] = await pool.execute('SELECT * FROM usuarios WHERE email = ?', [email]);
        return filas.length > 0 ? filas[0] : null; // Retornamos el primer usuario encontrado
    }

    async guardar(usuario) {
        const query = 'INSERT INTO usuarios (email, password, rol) VALUES (?, ?, ?)';
        const [resultado] = await pool.execute(query, [usuario.email, usuario.password, usuario.rol]);
        return { id: resultado.insertId, email: usuario.email, rol: usuario.rol };
    }
}

module.exports = MysqlUsuarioRepository;