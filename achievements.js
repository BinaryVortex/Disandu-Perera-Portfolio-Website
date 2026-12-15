/**
 * Verified achievements and honors — titles preserved as provided.
 * Optional: certificateImage (path), verifyLink (URL).
 */
const ACHIEVEMENT_GROUPS = [
    {
        id: "awards",
        title: "Awards & Competition Results",
        description: "Competition results and standout honors.",
        featured: true,
        items: [
            {
                id: "rootcode-2026",
                kind: "competition",
                date: "2026",
                title: "Rootcode Tech Triathlon 2026",
                competition: "Rootcode Tech Triathlon 2026",
                teamName: "",
                project: "",
                stages: [
                    {
                        label: "Semi-finalist",
                        detail: "Top 12 teams out of 170 participating teams.",
                    },
                    {
                        label: "Grand Finale Finalist",
                        detail: "Top 6 teams out of 170 participating teams.",
                        highlight: true,
                    },
                ],
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "quest-infinitus-2024",
                kind: "award",
                date: "October 2024",
                title: "Quest Infinitus: Hologram Flare Edition #3010 — Creds",
                description: "Quest Infinitus: Hologram Flare Edition #3010 — Creds, October 2024.",
                certificateImage: "",
                verifyLink: "",
            },
        ],
    },
    {
        id: "recognition",
        title: "Academic & Professional Recognition",
        description: "Degrees, certificates, and formal program recognition.",
        featured: false,
        items: [
            {
                id: "foundation-cert-2023",
                kind: "certificate",
                date: "September 2023",
                title: "Foundation Certificate in Higher Education — University of Westminster",
                description: "Foundation Certificate in Higher Education — University of Westminster, September 2023.",
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "pm-certificates-2023",
                kind: "certificate",
                date: "November 2023",
                title: "Project Management",
                lines: ["International Projects", "Lessons Learned"],
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "hult-prize-2025",
                kind: "participation",
                date: "2025",
                title: "Hult Prize On-Campus Qualifier participation",
                description: "Hult Prize On-Campus Qualifier participation — 2025.",
                certificateImage: "",
                verifyLink: "",
            },
        ],
    },
    {
        id: "development",
        title: "Workshops & Professional Development",
        description: "Participation certificates and professional growth programmes.",
        featured: false,
        items: [
            {
                id: "quality-week-99x-2026",
                kind: "workshop",
                date: "April 2026",
                title: "Quality Week 2026 — 99x",
                description: "Quality Week 2026 — 99x, April 2026.",
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "insightx-2026",
                kind: "workshop",
                date: "September 2026",
                title: "InsightX — Beyond the Model, Data Science & Machine Learning",
                description: "InsightX — Beyond the Model, Data Science & Machine Learning, September 2026.",
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "toastmasters-humorous-2026",
                kind: "workshop",
                date: "September 2026",
                title: "Toastmasters Humorous Speech Contest participation",
                description: "Toastmasters Humorous Speech Contest participation, September 2026.",
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "ted-ed-2026",
                kind: "workshop",
                date: "December 2026",
                title: "TED-Ed Idea Workshop",
                description: "TED-Ed Idea Workshop, December 2026.",
                certificateImage: "",
                verifyLink: "",
            },
            {
                id: "analytiq-2026",
                kind: "workshop",
                date: "December 2026",
                title: "AnalytIQ — Business Analysis & Business Intelligence Workshop",
                description: "AnalytIQ — Business Analysis & Business Intelligence Workshop, December 2026.",
                certificateImage: "",
                verifyLink: "",
            },
        ],
    },
];

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderCertificateMedia(item) {
    if (item.certificateImage) {
        return `<figure class="achievement-cert"><img src="${escapeHtml(item.certificateImage)}" alt="Certificate for ${escapeHtml(item.title)}" loading="lazy" class="achievement-cert-img"></figure>`;
    }
    return "";
}

function renderVerifyLink(item) {
    if (!item.verifyLink) return "";
    return `<a href="${escapeHtml(item.verifyLink)}" class="achievement-verify" target="_blank" rel="noopener noreferrer">Verify credential<i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`;
}

