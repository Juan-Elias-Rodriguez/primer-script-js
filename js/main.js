// Constantes: valores que no cambian
const NOMBRE_APP = "Calculadora QA";

// 1. Solicitar datos (prompt siempre devuelve texto)
const nombre = prompt("¿Cómo te llamás?");
const casosTotales = parseInt(prompt("¿Cuántos casos de prueba ejecutaste?"));
const casosAprobados = parseInt(prompt("¿Cuántos casos aprobaron?"));

// 2. Procesar: operaciones matemáticas
const casosFallidos = casosTotales - casosAprobados;
let porcentaje = (casosAprobados / casosTotales) * 100;
porcentaje = porcentaje.toFixed(1); // redondea a 1 decimal

// Transformación de texto: concatenación
const mensaje = "Hola " + nombre + ", ejecutaste " + casosTotales +
  " casos: " + casosAprobados + " aprobados y " + casosFallidos +
  " fallidos. Porcentaje de aprobación: " + porcentaje + "%.";

// 3. Comunicar resultados
console.log("=== " + NOMBRE_APP + " ===");
console.log(mensaje);
alert(mensaje);
