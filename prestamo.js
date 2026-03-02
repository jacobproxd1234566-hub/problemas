const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese el nombre del cliente: ", function(nombre) {
  rl.question("Ingrese el monto del préstamo: ", function(monto) {
    rl.question("Ingrese el número de meses: ", function(meses) {

      monto = parseFloat(monto);
      meses = parseInt(meses);

      let tasaInteres = 0.02; // 2% mensual
      let interesTotal = monto * tasaInteres * meses;
      let totalPagar = monto + interesTotal;
      let cuotaMensual = totalPagar / meses;

      console.log("\n----- RESUMEN DEL PRÉSTAMO -----");
      console.log("Cliente:", nombre);
      console.log("Monto solicitado:", monto);
      console.log("Interés total:", interesTotal);
      console.log("Total a pagar:", totalPagar);
      console.log("Cuota mensual:", cuotaMensual.toFixed(2));

      rl.close();
    });
  });
});