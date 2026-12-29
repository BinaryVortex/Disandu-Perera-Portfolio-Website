/**
 * Secondary knowledge — used when primary matching (FAQ, journey, projects, etc.) is low confidence.
 * Edit sections here; keywords drive matching. Kept in sync with portfolio facts.
 */
const CHATBOT_SECONDARY_KB = [
    {
        id: "kb-who",
        phrases: ["about disandu", "who he is", "personality", "happy spreader", "overview"],
        terms: "person personality yourself summary overview developer designer python backend spreader mentor collaborate",
        answerShort:
            "Disandu Perera is a **full-stack developer** and **UI/UX designer** who enjoys **Python** and **backend** work most. He describes himself as a **happy spreader** who likes to share knowledge, mentor and collaborate. [About](#about)",
        answerDetail:
            "Disandu Perera is a **full-stack developer** and **UI/UX designer** with a strong lean toward **Python** and backend architecture. He balances **BSc Computer Science** with industry work at **99x** and describes himself as a **happy spreader** — mentoring, collaborating, and sharing knowledge. [About](#about) · [Journey](#journey)",
        followUps: ["Work experience at 99x", "Education background", "Main technical skills"],
    },
    {
        id: "kb-work",
        phrases: ["work experience", "where does he work", "his job", "internship history"],
        terms: "work job experience internship company career employer 99x bellvantage fiverr trainee software graphic web designer copywriter",
        answerShort:
            "**Trainee Software Engineer at 99x** (from June 2025), including **99x AI Hub** exposure. Previously **Graphic & Web Designer** intern at **Bellvantage** (July 2024) and **freelance copywriter** on Fiverr (May 2023). [My Journey](#journey)",
        answerDetail:
            "• **Trainee Software Engineer at 99x** (from June 2025) — industry practice, senior collaboration, **AI initiatives** via 99x AI Hub.\n• **Graphic & Web Designer** intern at **Bellvantage Pvt Ltd** (July 2024).\n• **Freelance copywriter** on Fiverr (May 2023).\n\nTimeline: [My Journey](#journey)",
        followUps: ["99x experience", "Skills", "How can I contact him?"],
    },
    {
        id: "kb-education",
        phrases: ["education background", "where did he study", "degree", "university path"],
        terms: "education study studying degree university school iit westminster foundation vidura o-level bsc grade 11",
        answerShort:
            "**BSc (Hons) Computer Science** (University of Westminster via **IIT**, from 2022), **Foundation Certificate** (September 2023), and **Vidura College Colombo** through Grade 11 (**O-Levels**). [My Journey](#journey)",
        answerDetail:
            "• **BSc (Hons) Computer Science** — University of Westminster through **Informatics Institute of Technology (IIT)** (from 2022).\n• **Foundation Certificate in Higher Education** (September 2023).\n• **Vidura College Colombo** — primary through Grade 11, **O-Levels**.\n\n[My Journey](#journey)",
        followUps: ["Work experience at 99x", "Achievements", "Final year project"],
    },
    {
        id: "kb-hobbies",
        phrases: ["hobbies", "clubs", "free time", "interests outside work"],
        terms: "hobby hobbies interests free time fun chess drama speaking debate ieee toastmasters humorous speech",
        answerShort:
            "School: **Chess**, **Drama** and **Debate** clubs. Recent: **IEEE**, **Toastmasters** (including **Humorous Speech Contest** participation, 2026). [My Journey](#journey)",
        answerDetail:
            "At **Vidura College** he was active in **Chess**, **Drama** and **Debate** clubs. More recently: **IEEE** involvement, **Toastmasters**, and programmes like the **Humorous Speech Contest** (2026). [My Journey](#journey) · [Achievements](#achievements)",
        followUps: ["Education background", "Community involvement", "Achievements"],
    },
    {
        id: "kb-skills",
        phrases: ["technical skills", "tech stack", "what can he code"],
        terms: "skills languages frameworks tools database design frontend backend html css javascript nextjs react tailwind bootstrap python mysql nestjs express node mongodb vscode intellij github gitlab cursor figma postman",
        answerShort:
            "**Frontend:** HTML/CSS, JavaScript, Next.js, React, Tailwind, Bootstrap. **Backend:** Python, MySQL, NestJS, Express, Node.js, MongoDB. **Tools:** VS Code, IntelliJ, GitHub/GitLab, Cursor, Figma, Postman. [Skills](#skills)",
        answerDetail:
            "**Frontend:** HTML/CSS, JavaScript, Next.js, React, Tailwind, Bootstrap.\n**Backend:** Python, MySQL, NestJS, Express, Node.js, MongoDB.\n**Tools:** VS Code, IntelliJ, GitHub/GitLab, Cursor, Figma, Postman.\n\nProficiency bars on [Skills](#skills).",
        followUps: ["Projects using React", "99x experience", "Final year project"],
    },
    {
        id: "kb-projects",
        phrases: ["what projects", "what has he built", "list projects", "apps he made"],
        terms: "projects apps built portfolio games websites galaxy crypto weather currency todo nexus moodbeats emotion voice billing dictionary space invaders flyera figma three",
        answerShort:
            "**Web:** 3D Galaxy (Three.js), CryptoPulse, Weather, Currency Converter, To-Do, Nexus-X. **AI/data:** MOODBEATS, voice emotion detection. **Python:** Billing, Dictionary, Space Invaders. **Design:** Flyera (Figma) and Adobe graphic work. [Projects](#projects)",
        answerDetail:
            "• **Web:** 3D Galaxy (Three.js), CryptoPulse, Weather app, Currency Converter, To-Do, Nexus-X and more.\n• **AI & data:** MOODBEATS (mood-based music), voice **emotion detection** model.\n• **Python:** Billing Software, Dictionary, Space Invaders.\n• **Design:** Flyera (Figma), Adobe graphic designs.\n\nFull grid: [Projects](#projects)",
        followUps: ["MOODBEATS", "DebateTutor FYP", "GitHub profile"],
    },
    {
        id: "kb-research",
        phrases: ["final year project", "fyp", "research project", "debatetutor"],
        terms: "research thesis fyp agentic rag machine learning interest debatetutor debate augmented educational tutoring ai",
        answerShort:
            "**DebateTutor** (2026 FYP): *Debate-Augmented Agentic RAG for Adaptive Educational Tutoring* — agentic AI, RAG, debate-style reasoning for learning. Interests: **AI** and **machine learning**. [My Journey](#journey)",
        answerDetail:
            "His **2026 final-year project** is **DebateTutor**: **Debate-Augmented Agentic RAG for Adaptive Educational Tutoring** — combining agentic AI, retrieval-augmented generation, and multi-agent debate-style reasoning for education. Broader interests in **AI** and **ML**. [My Journey](#journey)",
        followUps: ["Tell me more about DebateTutor", "Machine learning projects", "99x AI Hub"],
    },
    {
        id: "kb-community",
        phrases: ["community", "leadership", "campus expert", "open source volunteer"],
        terms: "community volunteer leadership awards achievements competitions workshops github campus expert open source rootcode hult triathlon finalist",
        answerShort:
            "**GitHub Campus Expert** (from September 2023), **open-source** developer, **Rootcode Tech Triathlon 2026** grand finale finalist (**top 6 of 170**), **Hult Prize** on-campus qualifier (2025). [Achievements](#achievements)",
        answerDetail:
            "• **GitHub Campus Expert** (from September 2023) and **open-source** contributions.\n• **Rootcode Tech Triathlon 2026** — Grand Finale finalist (**top 6 of 170** teams).\n• **Hult Prize On-Campus Qualifier** participant (2025).\n• Workshops and development programmes listed under [Achievements](#achievements).",
        followUps: ["Rootcode competition", "Other achievements", "GitHub profile"],
    },
    {
        id: "kb-future",
        phrases: ["future goals", "career plans", "ambitions", "what next"],
        terms: "future goals plans ambitions dream next entrepreneurship research products engineering impactful",
        answerShort:
            "He is building toward a **software engineering** career, **entrepreneurship**, **research** and **impactful products** — see *The Next Chapter* on [My Journey](#journey).",
        answerDetail:
            "Goals include a strong **software engineering** path, **entrepreneurship**, **research and innovation**, and building **impactful products** with continuous learning. Reflected in the **Next Chapter** milestone on [My Journey](#journey).",
        followUps: ["Final year project", "Work experience at 99x", "Contact"],
    },
    {
        id: "kb-contact",
        phrases: ["how to contact", "reach him", "hire him", "get in touch"],
        terms: "contact reach hire linkedin github email form collaborate message",
        answerShort:
            "Use the **[contact form](#contact)**, [LinkedIn](https://www.linkedin.com/in/disandu-perera-8bb931264/) or [GitHub](https://github.com/BinaryVortex). For hiring or collabs, the form with a short brief works best.",
        answerDetail:
            "Best ways to reach Disandu: **[contact form](#contact)** (preferred for hiring/collaborations), [LinkedIn](https://www.linkedin.com/in/disandu-perera-8bb931264/), [GitHub](https://github.com/BinaryVortex), plus links on [Get in Touch](#contact).",
        followUps: ["Download CV", "What does Disandu do?", "List projects"],
    },
];