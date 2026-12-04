
export const projects = [
    {
        id: 1,
        title: "ResumeAI",
        description: "AI powered resume reviewer with scores, keyword gaps and suggestions using OpenAI API.",
        tags: ["React", "Node.js", "OpenAI API", "Express"],
        liveUrl: "https://resume-reviewer-2b21urp5u-dip-rai-1s-projects.vercel.app",
        githubUrl: "https://github.com/Dip-Rai-1/resume-reviewer",
        featured: true,
        icon: "file-text",

        caseStudy: [
            { label: "Problem", text: "Job seekers rarely know why their resume gets filtered out, or which keywords they're missing for a given role." },
            { label: "What I built", text: "A React + Express app that sends a resume to the OpenAI API and returns a score, keyword gaps and concrete suggestions." },
            { label: "Stack", text: "React, Node.js, Express and the OpenAI API, deployed on Vercel." }
        ]
    },
    {
        id: 2,
        title: "Fast React Pizza Co.",
        description: "Full stack pizza ordering app with real-time order tracking and GPS address detection.",
        tags: ["React", "Redux", "React Router"],
        liveUrl: "https://pizza-delivery-app-chi.vercel.app",
        githubUrl: "https://github.com/Dip-Rai-1/PizzaDeliveryAPP",
        featured: false,
        icon: "pizza"
    },
    {
        id: 3,
        title: "Self Password Reset",
        description: "Institutional password reset system for ATMC using Azure AD and Microsoft Authenticator.",
        tags: ["Node.js", "Azure AD", "Express"],
        liveUrl: null,
        githubUrl: "https://github.com/Dip-Rai-1/selfpasswordreset",
        featured: false,
        icon: "lock"
    },
    {
        id: 4,
        title: "React Quiz App",
        description: "Interactive timed quiz app built with useReducer and Context API for state management.",
        tags: ["React", "Context API", "useReducer"],
        liveUrl: "https://react-quiz-app-omega-seven.vercel.app",
        githubUrl: "https://github.com/Dip-Rai-1/react-quiz-app",
        featured: false,
        icon: "brain"
    }
]