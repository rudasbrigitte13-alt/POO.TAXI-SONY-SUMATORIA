// Clase principal para todos los taxis
class Taxi {
  constructor(conductor) {
    this.conductor = conductor;
  }

  mostrarDatos() {
    console.log("Conductor a cargo: " + this.conductor);
  }
}

// Taxi tradicional (Techo amarillo y licencia A1)
class TaxiTradicional extends Taxi {
  constructor(conductor) {
    super(conductor);
    this.techo = "Amarillo";
    this.licencia = "A1";
  }

  // Mostramos todos los datos juntos
  mostrarDatos() {
    console.log(`Taxi Tradicional -> Conductor: ${this.conductor}, Techo: ${this.techo}, Licencia: ${this.licencia}`);
  }
}

// Clase intermedia para los particulares (Licencia B)
class TaxiParticular extends Taxi {
  constructor(conductor, modeloAuto) {
    super(conductor);
    this.licencia = "B";
    this.modeloAuto = modeloAuto;
  }
}

// Taxi express (hereda de particular)
class TaxiExpress extends TaxiParticular {
  constructor(conductor, modeloAuto) {
    super(conductor, modeloAuto);
    this.categoria = "Típico";
  }

  mostrarDatos() {
    console.log(`Taxi Express -> Conductor: ${this.conductor}, Auto: ${this.modeloAuto}, Licencia: ${this.licencia}, Categoría: ${this.categoria}`);
  }
}

// Taxi premium (hereda de particular)
class TaxiPremium extends TaxiParticular {
  constructor(conductor, modeloAuto, extras) {
    super(conductor, modeloAuto); // Aquí arreglé el error del super que faltaba
    this.categoria = "Premium";
    this.extras = extras;
  }

  mostrarDatos() {
    console.log(`Taxi Premium -> Conductor: ${this.conductor}, Auto: ${this.modeloAuto}, Licencia: ${this.licencia}, Categoría: ${this.categoria}, Extras: ${this.extras}`);
  }
}

// Taxi de carga
class TaxiCargo extends Taxi {
  constructor(conductor, capacidadKilos) {
    super(conductor);
    this.capacidadKilos = capacidadKilos;
    this.uso = "Carga";
  }

  mostrarDatos() {
    console.log(`Taxi Cargo -> Conductor: ${this.conductor}, Capacidad: ${this.capacidadKilos} Kg, Tipo: ${this.uso}`);
  }
}

// --- Pruebas para ver en la consola ---
console.log("--- INSTANCIAS DE TAXIS ---");
const tradicional = new TaxiTradicional("Hernesto Gonzalez");
const express = new TaxiExpress("Susana Muñoz", "Toyota Yaris");
const premium = new TaxiPremium("Ignasio Romero", "BMW Serie 3", "Asientos de cuero");
const cargo = new TaxiCargo("José Montaño", 1500);

tradicional.mostrarDatos();
express.mostrarDatos();
premium.mostrarDatos();
cargo.mostrarDatos();