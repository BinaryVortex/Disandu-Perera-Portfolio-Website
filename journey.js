const JOURNEY_CATEGORY_META = {
    education: { label: "Education", icon: "fa-graduation-cap" },
    professional: { label: "Professional Experience", icon: "fa-briefcase" },
    community: { label: "Community", icon: "fa-users" },
    research: { label: "Research", icon: "fa-flask" },
    project: { label: "Project", icon: "fa-diagram-project" },
    leadership: { label: "Leadership", icon: "fa-award" },
    future: { label: "The Next Chapter", icon: "fa-rocket" },
};

const JOURNEY_MILESTONES = [
    {
        id: "vidura-college",
        date: "Primary – Grade 11",
        title: "Vidura College Colombo",
        category: "education",
        summary: "From primary school through Grade 11 at Vidura College Colombo, completing my O-Levels.",
        details: [
            "Student at Vidura College Colombo from primary school through Grade 11.",
            "Completed O-Levels in Grade 11.",
            "Chess Club.",
            "Drama Club.",
            "Cambridge programme involvement.",
            "Debate Club.",
        ],
        achievements: [],
        links: [],
    },
    {
        id: "iit-foundation",
        date: "Foundation Programme",
        title: "Informatics Institute of Technology (IIT)",
        category: "education",
        summary: "Started the foundation programme at IIT, preparing for undergraduate study in computing.",
        details: [
            "Informatics Institute of Technology (IIT).",
            "Foundation programme in preparation for university-level computer science.",
            "Bridge from school education into degree pathways.",
        ],
        achievements: [],
        links: [{ label: "IIT", href: "https://www.iit.ac.lk/", external: true }],
    },
    {
        id: "westminster-iit-2022",
        date: "2022",
        title: "University of Westminster",
        category: "education",
        summary: "BSc (Hons) Computer Science through IIT — my undergraduate degree journey.",
        details: [
            "Informatics Institute of Technology (IIT).",
            "BSc (Hons) Computer Science (University of Westminster).",
            "Undergraduate academic journey in computer science.",
        ],
        achievements: [],
        links: [{ label: "IIT", href: "https://www.iit.ac.lk/", external: true }],
    },
    {
        id: "freelance-copywriter-2023",
        date: "May 2023",
        title: "Freelance Copywriter",
        category: "professional",
        summary: "Freelance writing on Fiverr — sharpening communication before deeper technical work.",
        details: [
            "Fiverr.",
            "Website copywriting.",
            "Product descriptions.",
            "Advertising and sales copy.",
        ],
        achievements: [],
        links: [],
    },
    {
        id: "github-campus-expert-2023",
        date: "September 2023",
        title: "GitHub Campus Expert",
        category: "community",
        summary: "Developer community leadership, technical communication, and campus engagement.",
        details: [
            "Developer community involvement.",
            "Technical communication and community engagement.",
        ],
        achievements: [],
        links: [
            { label: "GitHub", href: "https://github.com/BinaryVortex", external: true },
            { label: "Campus Experts", href: "https://githubcampus.expert/", external: true },
        ],
    },
    {
        id: "bellvantage-2024",
        date: "July 2024",
        title: "First Internship: Bellvantage Pvt Ltd",
        category: "professional",
        summary: "Graphic & Web Designer — my first hands-on industry internship.",
        details: [
            "Graphic & Web Designer.",
            "Graphic design and social media content.",
            "WordPress development and website management.",
            "Website optimization.",
            "Content strategy and brand promotion.",
            "Technical support and maintenance.",
        ],
        achievements: [],
        links: [],
    },
    {
        id: "github-oss-2025",
        date: "June 2025",
        title: "GitHub Open Source Developer",
        category: "community",
        summary: "Contributing to open source and growing as a software engineer in public.",
        details: ["Open-source development.", "Software engineering and technical contributions."],
        achievements: [],
        links: [{ label: "GitHub", href: "https://github.com/BinaryVortex", external: true }],
    },
    {
        id: "99x-trainee-2025",
        date: "June 2025",
        title: "Trainee Software Engineer at 99x",
        category: "professional",
        summary: "Professional software engineering with exposure to AI initiatives and industry practice.",
        details: [
            "Professional software engineering experience.",
            "Exposure to AI initiatives through 99x AI Hub.",
            "Internal knowledge-sharing initiatives.",
            "Collaboration with experienced engineers.",
            "Real-world software engineering practices.",
        ],
        achievements: [],
        links: [{ label: "99x", href: "https://99x.io/", external: true }],
    },
    {
        id: "research-2025-2026",
        date: "2025–2026",
        title: "Research & Technical Development",
        category: "research",
        summary: "Deepening expertise in AI, machine learning, and academic research.",
        details: [
            "Artificial intelligence.",
            "Machine learning.",
            "Academic research.",
            "Technical projects and publications.",
        ],
        achievements: [],
        links: [{ label: "ML Notes (GitHub)", href: "https://github.com/BinaryVortex/Machine-Learning-Notes", external: true }],
    },
    {
        id: "debatetutor-2026",
        date: "2026",
        title: "DebateTutor: Final Year Research Project",
        category: "project",
        summary: "Debate-Augmented Agentic RAG for Adaptive Educational Tutoring.",
        details: [
            "Research title: Debate-Augmented Agentic RAG for Adaptive Educational Tutoring.",
            "Agentic AI architecture.",
            "Retrieval-Augmented Generation.",
            "Multi-agent reasoning.",
            "Debate-based learning.",
            "Adaptive educational tutoring.",
        ],
        achievements: [],
        links: [],
    },
    {
        id: "leadership-2026",
        date: "2026",
        title: "Leadership, Recognition & Community",
        category: "leadership",
        summary: "Growing as a leader, speaker, and representative in technical communities.",
        details: [
            "IEEE involvement.",
            "Toastmasters.",
            "Student representation.",
            "Public speaking through verified programmes and contests.",
            "Awards and recognition (see Achievements section below).",
        ],
        achievements: [],
        links: [],
    },
    {
        id: "future-2027",
        date: "2027 and Beyond",
        title: "The Next Chapter",
        category: "future",
        summary: "Building toward software engineering, entrepreneurship, research, and global impact.",
        details: [
            "Software engineering career.",
            "Entrepreneurship.",
            "Research and innovation.",
            "Building impactful products.",
            "Continuous learning and global ambitions.",
        ],
        achievements: [],
        links: [{ label: "Let's Connect", href: "#contact", external: false }],
    },
];

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderJourneyLinks(links) {
    if (!links.length) return "";
    const items = links
        .map((link) => {
            const rel = link.external ? ' rel="noopener noreferrer"' : "";
            const target = link.external ? ' target="_blank"' : "";
            return `<a href="${escapeHtml(link.href)}" class="journey-link"${target}${rel}>${escapeHtml(link.label)}<i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`;
        })
        .join("");
    return `<div class="journey-links">${items}</div>`;
}

