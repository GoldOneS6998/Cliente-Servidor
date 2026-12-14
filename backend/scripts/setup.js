const fs = require("node:fs");
const path = require("node:path");

const target = path.join(__dirname, "../.env");
const sample = fs.readFileSync(path.join(__dirname, "../.env.example"), "utf8");
try {
    fs.writeFileSync(target, sample, { flag: "wx", mode: 0o600 });
    console.log("Entorno del emulador creado en backend/.env");
} catch (error) {
    if (error.code !== "EEXIST") throw error;
    console.log("Se conserva el archivo backend/.env existente.");
}
