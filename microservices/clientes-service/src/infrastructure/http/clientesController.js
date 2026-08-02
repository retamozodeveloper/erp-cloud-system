const CrearCliente = require('../../application/use-cases/CrearCliente');
const MysqlClienteRepository = require('../database/MysqlClienteRepository');

const repo = new MysqlClienteRepository();
const casoDeUsoCrear = new CrearCliente(repo);

const registrarClienteAPI = async (req, res) => {
    try {
        // Datos del usuario que vienen descifrados desde el token JWT
        const usuarioOperador = req.user; 
        console.log(`Cliente creado por el usuario: ${usuarioOperador.email}`);

        const resultado = await casoDeUsoCrear.ejecutar(req.body);
        res.status(201).json({ status: "success", data: resultado });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
};

module.exports = { registrarClienteAPI };
