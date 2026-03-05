function Input({ id, label, inputType, placeHolder, datakey, onChange, inputValue }) {
    return (
        <div className="input flex flex-column">
            <label htmlFor={id}>{label}</label>
            {inputType === "textarea" ? (
                <textarea id={id} placeholder={placeHolder} data-key={datakey} onChange={onChange} value={inputValue}/>
            ) : (
                <input id={id} type={inputType} placeholder={placeHolder} data-key={datakey} onChange={onChange} value={inputValue}/>
            )}
        </div>
    );   
}

function PersonalInfo({ handleChange, data }) {
    return (
        <div className="section" data-section="personal">
            <Input id={"full-name"} label={"Full name"} inputType={"text"} datakey={"fullName"} onChange={handleChange} placeHolder={"Your full name"} inputValue={data.fullName}></Input>
            <Input id={"email"} label={"Email"} inputType={"email"} datakey={"email"} onChange={handleChange} placeHolder={"Your email"} inputValue={data.email}></Input>
            <Input id={"phone-number"} label={"Phone number"} inputType={"tel"} datakey={"phoneNumber"} onChange={handleChange} placeHolder={"Your phone number"} inputValue={data.phoneNumber}></Input>
        </div>
    );
}

function Education({ handleChange, data, handleSectionClick, handleDeleteClick }) {
    return (
        <div className="section" data-section="education" data-id={data.id}>
            <button className="flex space-between" type="button" onClick={handleSectionClick}>
                {data.name !== "" ? data.name : "New entry"}
                <img src="./assets/delete_icon.png" alt="delete" onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(e);
                }}/>
            </button>
            <div className="container">
                <Input id={`school-name-${data.id}`} label={"School"} inputType={"text"} datakey={"name"} onChange={handleChange} placeHolder={"School/Institution name"} inputValue={data.name}></Input>
                <Input id={`title-study-${data.id}`} label={"Degree"} inputType={"text"} datakey={"title"} onChange={handleChange} placeHolder={"Degree name"} inputValue={data.title}></Input>
                <Input id={`date-from-${data.id}`} label={"Start date"} inputType={"text"} datakey={"startDate"} onChange={handleChange} placeHolder={"Start date"} inputValue={data.startDate}></Input>
                <Input id={`date-until-${data.id}`} label={"End date"} inputType={"text"} datakey={"endDate"} onChange={handleChange} placeHolder={"End date"} inputValue={data.endDate}></Input>
                <Input id={`location-${data.id}`} label={"Location"} inputType={"text"} datakey={"location"} onChange={handleChange} placeHolder={"School/Institution location"} inputValue={data.location}></Input>
            </div>
        </div>
    );
}

function Experience({ handleChange, data, handleSectionClick, handleDeleteClick }) {
    return (
        <div className="section" data-section="experience" data-id={data.id}>
            <button className="flex space-between" type="button" onClick={handleSectionClick}>
                {data.name !== "" ? data.name : "New entry"}
                <img src="./assets/delete_icon.png" alt="delete" onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(e);
                }}/>
            </button>
            <div className="container">
                <Input id={`company-name-${data.id}`} label={"Company"} inputType={"text"} datakey={"name"} onChange={handleChange} placeHolder={"Company name"} inputValue={data.name}></Input>
                <Input id={`position-title-${data.id}`} label={"Position"} inputType={"text"} datakey={"title"} onChange={handleChange} placeHolder={"Position name"} inputValue={data.title}></Input>
                <Input id={`date-from-${data.id}`} label={"Start date"} inputType={"text"} datakey={"startDate"} onChange={handleChange} placeHolder={"Start date"} inputValue={data.startDate}></Input>
                <Input id={`date-until-${data.id}`} label={"End date"} inputType={"text"} datakey={"endDate"} onChange={handleChange} placeHolder={"End date"} inputValue={data.endDate}></Input>
                <Input id={`location-${data.id}`} label={"Location"} inputType={"text"} datakey={"location"} onChange={handleChange} placeHolder={"Company location"} inputValue={data.location}></Input>
                <Input id={`descriptions-${data.id}`} label={"Description"} inputType={"textarea"} datakey={"description"} onChange={handleChange} placeHolder={"Job description"} inputValue={data.description}></Input>
            </div>
        </div>
    );
}

function CreateSection({ handleClick }) {
    return (
        <button type="button" onClick={handleClick}>
            Add entry
        </button>
    );
}

function Droplist({ title, handleCreateSection, data, handleDetailsChange, handleDeleteClick }) {
    function handleClick(e) {
        const hiddenContent = e.target.closest("button").nextElementSibling;
        hiddenContent.classList.toggle("open");

        e.target.closest("button").querySelector("img").classList.toggle("open");
    }

    function handleSectionClick(e) {
        const hiddenContent = e.target.nextElementSibling;
        hiddenContent.classList.toggle("open");
    }

    return (
        <div className="expand">
            <button type="button" onClick={handleClick} className="flex space-between">
                <h2>{title}</h2>
                <img src="./assets/droplist_icon.png" alt="drop list" />
            </button>
            <div className="flex flex-column align-center">
                <div className="sectionContainer">
                    {data.map(obj => { if (title === "Education") {
                        return <Education handleChange={handleDetailsChange} data={obj} key={obj.id} handleSectionClick={handleSectionClick} handleDeleteClick={handleDeleteClick}></Education>;
                    } else {
                        return <Experience handleChange={handleDetailsChange} data={obj} key={obj.id} handleSectionClick={handleSectionClick} handleDeleteClick={handleDeleteClick}></Experience>;
                    }})}
                </div>
                <CreateSection handleClick={handleCreateSection}></CreateSection>
            </div>
        </div>
    );
}

export default function Info({ handlePersonalInfoChange, handleDetailsChange, createEducationSection, createExperienceSection, personalInfo, details, handleDeleteClick }) {
    return (
        <div id="get-data">
            <form className="flex flex-column">
                <h2>Personal Details</h2>
                <PersonalInfo handleChange={handlePersonalInfoChange} data={personalInfo}></PersonalInfo>
                <Droplist title={"Education"} handleCreateSection={createEducationSection} data={details.education} handleDetailsChange={handleDetailsChange} handleDeleteClick={handleDeleteClick}></Droplist>
                <Droplist title={"Experience"} handleCreateSection={createExperienceSection} data={details.experience} handleDetailsChange={handleDetailsChange} handleDeleteClick={handleDeleteClick}></Droplist>
            </form>
        </div>
    );
}