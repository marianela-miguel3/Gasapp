
import { useState } from 'react'
import './Section3.css'
import { buscarEquivalente, calcularEquivalenteTotal } from '../data/equivalentesAccesorios'
import { buscarDiametro } from '../data/consumo'
import { TIPOS_GAS } from '../data/gasConstants'

const Section3 = ({ sections, onAccessoryAdd, material, gasType }) => {
  const [currentAccessory, setCurrentAccessory] = useState({
    tramoId: '',
    accesorio: '',
    medida: '',
    cantidad: 1
  })

  // Lista de accesorios
  const accesorios = [
    'Unión Normal',
    'Codo Normal a 45º',
    'Codo Normal a 90º',
    'Codo MH a 45º',
    'Codo MH a 90º',
    'Codo 90º con rosca hembra',
    'Codo 90º con base H. larga',
    'Codo 90º con base H. extra larga',
    'Cupla Reducción HH',
    'Buje Reducción',
    'Buje Reducción MH',
    'Transición Hembra',
    'Transición Macho',
    'Te Normal flujo a 90º',
    'Te Normal flujo a través',
    'Te Reducción Central flujo a 90º',
    'Te Reducción Central flujo a través',
    'Te Reducción Exterior',
    'Llave Esférica',
    'Cupla Electrofusión',
    'Curva de Sobrepasaje',
    'Niple corto con tope',
    'Reductor Anular',
    'Montura Derivación'
  ]

  // Lista de medidas
  const medidas = [
    '20 mm',
    '25 mm',
    '32 mm',
    '40 mm',
    '50 mm',
    '63 mm',
    '75 mm',
    '90 mm',
    '110 mm',
    '1/2"',
    '3/4"',
    '1"',
    '1 1/4"',
    '1 1/2"',
    '2"',
    '2 1/2"',
    '3"',
    '4"',
    '45°',
    '90°'
  ]

  const handleInputChange = (field, value) => {
    setCurrentAccessory(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddAccessory = () => {
    const equivalente = buscarEquivalente(currentAccessory.accesorio, currentAccessory.medida)
    const equivalenteTotal = equivalente * currentAccessory.cantidad

    const accessoryData = {
      id: Date.now(),
      accesorio: currentAccessory.accesorio,
      medida: currentAccessory.medida,
      cantidad: currentAccessory.cantidad,
      equivalente: equivalente,
      equivalenteTotal: equivalenteTotal
    }

    onAccessoryAdd(currentAccessory.tramoId, accessoryData)

    // Reset form pero mantener el tramo seleccionado
    setCurrentAccessory({
      tramoId: currentAccessory.tramoId,
      accesorio: '',
      medida: '',
      cantidad: 1
    })
  }

  const canAddAccessory = currentAccessory.tramoId &&
    currentAccessory.accesorio &&
    currentAccessory.medida &&
    currentAccessory.cantidad >= 1

  // Obtener tramos que tienen accesorios
  const tramosConAccesorios = sections.filter(section => section.accessories && section.accessories.length > 0)

  // Calcular totales del proyecto
  const totalAccesorios = sections.reduce((total, section) => {
    if (!section.accessories || !Array.isArray(section.accessories)) return total;
    return total + section.accessories.reduce((subtotal, acc) => {
      return subtotal + (parseInt(acc.cantidad) || 1);
    }, 0);
  }, 0);

  const equivalenteTotalProyecto = sections.reduce((total, section) => {
    if (!section.accessories || !Array.isArray(section.accessories)) return total;
    return total + section.accessories.reduce((subtotal, acc) => {
      return subtotal + (parseFloat(acc.equivalenteTotal) || 0);
    }, 0);
  }, 0);

  // Debug: mostrar datos en consola
  console.log('=== DEBUG - Section3 ===');
  console.log('Sections data:', JSON.parse(JSON.stringify(sections)));
  console.log('Total accesorios calculado:', totalAccesorios);
  console.log('Equivalente total proyecto calculado:', equivalenteTotalProyecto);
  console.log('========================');

  return (
    <div className="section">
      <h2>Sección 3: Accesorios por Tramo</h2>

      <div className="accessory-form">
        <h3>Agregar Accesorio</h3>
        {currentAccessory.tramoId && (
          <div className="selected-tramo-info">
            <div className="tramo-info-content">
              <strong>Tramo seleccionado:</strong> {sections.find(s => s.id === currentAccessory.tramoId)?.tramoName}
              <span className="tramo-details"> - {sections.find(s => s.id === currentAccessory.tramoId)?.artefacto}</span>
            </div>
            <button
              className="clear-tramo-button"
              onClick={() => setCurrentAccessory(prev => ({ ...prev, tramoId: '', accesorio: '', medida: '', cantidad: 1 }))}
              title="Cambiar tramo"
            >
              ✕ Cambiar Tramo
            </button>
          </div>
        )}
        {(() => {
          const selectedTramo = sections.find(s => s.id === currentAccessory.tramoId);
          if (selectedTramo && selectedTramo.isCompound) {
            return (
              <div className="compound-tramo-message" style={{ padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '8px', textAlign: 'center' }}>
                <p><strong>{selectedTramo.tramoName}</strong> es un Tramo de Pasaje (Compuesto).</p>
                <p>No lleva accesorios propios. Hereda la Longitud Equivalente de sus tramos hijos.</p>
              </div>
            )
          }
          return (
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="tramo">Tramo:</label>
                <select
                  id="tramo"
                  value={currentAccessory.tramoId}
                  onChange={(e) => handleInputChange('tramoId', Number(e.target.value))}
                >
                  <option value="">Seleccionar tramo</option>
                  {sections.filter(s => !s.isCompound).map(section => (
                    <option key={section.id} value={section.id}>
                      {section.tramoName} - {section.artefacto}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="accesorio">Accesorio:</label>
                <select
                  id="accesorio"
                  value={currentAccessory.accesorio}
                  onChange={(e) => handleInputChange('accesorio', e.target.value)}
                >
                  <option value="">Seleccionar accesorio</option>
                  {accesorios.map(accesorio => (
                    <option key={accesorio} value={accesorio}>
                      {accesorio}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="medida">Medida:</label>
                <select
                  id="medida"
                  value={currentAccessory.medida}
                  onChange={(e) => handleInputChange('medida', e.target.value)}
                >
                  <option value="">Seleccionar medida</option>
                  {medidas.map(medida => (
                    <option key={medida} value={medida}>
                      {medida}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="cantidad">Cantidad:</label>
                <input
                  type="number"
                  id="cantidad"
                  value={currentAccessory.cantidad}
                  onChange={(e) => handleInputChange('cantidad', e.target.value === '' ? '' : parseInt(e.target.value))}
                  min="1"
                  step="1"
                  placeholder="Cantidad"
                />
              </div>

              <button
                className="add-button"
                onClick={handleAddAccessory}
                disabled={!canAddAccessory}
              >
                {currentAccessory.tramoId ? 'Agregar Otro Accesorio' : 'Agregar Accesorio'}
              </button>

              {canAddAccessory && (
                <div className="preview">
                  <h4>Vista Previa:</h4>
                  <div className="preview-item">
                    <strong>Tramo:</strong> {sections.find(s => s.id === currentAccessory.tramoId)?.tramoName}
                    <br />
                    <strong>Accesorio:</strong> {currentAccessory.accesorio}
                    <br />
                    <strong>Medida:</strong> {currentAccessory.medida}
                    <br />
                    <strong>Cantidad:</strong> {currentAccessory.cantidad}
                    <br />
                    <strong>Equivalente unitario:</strong> {buscarEquivalente(currentAccessory.accesorio, currentAccessory.medida).toFixed(3)}
                    <br />
                    <strong>Equivalente total:</strong> {(buscarEquivalente(currentAccessory.accesorio, currentAccessory.medida) * currentAccessory.cantidad).toFixed(3)}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {tramosConAccesorios.length > 0 && (
        <div className="accessories-list">
          <h3>Accesorios por Tramo</h3>
          {tramosConAccesorios.map(section => {
            const totalUnidadesTramo = section.accessories.reduce((total, acc) => total + (acc.cantidad || 1), 0)
            const equivalenteTotalTramo = section.accessories.reduce((total, acc) => total + (acc.equivalenteTotal || 0), 0)

            return (
              <div key={section.id} className="tramo-accessories">
                <h4>{section.tramoName} - {section.artefacto}</h4>
                <div className="accessories-grid">
                  {section.accessories.map(accessory => (
                    <div key={accessory.id} className="accessory-item">
                      <div className="accessory-info">
                        <span className="accessory-name">{accessory.accesorio}</span>
                        <span className="accessory-measure">{accessory.medida}</span>
                        <span className="accessory-quantity">Cant: {accessory.cantidad}</span>
                        <span className="accessory-equivalent">Equiv: {accessory.equivalenteTotal?.toFixed(3) || 'N/A'}</span>
                      </div>
                      <button className="delete-button">Eliminar</button>
                    </div>
                  ))}
                </div>
                <div className="tramo-summary">
                  <div className="summary-row">
                    <strong>Total unidades en este tramo: {totalUnidadesTramo}</strong>
                  </div>
                  <div className="summary-row">
                    <strong>Equivalente total: {equivalenteTotalTramo.toFixed(3)}</strong>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {sections.length === 0 && (
        <div className="no-sections">
          <p>Primero debes agregar tramos en la Sección 2 para poder configurar accesorios.</p>
        </div>
      )}

      {sections.length > 0 && (
        <div className="project-summary">
          <h3>Resumen del Proyecto</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <strong>Total de Accesorios:</strong> {totalAccesorios}
            </div>
            <div className="summary-item">
              <strong>Equivalente Total Proyecto:</strong> {equivalenteTotalProyecto.toFixed(3)}
            </div>
          </div>

          <div className="tramo-breakdown">
            <h4>Planilla de Cálculo:</h4>
            <div className="table-responsive">
              <table className="calculation-table">
                <thead>
                  <tr>
                    <th>Tramo</th>
                    <th>Artefacto</th>
                    <th>Consumo<br />(Kcal/h)</th>
                    <th>Consumo<br />(m³/h)</th>
                    <th>L. Aparente<br />(Físico)</th>
                    <th>L. Real<br />(al Medidor)</th>
                    <th>Accesorios<br />(Cant)</th>
                    <th>L. Equiv.<br />(m)</th>
                    <th>L. Calc.<br />(m)</th>
                    <th>Diámetro<br />(mm)</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    // Pre-cálculo de valores para manejar dependencias de tramos compuestos
                    // Asumimos que los tramos hijos se crearon ANTES (están antes en el array 'sections')
                    const computedData = new Map();

                    return sections.map(section => {
                      const totalUnidadesTramo = (section.accessories || []).reduce((total, acc) => total + (acc.cantidad || 1), 0);
                      let equivalenteTotalTramo = 0;
                      let longitudCalculo = 0;

                      // Lógica de Tramos
                      if (section.isCompound && section.childIds && section.childIds.length > 0) {
                        // TRAMO COMPUESTO:
                        // 1. Buscar entre los hijos aquel que tenga la MAYOR Longitud de Cálculo.
                        // 2. Heredar la Longitud Equivalente de ese hijo ganador.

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
                        // Longitud de Cálculo = Longitud Real al Medidor (Manual) + Equivalente Heredada
                        longitudCalculo = (section.longitudMedidor || 0) + equivalenteTotalTramo;

                      } else {
                        // TRAMO FINAL / SIMPLE:
                        // Equivalente = Suma de accesorios propios
                        equivalenteTotalTramo = (section.accessories || []).reduce((total, acc) => total + (acc.equivalenteTotal || 0), 0);
                        // Longitud de Cálculo = Longitud Real al Medidor + Equivalente Propia
                        longitudCalculo = (section.longitudMedidor || 0) + equivalenteTotalTramo;
                      }

                      // Guardar para uso futuro por tramos padres
                      computedData.set(section.id, {
                        lCalculada: longitudCalculo,
                        lEquivalente: equivalenteTotalTramo
                      });

                      // Determinar tabla a usar
                      const gasData = TIPOS_GAS[gasType || 'natural'];
                      const tableKey = gasData?.tablas?.[material || 'termofusion'] || 'natural_termofusion';

                      const diametroCalculado = buscarDiametro(longitudCalculo, parseFloat(section.consumoM3 || 0), tableKey);

                      return (
                        <tr key={section.id} style={section.isCompound ? { backgroundColor: '#f0f7ff' } : {}}>
                          <td>
                            {section.tramoName}
                            {section.isCompound && <span style={{ fontSize: '0.8em', color: '#666', display: 'block' }}>(Pasaje)</span>}
                          </td>
                          <td>{section.artefacto}</td>
                          <td>{Math.round(section.consumoKcal)}</td> {/* Entero */}
                          <td>{section.consumoM3}</td>
                          <td>{section.longitudAparente}</td>
                          <td>{section.longitudMedidor}</td>
                          <td className="text-center">{section.isCompound ? '-' : totalUnidadesTramo}</td>
                          <td>{equivalenteTotalTramo.toFixed(3)}</td>
                          <td><strong>{longitudCalculo.toFixed(3)}</strong></td>
                          <td className="diametro-cell"><strong>{diametroCalculado}</strong></td>
                        </tr>
                      )
                    });
                  })()}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Section3
