/*
    Activar express.json().
    Registrar GET /health con respuesta HTTP 200 y el siguiente JSON:
    {
    "status": "ok"
    }
    Montar las rutas de incidencias.
    Colocar al final el middleware de errores.
*/

import express from "express";
// import incidenciasRouter from "./routes/incidencias.routes.js";
// import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/incidencias");

// app.use();

export default app;