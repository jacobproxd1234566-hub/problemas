const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Nombre del empleado: ", function(nombre) {
  rl.question("Horas normales trabajadas: ", function(horasNormales) {
    rl.question("Horas extras trabajadas: ", function(horasExtras) {
      rl.question("Valor por hora normal: ", function(valorHora) {

        horasNormales = parseFloat(horasNormales);
        horasExtras = parseFloat(horasExtras);
        valorHora = parseFloat(valorHora);

        let pagoNormal = horasNormales * valorHora;
        let pagoExtras = horasExtras * (valorHora * 1.5);
        let salarioBruto = pagoNormal + pagoExtras;

        let descuentoSalud = 0;

        if (salarioBruto > 3000000) {
          descuentoSalud = salarioBruto * 0.08;
        }

        let salarioNeto = salarioBruto - descuentoSalud;

        console.log("\n------ DESPRENDIBLE DE PAGO ------");
        console.log("Empleado:", nombre);
        console.log("Pago horas normales:", pagoNormal);
        console.log("Pago horas extras:", pagoExtras);
        console.log("Salario bruto:", salarioBruto);
        console.log("Descuento salud:", descuentoSalud);
        console.log("Salario neto:", salarioNeto);

        rl.close();
      });
    });
  });
});