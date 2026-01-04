
import { buscarDiametro } from './src/data/consumo.js';

console.log("--- Verificando Lógica de Cálculo ---");

// Test Case 1: Longitud Rounding
// User example: 16.8m. Table has 16m and 18m. Should pick 18m table.
// We need to check what length bucket is actually used.
// buscarDiametro logic: finds first l >= 16.8.
// We can't see the internal length chosen easily unless we log it or deduce it from the result.
// Let's check a specific value.
// At 16m, 20mm capacity is 1.399 (from snippet line 135)
// At 18m, 20mm capacity is 1.319 (from snippet line 146)
// If we ask for length 16.8 and consumption 1.35:
// - If it picks 16m table: 1.399 >= 1.35 is True -> Returns 20mm
// - If it picks 18m table: 1.319 >= 1.35 is False. Next is 25mm (2.917). -> Returns 25mm.
// So:
// Input: Length 16.8, Consumo 1.35.
// Expected if logic is correct (Round Up to 18m): 25 mm.
// Expected if logic is wrong (Round Down to 16m): 20 mm.

const result1 = buscarDiametro(16.8, 1.35, "natural_termofusion");
console.log(`Test 1 (Longitud 16.8, Consumo 1.35): Resultado = ${result1}`);
if (result1 === "25 mm") {
    console.log("PASS: Eligió la tabla de 18m (Rounding Up Correcto).");
} else {
    console.log("FAIL: No eligió la tabla de 18m esperado.");
}

// Test Case 2: Consumo Checking
// User example: Need 4.5. Options 3.6 and 6.2. Should pick 6.2.
// Let's look for a length where this happens.
// 22m: 20mm(1.193), 25mm(2.639), 32mm(5.808).
// Gap between 2.639 and 5.808.
// If we ask for 4.5 at 22m.
// 2.639 < 4.5 -> Skip.
// 5.808 >= 4.5 -> Pick 32mm.
// Input: Length 22, Consumo 4.5.
// Expected: 32 mm.
const result2 = buscarDiametro(22, 4.5, "natural_termofusion");
console.log(`Test 2 (Longitud 22, Consumo 4.5): Resultado = ${result2}`);
if (result2 === "32 mm") {
    console.log("PASS: Eligió el diámetro de 32mm que soporta 5.808 (mayor a 4.5).");
} else {
    console.log("FAIL: Resultado inesperado.");
}

// Test Case 3: Exact Match
// At 22m, 25mm max is 2.639.
// Input: Length 22, Consumo 2.639.
// Should return 25mm.
const result3 = buscarDiametro(22, 2.639, "natural_termofusion");
console.log(`Test 3 (Exact Match 2.639): Resultado = ${result3}`);
if (result3 === "25 mm") {
    console.log("PASS: Acepta coincidencia exacta.");
} else {
    console.log("FAIL: No aceptó coincidencia exacta.");
}
