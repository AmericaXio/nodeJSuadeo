
import express from "express";
import dotenv from "dotenv";
import misRutas from "./routes/metodos.js";

dotenv.config();

// Crear el servidor
const app = express();
const PUERTO = process.env.PUERTO || 3000;

// Configurar las vistas
app.set("view engine", "ejs");

// Ruta principal
app.get("/", (req, res) => {
    res.send(`
        <h1>Bienvenido a mi API Node.js</h1>
        <p>Mi servidor está funcionando correctamente con HTTPS.</p>
        <a href="/api/metodos">Consultar métodos de la API</a>
    `);
});

// Rutas de la API
app.use("/api/metodos", misRutas);

// Iniciar servidor
app.listen(PUERTO, () => {
    console.log("El puerto fue inicializado " + PUERTO);
});

