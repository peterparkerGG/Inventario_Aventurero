import express from "express";
import cors from "cors";
import InventarioRouter from "./service/inventarioService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API del Inventario del Aventurero funcionando");
});

app.use("/inventario", InventarioRouter);

export default app;