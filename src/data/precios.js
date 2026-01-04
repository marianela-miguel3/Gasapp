// Precios simulados - Estos se deberían cargar de una API o base de datos real
// Precios en Pesos Argentinos (ARS) estimados

export const PRECIOS = {
    // Accesorios (precio promedio por unidad, varia por medida pero simplificamos para MVP)
    'Unión Normal': 2500,
    'Codo Normal a 45º': 2200,
    'Codo Normal a 90º': 2200,
    'Codo MH a 45º': 2300,
    'Codo MH a 90º': 2300,
    'Codo 90º con rosca hembra': 3500,
    'Codo 90º con base H. larga': 4000,
    'Codo 90º con base H. extra larga': 4500,
    'Cupla Reducción HH': 2800,
    'Buje Reducción': 1800,
    'Buje Reducción MH': 1900,
    'Transición Hembra': 4200,
    'Transición Macho': 4200,
    'Te Normal flujo a 90º': 3800,
    'Te Normal flujo a través': 3800,
    'Te Reducción Central flujo a 90º': 4500,
    'Te Reducción Central flujo a través': 4500,
    'Te Reducción Exterior': 4800,
    'Llave Esférica': 15000,
    'Cupla Electrofusión': 5000,
    'Curva de Sobrepasaje': 6000,
    'Niple corto con tope': 1500,
    'Reductor Anular': 2000,
    'Montura Derivación': 7500,

    // Caños (precio por metro lineal aproximado de Sigas Thermofusión)
    'caño_20 mm': 3500,
    'caño_25 mm': 5200,
    'caño_32 mm': 7800,
    'caño_40 mm': 11500,
    'caño_50 mm': 16000,
    'caño_63 mm': 24000,
    'caño_75 mm': 32000,
    'caño_90 mm': 45000,
    'caño_110 mm': 68000
};

export const getPrecio = (item, medida) => {
    // Intentar buscar precio específico si existiera lógica por medida
    // Por ahora devolvemos precio base del accesorio
    if (item.startsWith('Caño')) {
        // item format: "Caño [Material] de [Medida]" or just check logic in Section4
        // We expect input "caño_20 mm"
        return PRECIOS[item] || 0;
    }
    return PRECIOS[item] || 0;
}
