![Panteras · Inventario y servicios HTTP](./docs/portada.svg)

# Panteras · Aplicación cliente-servidor

Una interfaz en Next.js consume tres grupos de rutas de Express. Cada grupo separa las operaciones HTTP, la validación de los datos y la lectura o escritura en Firestore.

[Interfaz](./frontend/my-app/src/app) · [Rutas HTTP](./backend/rutas) · [Acceso a datos](./backend/bd) · [Pruebas](./backend/test/productos.test.js)

## Demostración local

Usa Node.js 22 o 24, npm, Java 21 o posterior y la CLI de Firebase. Ejecuta los siguientes bloques en tres terminales desde la raíz del repositorio. La demostración usa datos ficticios y puede comenzar con la base vacía.

**1. Emulador de Firestore** en el puerto 8080

```sh
firebase emulators:start --only firestore --project demo-panteras
```

**2. API de Express** en el puerto 3000

```sh
cd backend
npm ci
npm run setup:local
npm test
npm start
```

El comando de configuración solo se ejecuta la primera vez y evita sobrescribir un archivo `.env` existente. La prueba crea y edita un producto, registra un usuario, da de alta una venta, comprueba su cancelación y limpia los registros en el emulador. No guardes archivos de claves en el repositorio.

**3. Interfaz de Next.js** en el puerto 3001

```sh
cd frontend/my-app
npm ci
npm run dev
```

Abre [el panel](http://localhost:3001). Crea el producto **Cuaderno**, con 10 unidades y precio de 25, y comprueba el resultado en [la API](http://localhost:3000/prod/mostrarProductos). Después agrega un usuario ficticio y registra una venta.

## Contrato de las rutas

| Área | Consulta | Alta | Edición |
| --- | --- | --- | --- |
| Usuarios | `GET /usu/mostrarUsuarios` | `POST /usu/nuevoUsuario` | `PUT /usu/modificarUsuario/:id` |
| Productos | `GET /prod/mostrarProductos` | `POST /prod/nuevoProducto` | `PUT /prod/modificarProducto/:id` |
| Ventas | `GET /vent/` | `POST /vent/nuevaVenta` | `PUT /vent/modificarVenta/:id` |

Una venta comienza como `pendiente`. La [prueba de integración](./backend/test/productos.test.js) verifica los cambios a `vendido` y `cancelado` mediante la API y consulta el resultado en Firestore.

## Alcance

Práctica para uso local con datos de ejemplo. Las rutas de escritura requieren controles de acceso adicionales antes de exponer el servidor. El precio se convierte a número y el stock debe ser entero. Los nombres de productos empiezan con mayúscula. Los puertos coinciden con los del otro proyecto de ventas, así que ejecuta solo uno a la vez.
