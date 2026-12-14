const admin = require("firebase-admin");

const projectId = process.env.GCLOUD_PROJECT;
if (process.env.FIRESTORE_EMULATOR_HOST) {
    if (!projectId?.startsWith("demo-")) {
        throw new Error("Utiliza un proyecto demo- con el emulador local.");
    }
    admin.initializeApp({ projectId });
} else {
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS || projectId?.startsWith("demo-")) {
        throw new Error("Configura el emulador en backend/.env según el README.");
    }
    admin.initializeApp({ credential: admin.credential.applicationDefault(), projectId });
}

const db = admin.firestore();
module.exports = {
    usuarios: db.collection("ejemplobd"),
    productos: db.collection("producto"),
    ventas: db.collection("ventas"),
};
