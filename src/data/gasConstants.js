
// Constantes para tipos de gas y sus poderes caloríficos
// Valor en Kcal/m3

export const TIPOS_GAS = {
    "natural": {
        label: "Gas Natural",
        calorifico: 9300,
        tablas: {
            "termofusion": "natural_termofusion",
            "epoxi": "natural_epoxi"
        }
    },
    "envasado": {
        label: "Gas Envasado",
        calorifico: 22380,
        tablas: {
            "termofusion": "natural_termofusion", // Placeholder: deberian ser tablas de GLP
            "epoxi": "natural_epoxi" // Placeholder
        }
    }
};

export const getCalorifico = (tipoGas) => {
    return TIPOS_GAS[tipoGas]?.calorifico || 9300;
};
