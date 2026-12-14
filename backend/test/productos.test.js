const { test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { randomUUID } = require("node:crypto");
const admin = require("firebase-admin");

require("dotenv").config();

test("El catálogo refleja altas, cambios de inventario y bajas", async (t) => {
    assert.match(process.env.FIRESTORE_EMULATOR_HOST || "", /^127\.0\.0\.1:\d+$/,
        "Configura el emulador local antes de ejecutar esta prueba");
    process.env.GCLOUD_PROJECT = "demo-prueba-" + randomUUID().slice(0, 8);
    const app = require("../index");
    const server = app.listen(0, "127.0.0.1");
    t.after(async () => {
        server.close();
        await admin.app().delete();
    });
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    async function request(path, method = "GET", body) {
        const response = await fetch(base + path, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        assert.equal(response.status, 200);
        return response.json();
    }

    const producto = { producto: "Cuaderno", stock: 10, precio: 25 };
    const listado = "/prod/mostrarProductos";
    assert.equal(await request("/prod/nuevoProducto", "POST", producto), true);
    const [creado] = await request(listado);
    assert.ok(creado.id);
    assert.deepEqual(creado, { ...producto, id: creado.id });
    const cambio = { ...creado, precio: 28 };
    assert.equal(await request("/prod/modificarProducto/" + creado.id, "PUT", cambio), true);
    assert.equal((await request("/prod/buscarPorId/" + creado.id)).precio, 28);
    assert.equal(await request("/prod/borrarProducto/" + creado.id, "DELETE"), true);
    assert.deepEqual(await request(listado), []);

    const usuario = { nombre: "Ana", usuario: "ana", password: randomUUID() };
    assert.equal(await request("/usu/nuevoUsuario", "POST", usuario), true);
    const [registro] = await request("/usu/mostrarUsuarios");
    assert.equal(registro.nombre, "Ana");
    assert.ok(!("password" in registro) && !("salt" in registro));
    assert.equal(await request("/usu/borrarUsuario/" + registro.id, "DELETE"), true);
});
