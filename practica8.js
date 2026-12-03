// Ejercicio 1
{
  const saludar = (nombre) => `Hola ${nombre}, bienvenido a la materia de INF460.`;

  console.log(saludar("Kevin"));
}

// Ejercicio 2
{
  const sumar = (a, b) => a + b;
  const restar = (a, b) => a - b;
  const multiplicar = (a, b) => a * b;
  const dividir = (a, b) => (b !== 0 ? a / b : "No se puede dividir entre cero");

  console.log("Suma (10 + 5):", sumar(10, 5));
  console.log("Resta (10 - 5):", restar(10, 5));
  console.log("Multiplicacion (10 * 5):", multiplicar(10, 5));
  console.log("Division (10 / 5):", dividir(10, 5));
}

// Ejercicio 3
{
  const esPar = (numero) => numero % 2 === 0;

  console.log("2 es par:", esPar(2));
  console.log("7 es par:", esPar(7));
  console.log("10 es par:", esPar(10));
  console.log("15 es par:", esPar(15));
  console.log("0 es par:", esPar(0));
}

// Ejercicio 4
{
  const numeros = [2, 4, 6, 8, 10];
  const porSiete = numeros.map((num) => num * 7);

  console.log("Original:", numeros);
  console.log("Multiplicados por 7:", porSiete);
}

// Ejercicio 5
{
  const nombres = ["ana", "carlos", "maria", "juan", "lucia"];
  const enMayusculas = nombres.map((nombre) => nombre.toUpperCase());

  console.log("Original:", nombres);
  console.log("Mayusculas:", enMayusculas);
}

// Ejercicio 6
{
  const numeros = [5, 12, 8, 20, 3, 15, 30, 7];
  const mayoresQueDiez = numeros.filter((num) => num > 10);

  console.log("Original:", numeros);
  console.log("Mayores que 10:", mayoresQueDiez);
}

// Ejercicio 7
{
  const estudiantes = [
    { nombre: "Ana", nota: 85 },
    { nombre: "Luis", nota: 45 },
    { nombre: "Carlos", nota: 70 },
    { nombre: "Maria", nota: 55 },
    { nombre: "Juan", nota: 90 }
  ];

  const aprobados = estudiantes.filter((est) => est.nota >= 51);
  console.log("Estudiantes aprobados (>= 51):", aprobados);
}

// Ejercicio 8
{
  const productos = [
    { id: 1, nombre: "Teclado", precio: 150 },
    { id: 2, nombre: "Mouse", precio: 80 },
    { id: 3, nombre: "Monitor", precio: 1200 },
    { id: 4, nombre: "Audifonos", precio: 250 }
  ];

  const productoId3 = productos.find((prod) => prod.id === 3);
  console.log("Producto con id 3:", productoId3);
}

// Ejercicio 9
{
  const estudiantes = [
    { nombre: "Ana", nota: 85 },
    { nombre: "Luis", nota: 45 },
    { nombre: "Carlos", nota: 70 },
    { nombre: "Maria", nota: 55 },
    { nombre: "Juan", nota: 90 }
  ];

  const carlos = estudiantes.find((est) => est.nombre === "Carlos");
  console.log("Estudiante Carlos:", carlos);
}

// Ejercicio 10
{
  const edades = [15, 17, 19, 21, 16];
  const hayMayorEdad = edades.some((edad) => edad >= 18);

  console.log("Edades:", edades);
  console.log("Hay al menos un mayor de edad:", hayMayorEdad);
}

// Ejercicio 11
{
  const notas = [65, 70, 80, 90, 55];
  const todosAprobaron = notas.every((nota) => nota >= 51);
  console.log("Notas iniciales:", notas, "-> Todos aprobaron:", todosAprobaron);

  const notasModificadas = [65, 40, 80, 90, 55];
  const todosAprobaronCambio = notasModificadas.every((nota) => nota >= 51);
  console.log("Notas modificadas:", notasModificadas, "-> Todos aprobaron:", todosAprobaronCambio);
}

// Ejercicio 12
{
  const lenguajes = ["HTML", "CSS", "JavaScript"];
  console.log("Antes de push:", [...lenguajes]);

  lenguajes.push("React", "Vue", "Angular");
  console.log("Despues de push:", lenguajes);
}

// Ejercicio 13
{
  const tecnologias = ["HTML", "CSS", "JavaScript", "React", "Node.js"];
  console.log("Arreglo original:", [...tecnologias]);

  const eliminado1 = tecnologias.pop();
  console.log("Primer elemento eliminado (pop):", eliminado1);

  const eliminado2 = tecnologias.pop();
  console.log("Segundo elemento eliminado (pop):", eliminado2);

  console.log("Arreglo final:", tecnologias);
}

// Ejercicio 14
{
  const precios = [100, 250, 50, 300, 150];
  const sumaTotal = precios.reduce((acumulador, precio) => acumulador + precio, 0);

  console.log("Precios:", precios);
  console.log("Suma total:", sumaTotal);
}

// Ejercicio 15
{
  const productos = [
    { nombre: "Teclado", precio: 150, stock: 10 },
    { nombre: "Mouse", precio: 80, stock: 0 },
    { nombre: "Monitor", precio: 1200, stock: 5 },
    { nombre: "Audifonos", precio: 250, stock: 8 },
    { nombre: "Webcam", precio: 300, stock: 0 }
  ];

  const conStock = productos.filter((p) => p.stock > 0);
  console.log("a) Productos con stock:", conStock);

  const nombresDisponibles = conStock.map((p) => p.nombre);
  console.log("b) Nombres disponibles:", nombresDisponibles);

  const monitor = productos.find((p) => p.nombre === "Monitor");
  console.log("c) Producto Monitor:", monitor);

  const haySinStock = productos.some((p) => p.stock === 0);
  console.log("d) Existe algun producto sin stock:", haySinStock);

  const todosConStock = productos.every((p) => p.stock > 0);
  console.log("e) Todos los productos tienen stock:", todosConStock);

  const valorTotalInventario = productos.reduce((total, p) => total + p.precio * p.stock, 0);
  console.log("f) Valor total del inventario:", valorTotalInventario);
}
