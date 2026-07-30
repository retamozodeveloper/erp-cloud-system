const LoginUsuario = require('../../application/use-cases/LoginUsuario');
const MysqlUsuarioRepository = require('../database/MysqlUsuarioRepository');

const repo = new MysqlUsuarioRepository();
const casoDeUsoLogin = new LoginUsuario(repo);

const loginAPI = async (req, res) => {
    try {
        const { email, password } = req.body;
        const resultado = await casoDeUsoLogin.ejecutar(email, password);
        
        // Estándar de API: Devolver el token al cliente
        res.status(200).json({ status: "success", data: resultado });
    } catch (error) {
        res.status(401).json({ status: "error", message: error.message });
    }
};

module.exports = { loginAPI };
