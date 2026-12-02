// Validar un gasto
export function esGastoValido(gasto) {
    return (
        gasto != null &&
        typeof gasto === "object" &&
        !Array.isArray(gasto) &&
        Number.isInteger(gasto.id) &&
        gasto.id > 0 &&
        typeof gasto.descripcion === "string" &&
        gasto.descripcion.trim() !== "" &&
        typeof gasto.categoria === "string" &&
        gasto.categoria.trim() !== "" &&
        typeof gasto.valor === "number" &&
        Number.isFinite(gasto.valor) &&
        gasto.valor > 0
    );
}

// Validar todos los gastos
export function validarGastos(gastos) {
    if (!Array.isArray(gastos)) {
        throw new Error("El parámetro 'gastos' debe ser un array");
    }

    if (!gastos.every(esGastoValido)) {
        throw new Error("Todos los gastos deben ser válidos");
    }

    const identificadores = gastos.map(gasto => gasto.id);

    if (new Set(identificadores).size !== identificadores.length) {
        throw new Error("Los gastos deben tener identificadores únicos");
    }

    return true;
}

// Calcular total
export function calcularTotal(gastos) {
    return gastos.reduce((total, gasto) => total + gasto.valor, 0);
}

// Calcular promedio
export function calcularPromedio(gastos) {
    if (gastos.length === 0) {
        return 0;
    }

    return calcularTotal(gastos) / gastos.length;
}

// Obtener gasto mayor
export function obtenerGastoMayor(gastos) {
    if (gastos.length === 0) {
        return null;
    }

    return gastos.reduce((mayor, gasto) =>
        gasto.valor > mayor.valor ? gasto : mayor
    );
}

// Obtener gasto menor
export function obtenerGastoMenor(gastos) {
    if (gastos.length === 0) {
        return null;
    }

    return gastos.reduce((menor, gasto) =>
        gasto.valor < menor.valor ? gasto : menor
    );
}

// Calcular totales por categoría
export function calcularTotalesPorCategoria(gastos) {
    return gastos.reduce((totales, gasto) => {
        const categoria = gasto.categoria;

        if (!totales[categoria]) {
            totales[categoria] = 0;
        }

        totales[categoria] += gasto.valor;

        return totales;
    }, {});
}

// Filtrar gastos por categoría
export function filtrarGastosPorCategoria(gastos, categoria) {
    return gastos.filter(gasto => gasto.categoria === categoria);
}

// ACTIVIDAD 1: Obtener categoría más costosa
export function obtenerCategoriaMasCostosa(gastos) {
    const totales = calcularTotalesPorCategoria(gastos);
    const categorias = Object.entries(totales);

    if (categorias.length === 0) {
        return null;
    }

    const categoriaMayor = categorias.reduce((mayor, actual) =>
        actual[1] > mayor[1] ? actual : mayor
    );

    return {
        categoria: categoriaMayor[0],
        total: categoriaMayor[1]
    };
}

// ACTIVIDAD 2: Obtener gasto por ID
export function obtenerGastoPorId(gastos, id) {
    return gastos.find(gasto => gasto.id === id) || null;
}

// ACTIVIDAD 3: Ordenar gastos de mayor a menor
export function ordenarGastosMayorAMenor(gastos) {
    return [...gastos].sort((a, b) => b.valor - a.valor);
}