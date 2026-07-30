// Esto es una interfaz conceptual (En JS usamos clases abstractas simuladas)
class ClienteRepository {
    async guardar(cliente) { throw new Error("Método no implementado"); }
    async buscarTodos() { throw new Error("Método no implementado"); }
}
module.exports = ClienteRepository;
