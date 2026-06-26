class Sumatoria {
    constructor(numeroBase) {
        this.numeroBase = numeroBase;
        this.acumulado = numeroBase;
        
        // El enunciado pide que el constructor genere la primera línea de salida
        this.mostrarEnPantalla(`Instancia creada. Número base: ${this.numeroBase}`);
    }

    sumar() {
        // Sumamos el número base al total que llevamos acumulado
        this.acumulado += this.numeroBase;
        this.mostrarEnPantalla(`Nuevo valor acumulado: ${this.acumulado}`);
    }

    // Función para mostrar los resultados en el HTML y en la consola
    mostrarEnPantalla(texto) {
        const cajaSalida = document.getElementById('consola-salida');
        if (cajaSalida) {
            cajaSalida.innerHTML += `<p>> ${texto}</p>`;
        }
        console.log(texto);
    }
}

// Generamos el número aleatorio entre 1 y 10 como pide la tarea
let baseAleatoria = Math.floor(Math.random() * 10) + 1;

// Creamos la instancia de la clase
const miSuma = new Sumatoria(baseAleatoria);

// Evento para el botón (Arreglado con una función flecha para que no falle el 'this')
document.getElementById('btnSumar').addEventListener('click', () => {
    miSuma.sumar();
});