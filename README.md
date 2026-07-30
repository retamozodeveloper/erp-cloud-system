# 🏢 ERP Cloud System - Backend Architecture

Este proyecto es el núcleo backend de un sistema **ERP empresarial** moderno, diseñado bajo los principios de desarrollo escalable, alta disponibilidad y arquitectura desacoplada.

## 🚀 Arquitectura y Tecnologías
El sistema implementa una **Arquitectura de Microservicios (Monorepo)** basada en los siguientes pilares:
* **Clean Architecture & SOLID:** Separación estricta de conceptos (Dominio, Aplicación e Infraestructura) asegurando código mantenible a largo plazo.
* **API Gateway Pattern:** Punto de entrada único para el frontend, centralizando el tráfico y gestionando CORS.
* **Seguridad (JWT):** Autenticación sin estado (*stateless*) mediante tokens firmados criptográficamente.
* **Bases de Datos:** Persistencia políglota/aislada utilizando instancias independientes en **MySQL 8.0**, en contenedor docker.
* **Contenedores (Docker):** Estandarización de entornos mediante compilaciones multi-etapa (*Multi-stage builds*).
* **Listo para la Nube (GCP):** Diseñado nativamente para ser desplegado en **Google Cloud Run** (Serverless) y **Cloud SQL**.

---

## 🛠️ Estructura del Proyecto

```text
erp-cloud-system/
├── gateway/                  # API Gateway (Express Proxy - Puerto 3000)
├── database/                 # Scripts de inicialización de MySQL (init.sql)
├── microservices/
│   ├── auth-service/         # Gestión de usuarios, encriptación y emisión de JWT (Puerto 3002)
│   └── clientes-service/     # Catálogo de clientes y validación de RUCs (Ruta protegida - Puerto 3001)
└── docker-compose.yml        # Orquestación del ecosistema local
```

---

## 💻 Requisitos Previos
Tener instalado en su computadora:
* [Node.js (versión LTS)](https://nodejs.org)
* [Docker Desktop](https://docker.com) (Con soporte de virtualización habilitado en la BIOS)
* [Git](https://git-scm.com)

---

## ⚡ Ejecución en Entorno Local

Ejecutar en la raíz global:

```bash
docker-compose up --build
```

### Endpoints Principales disponibles vía Gateway (Puerto 3000):
* **Estado de Salud:** `GET http://localhost:3000/health`
* **Autenticación (Login):** `POST http://localhost:3000/api/v1/auth/login`
* **Clientes (Protegido por JWT):** `POST http://localhost:3000/api/v1/clientes`