function renderJourneyMilestone(milestone, index) {
    const meta = JOURNEY_CATEGORY_META[milestone.category] || JOURNEY_CATEGORY_META.professional;
    const panelId = `journey-panel-${milestone.id}`;
    const side = index % 2 === 0 ? "left" : "right";
    const detailsList = milestone.details.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const achievementsBlock =
        milestone.achievements && milestone.achievements.length
            ? `<h4 class="journey-panel-heading">Highlights</h4><ul class="journey-panel-list">${milestone.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>`
            : "";

    return `
        <article class="journey-milestone journey-milestone--${side}" data-category="${escapeHtml(milestone.category)}" role="listitem">
            <div class="journey-node" aria-hidden="true">
                <span class="journey-pin journey-pin--${escapeHtml(milestone.category)}">
                    <i class="fas ${meta.icon}" aria-hidden="true"></i>
                </span>
            </div>
            <div class="journey-card">
                <header class="journey-card-header">
                    <span class="journey-date">${escapeHtml(milestone.date)}</span>
                    <span class="journey-category-badge journey-category-badge--${escapeHtml(milestone.category)}">${escapeHtml(meta.label)}</span>
                </header>
                <h3 class="journey-card-title">${escapeHtml(milestone.title)}</h3>
                <p class="journey-card-summary">${escapeHtml(milestone.summary)}</p>
                <button type="button" class="journey-toggle" aria-expanded="false" aria-controls="${panelId}">
                    <span class="journey-toggle-label">Explore milestone</span>
                    <i class="fas fa-chevron-down journey-toggle-icon" aria-hidden="true"></i>
                </button>
                <div id="${panelId}" class="journey-panel" hidden>
                    <h4 class="journey-panel-heading">Story</h4>
                    <ul class="journey-panel-list">${detailsList}</ul>
                    ${achievementsBlock}
                    ${renderJourneyLinks(milestone.links)}
                </div>
            </div>
        </article>
    `;
}

function updateJourneyRailFill() {
    const railFill = document.getElementById("journey-rail-fill");
    const milestones = document.querySelectorAll(".journey-milestone");
    if (!railFill || !milestones.length) return;

    const wrap = document.querySelector(".journey-timeline-wrap");
    if (!wrap) return;

    const wrapRect = wrap.getBoundingClientRect();
    const viewportMid = window.innerHeight * 0.55;
    let progress = 0;

    milestones.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < viewportMid) {
            progress = index + 1;
        }
    });

    const ratio = Math.min(1, progress / milestones.length);
    railFill.style.height = `${ratio * 100}%`;
}

function initJourneyTimeline() {
    const container = document.getElementById("journey-milestones");
    if (!container) return;

    container.innerHTML = JOURNEY_MILESTONES.map(renderJourneyMilestone).join("");
    container.setAttribute("aria-label", "Chronological journey milestones");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const milestoneObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("journey-milestone--visible");
                if (prefersReducedMotion) entry.target.classList.add("journey-milestone--no-motion");
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );

    document.querySelectorAll(".journey-milestone").forEach((node) => milestoneObserver.observe(node));

    container.addEventListener("click", (event) => {
        const toggle = event.target.closest(".journey-toggle");
        if (!toggle) return;

        const panel = document.getElementById(toggle.getAttribute("aria-controls"));
        if (!panel) return;

        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
        panel.hidden = isOpen;
        toggle.closest(".journey-card")?.classList.toggle("journey-card--open", !isOpen);

        const label = toggle.querySelector(".journey-toggle-label");
        if (label) label.textContent = isOpen ? "Explore milestone" : "Show less";
    });

    let railPending = false;
    const onScrollOrResize = () => {
        if (railPending) return;
        railPending = true;
        requestAnimationFrame(() => {
            updateJourneyRailFill();
            railPending = false;
        });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    updateJourneyRailFill();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initJourneyTimeline);
} else {
    initJourneyTimeline();
}