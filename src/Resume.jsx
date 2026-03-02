function Contact({ type, text }) {
    return (
        <div className="contact">
            <img src={"./assets/" + {type}} alt={type} />
            <span>{text}</span>
        </div>
    );
}

function Header({ name, email, phoneNumber }) {
    return (
        <header>
            <h1>{name}</h1>
            <div className="contacts">
                <Contact type="email" text={email}></Contact>
                <Contact type="phone" text={phoneNumber}></Contact>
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
                    info => <Info info={info}></Info>
                )}
        </div>
    );
}

export default function Resume() {
    const edu = { name: "UC", title: "LEI", startDate: "Sep 2023", endDate: "May 2026", location: "Coimbra, Portugal" };
    const pro = { name: "Empresa", title: "SWE", startDate: "Jul 2026", endDate: "Present", description: "I do loads of work", location: "Coimbra, Portugal" };
    return (
        <div id="resume">
            <Header></Header>
            <div className="content">
                <DisplayInfo title={"Education"} content={[edu]}></DisplayInfo>
                <DisplayInfo title={"Professional Experience"} content={[pro]}></DisplayInfo>
            </div>
        </div>
    );
}