const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'clave_secreta_super_segura_erp';

const verificarJWT = (req, res, next) => {
    // Obtener el token de la cabecera 'Authorization' (Bearer <token>)
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ status: "error", message: "Acceso denegado. Token no proporcionado." });
    }

    try {
        // Verificar y descifrar el token usando la misma clave secreta
        const usuarioDescifrado = jwt.verify(token, JWT_SECRET);
        
        // Inyectar los datos del usuario en la petición para que el controlador los use
        req.user = usuarioDescifrado;
        
        next(); // Permitir el paso al caso de uso
    } catch (error) {
        return res.status(403).json({ status: "error", message: "Token inválido o expirado." });
    }
};

module.exports = { verificarJWT };
