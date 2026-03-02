const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese el nombre del cliente: ", function(nombre) {
  rl.question("Ingrese el precio del producto: ", function(precio) {
    rl.question("Ingrese la cantidad comprada: ", function(cantidad) {

      precio = parseFloat(precio);
      cantidad = parseInt(cantidad);

      let subtotal = precio * cantidad;
      let descuento = 0;

      if (subtotal > 500000) {
        descuento = subtotal * 0.05;
      }

      let subtotalConDescuento = subtotal - descuento;
      let iva = subtotalConDescuento * 0.19;
      let total = subtotalConDescuento + iva;

      console.log("\n----- FACTURA -----");
      console.log("Cliente:", nombre);
      console.log("Subtotal:", subtotal);
      console.log("Descuento:", descuento);
      console.log("IVA (19%):", iva);
      console.log("Total a pagar:", total);

      rl.close();
    });
  });
});