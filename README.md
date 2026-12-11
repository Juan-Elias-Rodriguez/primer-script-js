# primer-script-js

Pre-entrega 1 del curso de JavaScript de Coderhouse: **Calculadora de resultados de pruebas QA**.

## ¿Qué hace?

El script le pide al usuario tres datos con `prompt()`:

1. Su nombre.
2. La cantidad de casos de prueba que ejecutó.
3. La cantidad de casos que aprobaron.

Con esos datos calcula los casos fallidos y el porcentaje de aprobación, y muestra el resultado con `alert()` y en la consola con `console.log()`.

Ejemplo: con 19 casos ejecutados y 16 aprobados, el resultado es 3 fallidos y **84.2%** de aprobación.

## Conceptos aplicados

- Variables y constantes con `const` y `let` (sin `var`).
- Entrada de datos con `prompt()`.
- Conversión de tipos con `parseInt()`.
- Operaciones matemáticas: resta, división, multiplicación y redondeo con `toFixed()`.
- Concatenación de textos.
- Salida de datos con `alert()` y `console.log()`.
- Script externo en `js/main.js`, enlazado en el `<head>` con `defer`.

## Cómo probarlo

1. Descargá o cloná el repositorio.
2. Abrí `index.html` en el navegador.
3. Respondé las tres preguntas.
4. Presioná **F12** → pestaña **Console** para ver el detalle.

## Casos de prueba ejecutados

| # | Entrada | Resultado esperado | Resultado obtenido | Estado |
|---|---------|--------------------|--------------------|--------|
| 1 | Juan / 19 / 16 | 3 fallidos, 84.2% | 3 fallidos, 84.2% | ✅ OK |
| 2 | Agustín / 10 / 8 | 2 fallidos, 80.0% | 2 fallidos, 80.0% | ✅ OK |
| 3 | Juan / 10 / 10 | 0 fallidos, 100.0% | 0 fallidos, 100.0% | ✅ OK |
| 4 | Tocar **Cancelar** en los prompts | Mensaje de error | "Hola null… NaN casos… NaN%" | ❌ Bug |
| 5 | Letras en vez de números (ej. "diez") | Mensaje de error | `NaN` en los resultados | ❌ Bug |
| 6 | Más aprobados que totales (10 / 15) | Mensaje de error | -5 fallidos, 150.0% | ❌ Bug |
| 7 | 0 casos totales | Mensaje de error | `NaN%` o `Infinity%` (división por cero) | ❌ Bug |

## Mejoras pendientes

Los bugs 4 a 7 se deben a que todavía no se validan los datos ingresados. Se van a corregir en las próximas entregas usando condicionales (`if`) para verificar que:

- El usuario no cancele ni deje campos vacíos.
- Los valores sean números válidos (`isNaN`).
- Los aprobados no superen a los totales.
- Los casos totales sean mayores a 0.

---

Autor: **Juan Elías Rodríguez**, QA Tester Manual certificado · Aprendiendo JavaScript rumbo a QA Automation.
[LinkedIn](https://www.linkedin.com/in/juan-elias-rodriguez-in)
