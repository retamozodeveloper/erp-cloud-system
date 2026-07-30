-- Crear la base de datos para el Microservicio de Autenticación
CREATE DATABASE IF NOT EXISTS erp_auth;

-- Crear la base de datos para el Microservicio de Clientes
CREATE DATABASE IF NOT EXISTS erp_clientes;

-- Otorgar todos los permisos al usuario root (asegura el acceso total interno)
GRANT ALL PRIVILEGES ON erp_auth.* TO 'root'@'%';
GRANT ALL PRIVILEGES ON erp_clientes.* TO 'root'@'%';

FLUSH PRIVILEGES;