const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const VALOR_HORA = 50000;
const VALOR_EXTRA = 75000;

rl.question("Ingrese el nombre del empleado: ", function(nombre) {
    rl.question("Ingrese las horas trabajadas en el mes: ", function(horas) {
        
        horas = parseInt(horas);
        let salario = 0;

        if (horas <= 160) {
            salario = horas * VALOR_HORA;
        } else {
            let horasNormales = 160;
            let horasExtra = horas - 160;
            salario = (horasNormales * VALOR_HORA) + (horasExtra * VALOR_EXTRA);
        }

        console.log("\n----- RESULTADO -----");
        console.log("Empleado:", nombre);
        console.log("Horas trabajadas:", horas);
        console.log("Salario total: $" + salario.toLocaleString());

        rl.close();
    });
});