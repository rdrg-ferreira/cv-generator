function Input({ id, label, inputType, placeHolder, datakey, onChange }) {
    return (
        <div className="input">
            <label htmlFor={id}>{label}</label>
            {inputType === "textarea" ? (
                <textarea id={id} placeholder={placeHolder} data-key={datakey} onChange={onChange} />
            ) : (
                <input id={id} type={inputType} placeholder={placeHolder} data-key={datakey} onChange={onChange}/>
            )}
        </div>
    );   
}

function PersonalInfo({ handleChange }) {
    return (
        <div className="section" data-section="personal">
            <Input id={"full-name"} label={"Full Name"} inputType={"text"} datakey={"fullName"} onChange={handleChange}></Input>
            <Input id={"email"} label={"Email"} inputType={"email"} datakey={"email"} onChange={handleChange}></Input>
            <Input id={"phone-number"} label={"Phone Number"} inputType={"tel"} datakey={"phoneNumber"} onChange={handleChange}></Input>
        </div>
    );
}

function Education({ handleChange }) {
    return (
        <div className="section" data-section="education" data-id="1">
            <Input id={"school-name"} label={"School Name"} inputType={"text"} datakey={"name"} onChange={handleChange}></Input>
            <Input id={"title-study"} label={"Title of Study"} inputType={"text"} datakey={"title"} onChange={handleChange}></Input>
            <Input id={"date-study"} label={"Date of Study"} inputType={"date"} datakey={"startDate"} onChange={handleChange}></Input>
        </div>
    );
}

function Experience({ handleChange }) {
    return (
        <div className="section" data-section="experience" data-id="3">
            <Input id={"company-name"} label={"Coompany Name"} inputType={"text"} datakey={"name"} onChange={handleChange}></Input>
            <Input id={"position-title"} label={"Position Title"} inputType={"text"} datakey={"title"} onChange={handleChange}></Input>
            <Input id={"job-responsabilities"} label={"Description"} inputType={"textarea"} datakey={"description"} onChange={handleChange}></Input>
            <Input id={"date-from"} label={"Start Date: "} inputType={"date"} datakey={"startDate"} onChange={handleChange}></Input>
            <Input id={"date-until"} label={"End Date: "} inputType={"date"} datakey={"endDate"} onChange={handleChange}></Input>
        </div>
    );
}

export default function Info({ handlePersonalInfoChange, handleDetailsChange }) {
    return (
        <div id="get-data">
            <h2>Enter your information</h2>
            <form action="">
                <PersonalInfo handleChange={handlePersonalInfoChange}></PersonalInfo>
                <Education handleChange={handleDetailsChange}></Education>
                <Experience handleChange={handleDetailsChange}></Experience>
            </form>
        </div>
    );
}