let codigo = "A001";
let nombre = "Producto A";
let cantidad;
let precio = 100.0;
let proveedor;
let disponibilidad = true;
let fechaDeReposicion = null;

console.group("Información del producto");

let valorTotal = cantidad * precio;
let nanism = isNaN(valorTotal);

console.table([{VarNombre: "codigo", Valor: codigo, Tipo: typeof codigo},
                {VarNombre: "nombre", Valor: nombre, Tipo: typeof nombre},
                {VarNombre: "cantidad", Valor: cantidad, Tipo: typeof cantidad},
                {VarNombre: "precio", Valor: precio, Tipo: typeof precio},
                {VarNombre: "proveedor", Valor: proveedor, Tipo: typeof proveedor},
                {VarNombre: "disponibilidad", Valor: disponibilidad, Tipo: typeof disponibilidad},
                {VarNombre: "fechaDeReposicion", Valor: fechaDeReposicion, Tipo: typeof fechaDeReposicion},
                {VarNombre: "valorTotal", Valor: valorTotal, Tipo: typeof valorTotal},
                {VarNombre: "nanism", Valor: nanism, Tipo: typeof nanism}
]);

cantidad = 10;
valorTotal = cantidad * precio;
nanism = isNaN(valorTotal);

console.log("Después de actualizar la cantidad a " + cantidad + ", el valor total es: " + valorTotal + " y nanism es: " + nanism);
