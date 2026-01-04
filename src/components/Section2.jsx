import { useState } from 'react'
import './Section2.css'

const Section2 = ({ sections, onSectionAdd, gasType }) => {
  const [currentSection, setCurrentSection] = useState({
    name1: '',
    name2: '',
    artefacto: '',
    consumoKcal: '',
    longitudAparente: '', // Longitud física del tramo (para presupuesto)
    longitudMedidor: '',  // Longitud real de cálculo desde el medidor
    isCompound: false,
    selectedChildren: []
  })

  // Orden solicitado: A al principio para la primera parte.
  const name1Options = [...'ABCDEFGHIJKLM'.split(''), 'R', ...Array.from({ length: 10 }, (_, i) => String(i + 1))]
  const name2Options = [...Array.from({ length: 10 }, (_, i) => String(i + 1)), 'M']

  const artefactos = [
    'Cocina',
    'Horno',
    'Calefón',
    'Termotanque',
    'Estufa',
    'Caldera'
  ]

  const handleInputChange = (field, value) => {
    setCurrentSection(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleChildToggle = (childId) => {
    setCurrentSection(prev => {
      const isSelected = prev.selectedChildren.includes(childId)
      return {
        ...prev,
        selectedChildren: isSelected
          ? prev.selectedChildren.filter(id => id !== childId)
          : [...prev.selectedChildren, childId]
      }
    })
  }

  const handleAddSection = () => {
    const tramoName = `${currentSection.name1}-${currentSection.name2}`
    // Usar el valor calorífico según el tipo de gas seleccionado (o default a Natural si no hay selección)
    const calorifico = gasType === 'envasado' ? 22380 : 9300;

    let consumoKcalFinal = 0;
    let consumoM3Final = 0;
    let artefactoLabel = '';

    if (currentSection.isCompound) {
      // Calcular consumo sumando hijos
      const childSections = sections.filter(s => currentSection.selectedChildren.includes(s.id));
      consumoKcalFinal = childSections.reduce((sum, s) => sum + parseFloat(s.consumoKcal || 0), 0);
      consumoM3Final = (consumoKcalFinal / calorifico).toFixed(4);

      const childNames = childSections.map(s => s.tramoName).join(', ');
      artefactoLabel = `Paso (${childNames})`;
    } else {
      consumoKcalFinal = parseFloat(currentSection.consumoKcal);
      consumoM3Final = (consumoKcalFinal / calorifico).toFixed(4);
      artefactoLabel = currentSection.artefacto;
    }

    const sectionData = {
      id: Date.now(),
      tramoName,
      artefacto: artefactoLabel,
      consumoKcal: consumoKcalFinal.toFixed(2),
      consumoM3: consumoM3Final,
      longitudAparente: parseFloat(currentSection.longitudAparente), // Para compras
      longitudMedidor: parseFloat(currentSection.longitudMedidor), // Para cálculo hidráulico
      isCompound: currentSection.isCompound,
      childIds: currentSection.isCompound ? currentSection.selectedChildren : []
    }

    onSectionAdd(sectionData)

    // Reset form
    setCurrentSection({
      name1: '',
      name2: '',
      artefacto: '',
      consumoKcal: '',
      longitudAparente: '',
      longitudMedidor: '',
      isCompound: false,
      selectedChildren: []
    })
  }

  const canAddSection = currentSection.name1 &&
    currentSection.name2 &&
    currentSection.longitudAparente &&
    currentSection.longitudMedidor &&
    (currentSection.isCompound
      ? currentSection.selectedChildren.length > 0
      : currentSection.artefacto && currentSection.consumoKcal)

  return (
    <div className="section">
      <h2>Sección 2: Configuración de Tramos</h2>

      <div className="section-form">
        <div className="tramo-name-section">
          <h3>Nombre del Tramo</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Primera Parte:</label>
              <select
                value={currentSection.name1}
                onChange={(e) => handleInputChange('name1', e.target.value)}
              >
                <option value="">Seleccionar opción</option>
                {name1Options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Segunda Parte:</label>
              <select
                value={currentSection.name2}
                onChange={(e) => handleInputChange('name2', e.target.value)}
              >
                <option value="">Seleccionar opción</option>
                {name2Options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="tramo-type-toggle">
          <div className="type-options" style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
            <label className="radio-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: '500' }}>
              <input
                type="radio"
                name="tramoType"
                checked={!currentSection.isCompound}
                onChange={() => handleInputChange('isCompound', false)}
              />
              Carga por Artefacto (Tramo Final)
            </label>
            <label className="radio-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: '500' }}>
              <input
                type="radio"
                name="tramoType"
                checked={currentSection.isCompound}
                onChange={() => handleInputChange('isCompound', true)}
              />
              Suma de Tramos (Tramo de Pasaje)
            </label>
          </div>
        </div>

        <div className="artefacto-section">
          <h3>{currentSection.isCompound ? 'Selección de Tramos Anteriores' : 'Configuración del Artefacto'}</h3>

          {currentSection.isCompound ? (
            <div className="children-selection">
              <p>Seleccione los tramos que pasan por este nuevo tramo:</p>
              {sections.length === 0 ? (
                <p className="no-sections-warning">No hay tramos cargados para sumar.</p>
              ) : (
                <div className="checklist">
                  {sections.map(s => (
                    <label key={s.id} className="checklist-item">
                      <input
                        type="checkbox"
                        checked={currentSection.selectedChildren.includes(s.id)}
                        onChange={() => handleChildToggle(s.id)}
                      />
                      {s.tramoName} ({s.artefacto}) - {s.consumoM3} m³
                    </label>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="artefacto">Artefacto:</label>
                <select
                  id="artefacto"
                  value={currentSection.artefacto}
                  onChange={(e) => handleInputChange('artefacto', e.target.value)}
                >
                  <option value="">Seleccionar artefacto</option>
                  {artefactos.map(artefacto => (
                    <option key={artefacto} value={artefacto}>
                      {artefacto}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="consumoKcal">Consumo (Kcal):</label>
                <input
                  type="number"
                  id="consumoKcal"
                  value={currentSection.consumoKcal}
                  onChange={(e) => handleInputChange('consumoKcal', e.target.value)}
                  placeholder="Ingrese consumo entero"
                  min="0"
                  step="1"
                  onKeyDown={(e) => {
                    // Prevent decimal point
                    if (e.key === '.' || e.key === ',') e.preventDefault();
                  }}
                />
              </div>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="longitudAparente">Longitud Aparente (m) - Físico:</label>
              <input
                type="number"
                id="longitudAparente"
                value={currentSection.longitudAparente}
                onChange={(e) => handleInputChange('longitudAparente', e.target.value)}
                placeholder="Largo del caño real"
                min="0"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label htmlFor="longitudMedidor">Longitud al Medidor (m) - Cálculo:</label>
              <input
                type="number"
                id="longitudMedidor"
                value={currentSection.longitudMedidor}
                onChange={(e) => handleInputChange('longitudMedidor', e.target.value)}
                placeholder="Distancia al medidor"
                min="0"
                step="0.01"
              />
            </div>

            <button
              className="add-button"
              onClick={handleAddSection}
              disabled={!canAddSection}
            >
              Agregar Tramo
            </button>
          </div>
        </div>

        {canAddSection && (
          <div className="preview">
            <h4>Vista Previa:</h4>
            <div className="preview-item">
              <strong>Tramo:</strong> {currentSection.name1}-{currentSection.name2}
              <br />
              <strong>Tipo:</strong> {currentSection.isCompound ? 'Intermedio (Suma)' : 'Final (Artefacto)'}
              <br />
              {currentSection.isCompound ? (
                <>
                  <strong>Tramos Sumados:</strong> {currentSection.selectedChildren.length}
                  <br />
                </>
              ) : (
                <>
                  <strong>Artefacto:</strong> {currentSection.artefacto}
                  <br />
                  <strong>Consumo:</strong> {currentSection.consumoKcal} Kcal
                  <br />
                  <strong>Conversión:</strong> {(parseFloat(currentSection.consumoKcal) / (gasType === 'envasado' ? 22380 : 9300)).toFixed(4)} m³
                  <br />
                </>
              )}
              <strong>L. Aparente:</strong> {currentSection.longitudAparente} m
              <br />
              <strong>L. al Medidor:</strong> {currentSection.longitudMedidor} m
            </div>
          </div>
        )}
      </div>

      {sections.length > 0 && (
        <div className="sections-list">
          <h3>Tramos Agregados ({sections.length})</h3>
          {sections.map(section => (
            <div key={section.id} className="section-item">
              <div className="section-item-info">
                <span><strong>Tramo:</strong> {section.tramoName}</span>
                <span><strong>Artefacto:</strong> {section.artefacto}</span>
                <span><strong>Consumo:</strong> {section.consumoKcal} Kcal</span>
                <span><strong>m³:</strong> {section.consumoM3}</span>
                <span><strong>L. Aparente:</strong> {section.longitudAparente} m | <strong>L. Medidor:</strong> {section.longitudMedidor} m</span>
              </div>
              <button className="delete-button">Eliminar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Section2
