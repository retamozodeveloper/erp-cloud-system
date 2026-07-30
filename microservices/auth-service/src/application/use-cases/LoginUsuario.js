const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class LoginUsuario {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
        // La clave secreta debe venir de GCP Secret Manager o variables de entorno
        this.jwtSecret = process.env.JWT_SECRET || 'clave_secreta_super_segura_erp';
    }

    async ejecutar(email, password) {
        const usuario = await this.usuarioRepository.buscarPorEmail(email);
        if (!usuario) {
            throw new Error("Credenciales incorrectas");
        }

        // Verificar si la contraseña coincide con el hash de la base de datos
        const passwordCorrecto = await bcrypt.compare(password, usuario.password);
        if (!passwordCorrecto) {
            throw new Error("Credenciales incorrectas");
        }

        // Generar el Token JWT con los datos del usuario (Payload)
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, rol: usuario.rol },
            this.jwtSecret,
            { expiresIn: '2h' } // El token expira en 2 horas
        );

        return {
            token,
            usuario: { id: usuario.id, email: usuario.email, rol: usuario.rol }
        };
    }
}
module.exports = LoginUsuario;
