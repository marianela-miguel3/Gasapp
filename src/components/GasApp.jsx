import { useState } from 'react'
import './GasApp.css'
import Section1 from './Section1'
import Section2 from './Section2'
import Section3 from './Section3'
import Section4 from './Section4'

const GasApp = ({ onLogout }) => {
  const [projectData, setProjectData] = useState({
    material: '',
    gasType: '',
    sections: []
  })

  const handleMaterialChange = (material) => {
    setProjectData(prev => ({ ...prev, material }))
  }

  const handleGasTypeChange = (gasType) => {
    setProjectData(prev => ({ ...prev, gasType }))
  }

  const handleSectionAdd = (sectionData) => {
    // Agregar un array de accesorios vacío a cada nuevo tramo
    const sectionWithAccessories = {
      ...sectionData,
      accessories: []
    }

    setProjectData(prev => ({
      ...prev,
      sections: [...prev.sections, sectionWithAccessories]
    }))
  }

  const handleAccessoryAdd = (tramoId, accessoryData) => {
    setProjectData(prev => ({
      ...prev,
      sections: prev.sections.map(section =>
        section.id === tramoId
          ? { ...section, accessories: [...section.accessories, accessoryData] }
          : section
      )
    }))
  }

  return (
    <div className="gas-app">
      <header className="app-header">
        <h1>GasApp - Cálculo de Cañería Mínima</h1>
        <button onClick={onLogout} className="logout-button">
          Cerrar Sesión
        </button>
      </header>

      <main className="app-main">
        <Section1
          material={projectData.material}
          gasType={projectData.gasType}
          onMaterialChange={handleMaterialChange}
          onGasTypeChange={handleGasTypeChange}
        />

        <Section2
          sections={projectData.sections}
          onSectionAdd={handleSectionAdd}
          gasType={projectData.gasType}
        />

        <Section3
          sections={projectData.sections}
          onAccessoryAdd={handleAccessoryAdd}
          material={projectData.material}
          gasType={projectData.gasType}
        />

        <Section4
          sections={projectData.sections}
          material={projectData.material}
          gasType={projectData.gasType}
        />
      </main>
    </div>
  )
}

export default GasApp
