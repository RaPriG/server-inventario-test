# Inventario API (Node.js + Sequelize + Postgres/MySQL)


## Requisitos
- Para ejecutar este proyecto, asegúrate de tener instalado:
- Node.js (versión recomendada: >=18.x)
- npm
- Base de datos: PostgreSQL (versión >=13)
- Variables de entorno configuradas en un archivo .env


## Configuración
1. Crea la conexiónde postgreSQL en `.env` y el JWR_SECRET en `.env` con la siguientes variables:

```bash
NODE_ENV=development
PORT=3000
JWT_SECRET=

DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=
DB_USER=
DB_PASSWORD=

```
2. Instala dependencias:
```bash
npm install
```
3. Inicializa BD y tablas:
```bash
npm run syn-db        # Realizar cambios en la DB en base a los modelos
npm run seed          # Crea usuario admin por defecto
```


## Ejecutar
```bash
npm run dev
```
API en: `http://localhost:3000/api`


## Documentación (apidoc)
Genera docs HTML desde comentarios en rutas:
```bash
npm run apidoc
```
Salida en `./docs`.

## Documentación de la API 
- Ver el archivo `./docs/index.html`.

## Descripción del funcionamiento
-	Registro (Datos básicos) y login de usuarios. 
-   Usuarios con rol de Administrador o Cliente.

•	Administrador:
-	CRUD de productos del inventario, cada producto debe tener las siguientes especificaciones:
    -	Número de lote
	-   Nombre
	-   Precio
    -   Cantidad disponible
    -   Fecha de ingreso
-   Visualización de compras realizadas por los clientes, incluye: fecha de la compra, cliente, productos comprados, cantidad por producto y el precio total de la compra.

•	Cliente
-   Módulo de compras, donde se puedan agregar 1 o varios productos y la cantidad por cada producto. 
-   Visualización de una factura donde salga la información completa de la compra. 
-   Historial de productos comprados. 



## Buenas prácticas incluidas
- Logs (winston + morgan)
- Manejo centralizado de errores
- Validaciones (express-validator)
- Transacciones al comprar y control de stock
- JWT + roles