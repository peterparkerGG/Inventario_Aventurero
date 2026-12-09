async function peticion() {
    const resCrear = await fetch("http://localhost:3000/inventario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nombre: "Arco largo",
            tipo: "ARMA",
            cantidad: 2,
            valor: 180
        })
    });
    console.log("Nuevo objeto:", await resCrear.json());

    const resConsultar = await fetch("http://localhost:3000/inventario");
    console.log("Inventario actual:", await resConsultar.json());

    const resUsar1 = await fetch("http://localhost:3000/inventario/1", {
        method: "PATCH"
    });
    console.log("Usar Poción:", await resUsar1.json());

    const resUsar2 = await fetch("http://localhost:3000/inventario/2", {
        method: "PATCH"
    });
    console.log("Usar Espada:", await resUsar2.json());
}

peticion();