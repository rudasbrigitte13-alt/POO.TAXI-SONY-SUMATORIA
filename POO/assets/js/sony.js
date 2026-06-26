// Clase padre para todos los productos de la tienda
class ProductoSony {
  constructor(nombre, modelo, precio, categoria) {
    this.nombre = nombre;
    this.modelo = modelo;
    this.precio = precio;
    this.categoria = categoria;
  }

  // Método para mostrar la info básica en la consola
  mostrarInformacion() {
    // CORREGIDO: Agregado 'this.precio' para que no dé error
    console.log(`[${this.categoria}] ${this.nombre} - Modelo: ${this.modelo} | Precio: $${this.precio}`);
  }
}

// Clase para la sección de Televisores
class Televisor extends ProductoSony {
  constructor(nombre, modelo, precio, pulgadas, resolucion) {
    super(nombre, modelo, precio, "Televisores");
    this.pulgadas = pulgadas;
    this.resolucion = resolucion;
  }

  // Mostramos los datos comunes más los específicos de la tele
  mostrarInformacion() {
    console.log(`[${this.categoria}] ${this.nombre} (${this.pulgadas}") | Modelo: ${this.modelo} | Res: ${this.resolucion} | Precio: $${this.precio}`);
  }
}

// Clase para la sección de Cámaras
class Camara extends ProductoSony {
  constructor(nombre, modelo, precio, megapixeles, tipoLente) {
    super(nombre, modelo, precio, "Cámaras");
    this.megapixeles = megapixeles;
    this.tipoLente = tipoLente;
  }

  mostrarInformacion() {
    console.log(`[${this.categoria}] ${this.nombre} | Modelo: ${this.modelo} | ${this.megapixeles} MP | Lente: ${this.tipoLente} | Precio: $${this.precio}`);
  }
}

// Clase para la sección de Consolas
class Consola extends ProductoSony {
  constructor(nombre, modelo, precio, almacenamiento) {
    super(nombre, modelo, precio, "Consolas");
    this.almacenamiento = almacenamiento;
  }

  mostrarInformacion() {
    console.log(`[${this.categoria}] ${this.nombre} | Modelo: ${this.modelo} | Disco: ${this.almacenamiento} | Precio: $${this.precio}`);
  }
}

// --- PRUEBAS DEL CATÁLOGO (Para ver en consola y sacar pantallazos) ---
console.log("--- CATÁLOGO SONY CHILE ---");

const tele1 = new Televisor("Bravia XR", "XR-65X90L", 1199990, 65, "4K Ultra HD");
const camara1 = new Camara("Cámara Alpha", "ILCE-7M4", 2199990, 33, "Intercambiable");
const consola1 = new Consola("PlayStation 5 Slim", "CFI-2000", 549990, "1TB SSD");

// Ejecutamos los métodos para verificar que todo funciona bien
tele1.mostrarInformacion();
camara1.mostrarInformacion();
consola1.mostrarInformacion();