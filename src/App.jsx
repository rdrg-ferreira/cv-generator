import { useState } from 'react'
import Info from './components/Info.jsx';
import Resume from './components/Resume.jsx';
import { mockPersonalInfo, mockDetails } from "./initialData.js";
import './styles/App.css'

function App() {
  const [personalInfo, setPersonalInfo] = useState(mockPersonalInfo);
  const [details, setDetails] = useState(mockDetails);

  function handlePersonalInfoChange(e) {
    const property = e.target.dataset.key;
    setPersonalInfo({ ...personalInfo, [property]: e.target.value });
  }

  function handleDetailsChange(e) {
    const newValue = e.target.value;
    const property = e.target.dataset.key;
    const section = e.target.closest(".section");
    const type = section.dataset.section;
    const id = section.dataset.id;

    setDetails({
      ...details,
      [type]: details[type].map(obj => {
        if (obj.id === id) return { ...obj, [property]: newValue };
        return obj;
      })
    });
  }

  function handleCreateSection(name, object) {
    const section = details[name].slice();
    section.push(object);
    setDetails({ ...details, [name]: section });        
  }

  function createEducationSection() {
    handleCreateSection("education", {
        name: "",
        title: "",
        startDate: "",
        endDate: "",
        location: "",
        id: crypto.randomUUID()
    });
  }

  function createExperienceSection() {
    handleCreateSection("experience", {
        name: "",
        title: "",
        startDate: "",
        endDate: "",
        description: "",
        location: "",
        id: crypto.randomUUID()
    });
  }

  function handleDeleteSectionClick(e) {
    const section = e.target.closest(".section");
    const id = section.dataset.id;
    const type = section.dataset.section;

    setDetails({
        ...details,
        [type]: details[type].filter(obj => obj.id !== id)
    });
  }

  return (
    <>
      <Info handlePersonalInfoChange={handlePersonalInfoChange} handleDetailsChange={handleDetailsChange} createEducationSection={createEducationSection} createExperienceSection={createExperienceSection} personalInfo={personalInfo} details={details} handleDeleteClick={handleDeleteSectionClick}></Info>
      <Resume personalInfo={personalInfo} details={details}></Resume>
    </>
  )
}

export default App
