class CrearCliente {
    constructor(clienteRepository) {
        this.clienteRepository = clienteRepository; // Se inyecta desde afuera
    }

    async ejecutar(datosCliente) {
        // Regla de negocio del ERP
        if (!datosCliente.ruc || datosCliente.ruc.length !== 11) {
            throw new Error("El RUC debe tener 11 dígitos obligatorios");
        }
        
        // Formatear o procesar datos de dominio antes de guardar
        const nuevoCliente = {
            nombre: datosCliente.nombre.toUpperCase(),
            ruc: datosCliente.ruc,
            creadoEn: new Date()
        };

        return await this.clienteRepository.guardar(nuevoCliente);
    }
}
module.exports = CrearCliente;
