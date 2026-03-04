export const mockPersonalInfo = {
    fullName: "Rodrigo Ferreira",
    email: "realemail@gmail.com",
    phoneNumber: "+351 963 323 127"
};

export const mockDetails = {
    education: [
        { 
            name: "UC",
            title: "LEI",
            startDate: "Sep 2023",
            endDate: "May 2026",
            location: "Coimbra, Portugal",
            id: crypto.randomUUID()
        },
        { 
            name: "The Odin Project",
            title: "JS Full Stack",
            startDate: "Aug 2025",
            endDate: "May 2026",
            id: crypto.randomUUID()
        }
    ],

    experience: [
        { 
            name: "Empresa",
            title: "SWE",
            startDate: "Jul 2026",
            endDate: "Present",
            description: "I do loads of work",
            location: "Coimbra, Portugal",
            id: crypto.randomUUID()
        }
    ]
}