function renderCompetitionCard(item, featured) {
    const teamLine = item.teamName
        ? `<p class="achievement-meta"><strong>Team:</strong> ${escapeHtml(item.teamName)}</p>`
        : "";
    const projectLine = item.project
        ? `<p class="achievement-meta"><strong>Project:</strong> ${escapeHtml(item.project)}</p>`
        : "";

    const stages = (item.stages || [])
        .map(
            (stage) => `
            <li class="achievement-stage${stage.highlight ? " achievement-stage--highlight" : ""}">
                <span class="achievement-stage-label">${escapeHtml(stage.label)}</span>
                <span class="achievement-stage-detail">${escapeHtml(stage.detail)}</span>
            </li>`
        )
        .join("");

    return `
        <article id="achievements-${escapeHtml(item.id)}" class="achievement-card achievement-card--competition${featured ? " achievement-card--featured" : ""}" data-achievement-id="${escapeHtml(item.id)}">
            <header class="achievement-card-header">
                <span class="achievement-date">${escapeHtml(item.date)}</span>
                <span class="achievement-badge"><i class="fas fa-trophy" aria-hidden="true"></i> Competition</span>
            </header>
            <h3 class="achievement-title">${escapeHtml(item.title)}</h3>
            ${teamLine}
            ${projectLine}
            <p class="achievement-progress-label">Competition progression</p>
            <ol class="achievement-stages">${stages}</ol>
            ${renderCertificateMedia(item)}
            ${renderVerifyLink(item)}
        </article>
    `;
}

function renderDetailLines(item) {
    if (item.lines && item.lines.length) {
        return item.lines
            .map((line) => `<p class="achievement-description">${escapeHtml(line)}</p>`)
            .join("");
    }
    const showDescription =
        item.description && item.description.trim() !== item.title.trim();
    if (!showDescription) return "";
    return `<p class="achievement-description">${escapeHtml(item.description)}</p>`;
}

function renderStandardCard(item, featured, kindLabel) {
    const descriptionBlock = renderDetailLines(item);

    return `
        <article id="achievements-${escapeHtml(item.id)}" class="achievement-card${featured ? " achievement-card--featured" : ""}" data-achievement-id="${escapeHtml(item.id)}">
            <header class="achievement-card-header">
                <span class="achievement-date">${escapeHtml(item.date)}</span>
                <span class="achievement-badge">${escapeHtml(kindLabel)}</span>
            </header>
            <h3 class="achievement-title">${escapeHtml(item.title)}</h3>
            ${descriptionBlock}
            ${renderCertificateMedia(item)}
            ${renderVerifyLink(item)}
        </article>
    `;
}

function renderAchievementItem(item, featured) {
    if (item.kind === "competition") return renderCompetitionCard(item, featured);

    const kindLabels = {
        award: "Award",
        certificate: "Certificate",
        participation: "Participation",
        workshop: "Workshop",
    };
    return renderStandardCard(item, featured, kindLabels[item.kind] || "Recognition");
}

function renderAchievementGroup(group) {
    const cards = group.items
        .map((item) =>
            renderAchievementItem(
                item,
                group.featured && (item.kind === "competition" || item.kind === "award")
            )
        )
        .join("");
    return `
        <section class="achievement-group${group.featured ? " achievement-group--featured" : ""}" aria-labelledby="achievement-group-${escapeHtml(group.id)}">
            <header class="achievement-group-header">
                <h3 id="achievement-group-${escapeHtml(group.id)}">${escapeHtml(group.title)}</h3>
                <p>${escapeHtml(group.description)}</p>
            </header>
            <div class="achievement-grid">${cards}</div>
        </section>
    `;
}

function initAchievements() {
    const container = document.getElementById("achievements-content");
    if (!container) return;

    container.innerHTML = ACHIEVEMENT_GROUPS.map(renderAchievementGroup).join("");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("achievement-card--visible");
                if (prefersReducedMotion) entry.target.classList.add("achievement-card--no-motion");
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );

    container.querySelectorAll(".achievement-card").forEach((card) => observer.observe(card));
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAchievements);
} else {
    initAchievements();
}