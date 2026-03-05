function Contact({ type, text }) {
    return (
        <div className="contact">
            <img src={`./assets/${type}-outline.png`} alt={type} />
            <span>{text}</span>
        </div>
    );
}

function Header({ info }) {
    return (
        <header>
            <h1>{info.fullName}</h1>
            <div className="contacts">
                <Contact type="email" text={info.email}></Contact>
                <Contact type="phone" text={info.phoneNumber}></Contact>
            </div>
        </header>
    );
}

function Info({ info }) {
    return (
        <div className="info">
            <div>
                <span>{info.startDate} - {info.endDate}</span>
                {info.location ? <span>{info.location}</span> : ""}
            </div>
            <div>
                <span>{info.name}</span>
                <span>{info.title}</span>
                {info.description ? <span>{info.description}</span> : ""}
            </div>
        </div>
    );
}

function DisplayInfo({ title, content }) {
    return (
        <div className="display-info">
            <h2>{title}</h2>
                {content.map(
                    info => <Info info={info} key={info.id}></Info>
                )}
        </div>
    );
}

export default function Resume({ personalInfo, details }) {
    return (
        <div id="resume">
            <Header info={personalInfo}></Header>
            <div className="content">
                <DisplayInfo title={"Education"} content={details.education}></DisplayInfo>
                <DisplayInfo title={"Professional Experience"} content={details.experience}></DisplayInfo>
            </div>
        </div>
    );
}