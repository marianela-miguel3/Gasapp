import { useState, useEffect } from 'react'
import './Section4.css'
import { getPrecio } from '../data/precios'
import { buscarDiametro } from '../data/consumo'
import { TIPOS_GAS } from '../data/gasConstants'

const Section4 = ({ sections, material, gasType }) => {
    const [budgetItems, setBudgetItems] = useState([])
    const [totalBudget, setTotalBudget] = useState(0)

    useEffect(() => {
        calculateBudget()
    }, [sections, material, gasType])

    const calculateBudget = () => {
        const items = {}

        // 1. Agrupar Accesorios
        sections.forEach(section => {
            if (section.accessories) {
                section.accessories.forEach(acc => {
                    const key = `${acc.accesorio} - ${acc.medida}`
                    if (!items[key]) {
                        items[key] = {
                            type: 'Accesorio',
                            name: acc.accesorio,
                            measure: acc.medida,
                            quantity: 0,
                            unitPrice: getPrecio(acc.accesorio, acc.medida)
                        }
                    }
                    items[key].quantity += (parseInt(acc.cantidad) || 0)
                })
            }
        })

        // 2. Calcular Cañerías por Tramo
        // 2. Calcular Cañerías por Tramo
        // Necesitamos replicar la lógica de cálculo de diámetros de Sección 3 para saber el diámetro correcto
        // y luego sumar las longitudes aparentes (físicas) para el presupuesto.

        const computedData = new Map();

        sections.forEach(section => {
            // 1. Calcular Longitud de Cálculo (Lógica idéntica a Section3)
            let equivalenteTotalTramo = 0;
            let longitudCalculo = 0;

            if (section.isCompound && section.childIds && section.childIds.length > 0) {
                let maxChildLCalc = -1;
                let inheritedLEquiv = 0;

                section.childIds.forEach(childId => {
                    const childData = computedData.get(childId);
                    if (childData && childData.lCalculada > maxChildLCalc) {
                        maxChildLCalc = childData.lCalculada;
                        inheritedLEquiv = childData.lEquivalente;
                    }
                });

                equivalenteTotalTramo = inheritedLEquiv;
                longitudCalculo = (section.longitudMedidor || 0) + equivalenteTotalTramo;
            } else {
                equivalenteTotalTramo = (section.accessories || []).reduce((total, acc) => total + (acc.equivalenteTotal || 0), 0);
                longitudCalculo = (section.longitudMedidor || 0) + equivalenteTotalTramo;
            }

            // Guardar para hijos futuros
            computedData.set(section.id, {
                lCalculada: longitudCalculo,
                lEquivalente: equivalenteTotalTramo
            });

            // 2. Determinar Diámetro
            const gasData = TIPOS_GAS[gasType || 'natural'];
            const tableKey = gasData?.tablas?.[material || 'termofusion'] || 'natural_termofusion';

            const diametro = buscarDiametro(longitudCalculo, parseFloat(section.consumoM3 || 0), tableKey);

            if (diametro && diametro !== "Caudal Excedido" && diametro !== "Tabla no encontrada") {
                const pipeKey = `Caño ${material === 'epoxi' ? 'Epoxi' : 'Sigas'} ${diametro}`;

                if (!items[pipeKey]) {
                    items[pipeKey] = {
                        type: 'Cañería',
                        name: `Caño ${material === 'epoxi' ? 'Epoxi' : 'Sigas'}`,
                        measure: diametro,
                        quantity: 0, // Metros acumulados
                        unitPrice: getPrecio(`caño_${diametro}`) || 0
                    }
                }
                // ACUMULACIÓN: Usamos Longitud Aparente (Física) como pidió el usuario
                items[pipeKey].quantity += parseFloat(section.longitudAparente || 0);
            }
        })

        // Convertir a array y calcular subtotales
        const finalItems = Object.values(items).map(item => ({
            ...item,
            subtotal: item.quantity * item.unitPrice
        }))

        setBudgetItems(finalItems)
        setTotalBudget(finalItems.reduce((sum, item) => sum + item.subtotal, 0))
    }

    return (
        <div className="section section-budget">
            <h2>Sección 4: Presupuesto Estimado y Listado de Materiales</h2>

            {budgetItems.length === 0 ? (
                <p className="no-items">No hay elementos para cotizar aún. Agrega tramos y accesorios.</p>
            ) : (
                <>
                    <div className="table-responsive">
                        <table className="budget-table">
                            <thead>
                                <tr>
                                    <th>Item</th>
                                    <th>Medida / Diámetro</th>
                                    <th>Cant / Long (m)</th>
                                    <th>Precio Unitario (Est.)</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {budgetItems.map((item, index) => (
                                    <tr key={index} className={item.type === 'Cañería' ? 'row-pipe' : ''}>
                                        <td>{item.name}</td>
                                        <td>{item.measure}</td>
                                        <td>{item.quantity.toFixed(2)}</td>
                                        <td>$ {item.unitPrice.toLocaleString('es-AR')}</td>
                                        <td className="cell-subtotal">$ {item.subtotal.toLocaleString('es-AR')}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="row-total">
                                    <td colSpan="4">TOTAL ESTIMADO</td>
                                    <td>$ {totalBudget.toLocaleString('es-AR')}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    <p className="disclaimer">* Precios estimados sujetos a variación de mercado. No Incluye IVA ni mano de obra.</p>
                </>
            )}
        </div>
    )
}

export default Section4
