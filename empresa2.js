const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese el nombre del empleado: ", function(nombre) {
  rl.question("Ingrese las horas trabajadas: ", function(horas) {
    rl.question("Ingrese el valor por hora: ", function(valorHora) {

      horas = parseFloat(horas);
      valorHora = parseFloat(valorHora);

      let salarioBruto = horas * valorHora;
      let impuesto = 0;

      if (salarioBruto > 2000000) {
        impuesto = salarioBruto * 0.10;
      }

      let salarioNeto = salarioBruto - impuesto;

      console.log("\n--- RESULTADO ---");
      console.log("Empleado:", nombre);
      console.log("Salario bruto:", salarioBruto);
      console.log("Impuesto:", impuesto);
      console.log("Salario neto a pagar:", salarioNeto);

      rl.close();
    });
  });
});