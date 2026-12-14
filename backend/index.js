require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors({ origin: "http://localhost:3001", credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("json replacer", (key, value) =>
    ["password", "salt"].includes(key) ? undefined : value
);

app.use("/usu", require("./rutas/rutasUsuarios"));
app.use("/prod", require("./rutas/rutasProductos"));
app.use("/vent", require("./rutas/rutasVentas"));

if (require.main === module) {
    const port = process.env.PORT || 3000;
    app.listen(port, "localhost", () => console.log("API en http://localhost:" + port));
}

module.exports = app;
