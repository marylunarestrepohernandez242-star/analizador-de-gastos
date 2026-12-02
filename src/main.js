// Importar los datos
import { gastos } from "./datos.js";

// Importar las funciones
import {
    validarGastos,
    calcularTotal,
    calcularPromedio,
    obtenerGastoMayor,
    obtenerGastoMenor,
    calcularTotalesPorCategoria,
    filtrarGastosPorCategoria,
    obtenerCategoriaMasCostosa,
    obtenerGastoPorId,
    ordenarGastosMayorAMenor
} from "./analizador.js";

// Validar los gastos
validarGastos(gastos);

console.log("=== ANÁLISIS DE GASTOS ===");

// Mostrar gastos registrados
console.log("\nGASTOS REGISTRADOS:");

console.table(gastos.map(({ id, descripcion, categoria, valor }) => ({
    id,
    descripcion,
    categoria,
    valor: `$${valor.toLocaleString("es-CO")}`
})));

// Calcular total y promedio
const total = calcularTotal(gastos);
const promedio = calcularPromedio(gastos);

console.log("\nTOTAL DE GASTOS:");
console.log(`$${total.toLocaleString("es-CO")}`);

console.log("\nPROMEDIO DE GASTOS:");
console.log(`$${promedio.toLocaleString("es-CO")}`);

// Obtener gasto mayor y menor
const gastoMayor = obtenerGastoMayor(gastos);
const gastoMenor = obtenerGastoMenor(gastos);

console.log("\nGASTO MAYOR:");
console.table([gastoMayor]);

console.log("\nGASTO MENOR:");
console.table([gastoMenor]);

// Filtrar gastos por categoría
const categoria = "Alimentación";

const gastosFiltrados = filtrarGastosPorCategoria(gastos, categoria);

console.log(`\nGASTOS DE LA CATEGORÍA ${categoria}:`);
console.table(gastosFiltrados);

// Mostrar totales por categoría
const totalesPorCategoria = calcularTotalesPorCategoria(gastos);

console.log("\nTOTALES POR CATEGORÍA:");

console.table(
    Object.entries(totalesPorCategoria).map(([categoria, total]) => ({
        categoria,
        total: `$${total.toLocaleString("es-CO")}`
    }))
);


// ====================================
// ACTIVIDADES
// ====================================

// ACTIVIDAD 1: Obtener categoría más costosa

const categoriaCostosa = obtenerCategoriaMasCostosa(gastos);

console.log("\n1. CATEGORÍA MÁS COSTOSA:");

console.table([{
    categoria: categoriaCostosa.categoria,
    total: `$${categoriaCostosa.total.toLocaleString("es-CO")}`
}]);


// ACTIVIDAD 2: Obtener gastos por ID

const idBuscado = 3;

const gastoEncontrado = obtenerGastoPorId(gastos, idBuscado);

console.log(`\n2. GASTO CON ID ${idBuscado}:`);

console.table(gastoEncontrado ? [gastoEncontrado] : []);


// ACTIVIDAD 3: Ordenar gastos de mayor a menor

const gastosOrdenados = ordenarGastosMayorAMenor(gastos);

console.log("\n3. GASTOS ORDENADOS DE MAYOR A MENOR:");

console.table(gastosOrdenados);

