Backend KafkaEventos

Este backend está desarrollado con NestJS y sigue una arquitectura de microservicios:  
- API Gateway → Maneja las peticiones HTTP y expone la API pública (Swagger incluido).  
- Users Service → Microservicio para gestión de usuarios, conectado a base de datos PostgreSQL.  



Requisitos previos
Node.js v18+
PostgreSQL instalado y corriendo
Nest CLI (`npm install -g @nestjs/cli`)

---

Configuración de la Base de Datos
En tu máquina, asegúrate de tener PostgreSQL corriendo y un usuario creado.  
Por defecto se usa:  

Usuario: `postgres`  
Contraseña: `armando10`  
Base de datos: `kafkaeventos`  
Host: `localhost`  
Puerto: `5432`  

Si necesitas cambiar estos valores, modifícalos en el archivo:  
📂 `apps/users-service/src/app.module.ts`

Ejemplo:
ts
TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'armando10',
  database: 'postgres',
  autoLoadEntities: true,
  synchronize: true, 
}),

Instalación

Desde la raíz del proyecto:

npm install

Ejecutar los servicios
1. Users Service

Arranca el microservicio de usuarios:

npm run start:dev users-service

2. API Gateway

Arranca el API Gateway:

npm run start:dev api-gateway

El gateway se abrirá en:
http://localhost:3000

Documentación (Swagger)

Cuando el API Gateway está corriendo, abre en tu navegador:
http://localhost:3000/api/docs

Ahí verás todos los endpoints documentados.

Estructura principal
apps/
│── api-gateway/         # Exposición de endpoints HTTP
│   ├── src/controllers/ # Controladores que llaman a los microservicios
│   ├── src/app.module.ts
│
│── users-service/       # Microservicio de usuarios
│   ├── src/users/       # Controladores, servicios y entidades de usuarios
│   ├── src/app.module.ts
│
│── users-frontend/     

Stack Tecnológico

NestJS

TypeORM

PostgreSQL

Swagger para documentación

TCP Transport para comunicación entre microservicios

Notas

Asegúrate de iniciar primero el users-service y luego el api-gateway, ya que el gateway depende del microservicio.

synchronize: true recrea las tablas automáticamente en PostgreSQL, útil en desarrollo pero no recomendado en producción.

Swagger: 
<img width="1328" height="560" alt="image" src="https://github.com/user-attachments/assets/48107bc8-e723-42e9-911a-f339dc1735ce" />

