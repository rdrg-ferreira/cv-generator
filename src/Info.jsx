function Input({ id, label, inputType, inputValue }) {
    return (
        <div className="input">
            <label htmlFor={id}>{label}</label>
            {inputType === "textarea" ? (
                <textarea id={id} value={inputValue} />
            ) : (
                <input type={inputType} value={inputValue} id={id}/>
            )}
        </div>
    );   
}

function PersonalInfo() {
    return (
        <div className="section">
            <Input id={"full-name"} label={"Full Name"} inputType={"text"}></Input>
            <Input id={"email"} label={"Email"} inputType={"email"}></Input>
            <Input id={"phone-number"} label={"Phone Number"} inputType={"tel"}></Input>
        </div>
    );
}

function Education() {
    return (
        <div className="section">
            <Input id={"school-name"} label={"School Name"} inputType={"text"}></Input>
            <Input id={"title-study"} label={"Title of Study"} inputType={"text"}></Input>
            <Input id={"date-study"} label={"Date of Study"} inputType={"date"}></Input>
        </div>
    );
}

function Experience() {
    return (
        <div className="section">
            <Input id={"company-name"} label={"Coompany Name"} inputType={"text"}></Input>
            <Input id={"position-title"} label={"Position Title"} inputType={"text"}></Input>
            <Input id={"job-responsabilities"} label={"Description"} inputType={"textarea"}></Input>
            <Input id={"date-from"} label={"Start Date: "} inputType={"date"}></Input>
            <Input id={"date-until"} label={"End Date: "} inputType={"date"}></Input>
        </div>
    );
}

export default function Info() {
    return (
        <div id="get-data">
            <h2>Enter your information</h2>
            <form action="">
                <PersonalInfo></PersonalInfo>
                <Education></Education>
                <Experience></Experience>
            </form>
        </div>
    );
}