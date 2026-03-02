import { useState } from 'react'
import Info from './Info.jsx';
import Resume from './Resume.jsx';
import './App.css'

function App() {
  const mockPersonalInfo = { fullName: "Rodrigo Ferreira", email: "realemail@gmail.com", phoneNumber: "+351 963 323 127" };
  const mockDetails = {
    education: [
      { name: "UC", title: "LEI", startDate: "Sep 2023", endDate: "May 2026", location: "Coimbra, Portugal", id:"1" },
      { name: "The Odin Project", title: "JS Full Stack", startDate: "Aug 2025", endDate: "May 2026", id:"2" }
    ],

    experience: [
      { name: "Empresa", title: "SWE", startDate: "Jul 2026", endDate: "Present", description: "I do loads of work", location: "Coimbra, Portugal", id:"3" }
    ]
  };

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
        if (obj.id === id) obj[property] = newValue;
        return obj;
      })
    });
  }

  return (
    <>
      <Info handlePersonalInfoChange={handlePersonalInfoChange} handleDetailsChange={handleDetailsChange}></Info>
      <Resume personalInfo={personalInfo} details={details}></Resume>
    </>
  )
}

export default App
