import { Router } from "express";

const InventarioRouter = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

InventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (nombre === undefined || nombre === null || typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ message: "El nombre del objeto es obligatorio" });
    }

    if (tipo === undefined || typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo.toUpperCase())) {
        return res.status(400).json({
            message: "El tipo es obligatorio y debe ser ARMA, ARMADURA o CONSUMIBLE"
        });
    }

    if (cantidad === undefined || typeof cantidad !== "number" || cantidad <= 0) {
        return res.status(400).json({ message: "La cantidad es obligatoria y debe ser mayor a cero" });
    }

    if (valor === undefined || typeof valor !== "number" || valor < 0) {
        return res.status(400).json({ message: "El valor es obligatorio y no puede ser negativo" });
    }

    const nuevoId = inventario.length > 0 ? Math.max(...inventario.map(item => item.id)) + 1 : 1;

    const nuevoObjeto = {
        id: nuevoId,
        nombre: nombre.trim(),
        tipo: tipo.toUpperCase(),
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json(nuevoObjeto);
});

InventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});

InventarioRouter.patch("/:id", (req, res) => {
    const id = req.params.id;

    if (id === undefined) {
        return res.status(400).json({ error: "El id es obligatorio" });
    }

    const objeto = inventario.find(item => item.id === parseInt(id));

    if (!objeto) {
        return res.status(404).json({ message: "Objeto no encontrado en el inventario" });
    }

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ message: "No se puede utilizar un objeto con cantidad igual a cero" });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario = inventario.filter(item => item.id !== objeto.id);
        return res.status(200).json({
            message: `Has utilizado tu última unidad de "${objeto.nombre}" y se ha eliminado del inventario`,
            eliminado: true
        });
    }

    return res.status(200).json({
        message: `Has utilizado una unidad de "${objeto.nombre}"`,
        objeto
    });
});

export default InventarioRouter;