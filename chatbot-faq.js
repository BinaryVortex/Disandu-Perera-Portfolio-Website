/**
 * Curated recruiter / visitor FAQs — edit wording here without touching chatbot logic.
 * Each item: phrases (substring match), answer (markdown-lite), optional followUps (questions to ask next).
 */
const CHATBOT_FAQ = [
    {
        id: "faq-who",
        phrases: [
            "who is disandu",
            "who are you",
            "introduce yourself",
            "what do you do",
            "what does disandu do",
        ],
        answer:
            "Disandu is a **full-stack developer & UI/UX designer** with a strong lean toward **Python and backend** work. He is completing **BSc (Hons) Computer Science** (Westminster via IIT), trains as a **software engineer at 99x**, and builds products across web, research, and community tech.",
        followUps: ["Education background", "Work experience at 99x", "Main technical skills"],
        weight: 2.2,
    },
    {
        id: "faq-hire",
        phrases: [
            "hire",
            "hiring",
            "open to work",
            "available for work",
            "job",
            "internship",
            "collaborate",
            "freelance",
            "work with him",
        ],
        answer:
            "For **internships, roles, or collaborations**, the best route is the [contact form](#contact) or [LinkedIn](https://www.linkedin.com/in/disandu-perera-8bb931264/). Mention your timeline and role — he balances degree work with industry experience at **99x**.",
        followUps: ["Download CV", "What projects has he built?", "GitHub profile"],
        weight: 2.1,
    },
    {
        id: "faq-cv",
        phrases: ["cv", "resume", "download cv", "curriculum"],
        answer:
            "You can **download his CV** from the hero section (“Download CV”) on this page, or ask him directly via [contact](#contact) for the latest version.",
        followUps: ["Education background", "Achievements and awards"],
        weight: 2,
    },
    {
        id: "faq-github",
        phrases: ["github", "binaryvortex", "open source", "code"],
        answer:
            "His GitHub is **[BinaryVortex](https://github.com/BinaryVortex)** — open-source work, apps, and ML notes. He has also been involved as a **GitHub Campus Expert** (see [My Journey](#journey)).",
        followUps: ["List some projects", "Final year project DebateTutor"],
        weight: 1.9,
    },
    {
        id: "faq-strength",
        phrases: [
            "strongest skill",
            "best at",
            "main stack",
            "primary language",
            "favourite language",
            "favorite language",
        ],
        answer:
            "Core strengths: **Python** and **backend architecture**, plus solid **JavaScript/React** and **UI/UX (Figma)**. He ranks Python and HTML/CSS highly on his [Skills](#skills) section — with NestJS/Node and MySQL for APIs and data.",
        followUps: ["Backend skills", "Projects using Python", "Experience at 99x"],
        weight: 2,
    },
    {
        id: "faq-fyp",
        phrases: [
            "fyp",
            "final year project",
            "final year",
            "dissertation",
            "debatetutor",
            "debate tutor",
            "agentic rag",
        ],
        answer:
            "**DebateTutor** is his final-year research: *Debate-Augmented Agentic RAG for Adaptive Educational Tutoring* — agentic AI, RAG, multi-agent debate-style reasoning for learning. Details on [My Journey](#journey) under the 2026 project milestone.",
        followUps: ["Tell me more about DebateTutor", "Research experience", "Machine learning projects"],
        weight: 2.3,
    },
    {
        id: "faq-99x",
        phrases: ["99x", "trainee software", "software engineer 99x", "ai hub"],
        answer:
            "From **June 2025**, Disandu is a **Trainee Software Engineer at 99x** — industry practice, collaboration with senior engineers, exposure to **AI initiatives** (99x AI Hub), and internal knowledge sharing.",
        followUps: ["Rootcode competition", "Quality Week 99x", "Main technical skills"],
        weight: 2.1,
    },
    {
        id: "faq-rootcode",
        phrases: ["rootcode", "tech triathlon", "triathlon", "competition 2026"],
        answer:
            "**Rootcode Tech Triathlon 2026:** semi-finalist (**Top 12** of 170 teams) and **Grand Finale finalist** (**Top 6** of 170). Full breakdown in [Achievements](#achievements).",
        followUps: ["Other achievements", "Projects", "Contact Disandu"],
        weight: 2.2,
    },
    {
        id: "faq-achievements",
        phrases: [
            "what are his achievements",
            "what are his acheivements",
            "his achievements",
            "his acheivements",
            "list achievements",
            "awards and achievements",
            "any awards",
        ],
        answer:
            "Highlights include **Rootcode Tech Triathlon 2026** (**Top 12** semi-finalist, **Top 6** grand finale of 170 teams), academic/professional certificates (Westminster foundation, project management, **Hult Prize** qualifier), and development workshops (**Quality Week 99x**, InsightX ML, Toastmasters, TED-Ed, AnalytIQ). Details in [Achievements](#achievements).",
        followUps: ["Rootcode competition", "Education background", "Work experience at 99x"],
        weight: 2.25,
    },
];

/** Maps casual wording to extra search terms (applied before scoring). */
const CHATBOT_PHRASE_ALIASES = [
    { match: "intern", terms: ["internship", "bellvantage", "99x", "professional"] },
    { match: "university", terms: ["westminster", "iit", "education", "bsc"] },
    { match: "school", terms: ["vidura", "college", "education"] },
    { match: "ai", terms: ["machine", "learning", "research", "debatetutor", "artificial"] },
    { match: "ml", terms: ["machine", "learning", "research"] },
    { match: "react", terms: ["javascript", "frontend", "projects"] },
    { match: "python", terms: ["backend", "skills"] },
    { match: "award", terms: ["achievement", "achievements", "certificate", "rootcode"] },
    { match: "acheive", terms: ["achievement", "achievements", "award", "rootcode"] },
    { match: "achieve", terms: ["achievement", "achievements", "award"] },
    { match: "campus expert", terms: ["github", "community", "campus"] },
];