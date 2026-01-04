import './Section1.css'

const Section1 = ({ material, gasType, onMaterialChange, onGasTypeChange }) => {
  const materials = [
    { value: 'epoxi', label: 'Epoxi' },
    { value: 'termofusion', label: 'Termofusión' }
  ]

  const gasTypes = [
    { value: 'natural', label: 'Gas Natural' },
    { value: 'envasado', label: 'Gas Envasado' }
  ]

  return (
    <div className="section">
      <h2>Sección 1: Configuración del Proyecto</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="material">Tipo de Material:</label>
          <select
            id="material"
            value={material}
            onChange={(e) => onMaterialChange(e.target.value)}
          >
            <option value="">Seleccionar material</option>
            {materials.map(materialOption => (
              <option key={materialOption.value} value={materialOption.value}>
                {materialOption.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="gasType">Tipo de Gas:</label>
          <select
            id="gasType"
            value={gasType}
            onChange={(e) => onGasTypeChange(e.target.value)}
          >
            <option value="">Seleccionar tipo de gas</option>
            {gasTypes.map(gasOption => (
              <option key={gasOption.value} value={gasOption.value}>
                {gasOption.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(material || gasType) && (
        <div className="selection-summary">
          <h3>Configuración Seleccionada:</h3>
          <div className="summary-items">
            {material && (
              <div className="summary-item">
                <strong>Material:</strong> {materials.find(m => m.value === material)?.label}
              </div>
            )}
            {gasType && (
              <div className="summary-item">
                <strong>Tipo de Gas:</strong> {gasTypes.find(g => g.value === gasType)?.label}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Section1
