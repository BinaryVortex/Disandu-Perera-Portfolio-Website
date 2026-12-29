/**
 * Portfolio assistant — answers from site content (journey, achievements, projects).
 * Secondary tier: chatbot-knowledge.js when primary match confidence is low.
 * No external API keys; updates when you edit journey.js / achievements.js.
 */
(function initPortfolioChatbot() {
    const AVATAR_SRC = "images/profile-avatar.png";

    const SUGGESTED_PROMPTS = [
        { text: "What does Disandu do?", icon: "fa-user" },
        { text: "Education background", icon: "fa-graduation-cap" },
        { text: "Rootcode competition", icon: "fa-trophy" },
        { text: "How can I contact him?", icon: "fa-paper-plane" },
    ];

    const STOP_WORDS = new Set([
        "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
        "have", "has", "had", "do", "does", "did", "will", "would", "could",
        "should", "may", "might", "must", "shall", "can", "need", "dare",
        "ought", "used", "to", "of", "in", "for", "on", "with", "at", "by",
        "from", "up", "about", "into", "through", "during", "before", "after",
        "above", "below", "between", "out", "off", "over", "under", "again",
        "further", "then", "once", "here", "there", "when", "where", "why",
        "how", "all", "each", "few", "more", "most", "other", "some", "such",
        "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very",
        "just", "and", "but", "if", "or", "because", "as", "until", "while",
        "what", "which", "who", "whom", "this", "that", "these", "those", "am",
        "i", "me", "my", "you", "your", "he", "him", "his", "she", "her", "they",
        "them", "their", "we", "our", "it", "its", "disandu", "perera", "tell",
        "know", "please", "thanks", "thank", "hi", "hello", "hey",
    ]);

    const INTENT_SYNONYMS = {
        education: ["education", "school", "university", "degree", "study", "college", "iit", "westminster", "vidura", "o-level", "bsc"],
        skills: ["skill", "skills", "stack", "tech", "technology", "python", "react", "javascript", "backend", "frontend", "tools"],
        experience: ["work", "job", "internship", "intern", "experience", "career", "99x", "bellvantage", "freelance"],
        projects: ["project", "projects", "portfolio", "built", "app", "github"],
        achievements: [
            "award",
            "awards",
            "achievement",
            "achievements",
            "acheievement",
            "acheivements",
            "certificate",
            "rootcode",
            "competition",
            "hult",
            "toastmasters",
            "honors",
            "honours",
        ],
        journey: ["journey", "timeline", "story", "background", "path"],
        fyp: ["fyp", "final", "year", "debatetutor", "research", "rag", "thesis"],
        contact: ["contact", "email", "reach", "hire", "linkedin", "connect", "message"],
        about: ["who", "about", "introduce", "introduction", "developer", "designer"],
    };

    const CONFIDENCE_MIN = 3;
    const SECONDARY_CONFIDENCE_MIN = 2;
    const MORE_QUERY_RE = /^(tell me more|more details?|more info|elaborate|expand|go on|continue|yes,? please)\b/i;

    let knowledgeEntries = [];
    let knowledgeById = new Map();
    let secondaryKnowledgeEntries = [];
    let isOpen = false;
    let isTyping = false;
    const conversation = { lastEntryId: null };

    function tokenize(text) {
        return String(text)
            .toLowerCase()
            .replace(/[^\w\s+#.-]/g, " ")
            .split(/\s+/)
            .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
    }

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function linkifyAnswer(html) {
        return html
            .replace(
                /\[([^\]]+)\]\((#[\w-]+)\)/g,
                '<a href="$2" class="chatbot-link">$1</a>'
            )
            .replace(
                /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
                '<a href="$2" class="chatbot-link" target="_blank" rel="noopener noreferrer">$1</a>'
            );
    }

    function pushEntry(entries, entry) {
        const normalized = {
            followUps: [],
            phrases: [],
            weight: 1,
            ...entry,
            terms: entry.terms instanceof Set ? entry.terms : new Set(entry.terms),
        };
        if (!normalized.answerDetail) normalized.answerDetail = normalized.answerShort;
        entries.push(normalized);
    }

    function buildKnowledgeBase() {
        const entries = [];

        const aboutEl = document.querySelector("#about .about-content p");
        if (aboutEl) {
            const aboutText = aboutEl.textContent.trim();
            pushEntry(entries, {
                id: "about-page",
                weight: 1.25,
                terms: tokenize(aboutText),
                phrases: ["about disandu", "about me", "personality", "passionate python"],
                answerShort:
                    "Disandu is a **Python enthusiast**, **full-stack developer**, and **UI/UX designer** focused on scalable, user-centric apps—especially **backend architecture** and complex problem-solving. He balances study with industry work and enjoys mentoring and collaboration. [Full About](#about)",
                answerDetail: `${aboutText}\n\n[About section](#about)`,
                followUps: ["Tell me more", "Work experience at 99x", "Main technical skills"],
            });
        }

        pushEntry(entries, {
            id: "profile",
            weight: 1.2,
            terms: tokenize(
                "full stack developer ui ux designer python backend scalable user-centric BinaryVortex happy spreader mentor"
            ),
            phrases: ["who is disandu", "full stack", "developer designer"],
            answerShort:
                "Disandu Perera — **Full Stack Developer & UI/UX Designer**, focused on **backend/Python** and scalable products. Degree + **99x** industry work. [About](#about) · [Journey](#journey)",
            answerDetail:
                "Disandu Perera is a **Full Stack Developer & UI/UX Designer** who builds scalable, user-centric applications with a strong **backend** focus. He balances **BSc Computer Science** with **Trainee Software Engineer** work at **99x**, community leadership (e.g. GitHub Campus Expert), and research/FYP work. [GitHub](https://github.com/BinaryVortex) · [My Journey](#journey)",
            followUps: ["Education background", "99x experience", "Download CV"],
        });

        pushEntry(entries, {
            id: "skills-summary",
            weight: 1.1,
            terms: tokenize(
                "frontend backend html css javascript react nextjs tailwind bootstrap python mysql nestjs node express mongodb vscode cursor figma postman"
            ),
            phrases: ["tech stack", "skills", "technologies", "proficiency"],
            answerShort:
                "**Frontend:** HTML/CSS, JS, React, Next.js, Tailwind. **Backend:** Python, Node/Nest/Express, MySQL, MongoDB. **Tools:** VS Code, Cursor, Figma, Postman. Bars on [Skills](#skills).",
            answerDetail:
                "**Skills (high level):** Frontend — HTML/CSS, JavaScript, React, Next.js, Tailwind, Bootstrap. Backend — Python, Node, NestJS, Express, MySQL, MongoDB. Tools — VS Code, Cursor, IntelliJ, GitHub/GitLab, Figma, Postman. See [Skills](#skills) for proficiency bars.",
            followUps: ["Projects using React", "Final year project", "Strongest skills"],
        });

        pushEntry(entries, {
            id: "contact",
            weight: 1.4,
            terms: tokenize("contact linkedin github facebook behance email form hire collaborate message"),
            phrases: ["get in touch", "reach out", "email him", "social media"],
            answerShort:
                "Use the [contact form](#contact), [LinkedIn](https://www.linkedin.com/in/disandu-perera-8bb931264/), or [GitHub](https://github.com/BinaryVortex). Best for hiring/collabs: **contact form** with a short brief.",
            answerDetail:
                "You can reach Disandu via the [contact form](#contact), [LinkedIn](https://www.linkedin.com/in/disandu-perera-8bb931264/), [GitHub](https://github.com/BinaryVortex), [Behance](https://www.behance.net/disanduperera), or Facebook ([Get in Touch](#contact)). For hiring or collaborations, the contact form works best.",
            followUps: ["Download CV", "What does Disandu do?", "List some projects"],
        });

        if (typeof CHATBOT_FAQ !== "undefined") {
            CHATBOT_FAQ.forEach((faq) => {
                pushEntry(entries, {
                    id: faq.id,
                    weight: faq.weight || 2,
                    terms: tokenize(`${faq.phrases.join(" ")} ${faq.answer}`),
                    phrases: faq.phrases,
                    answerShort: faq.answer,
                    answerDetail: faq.answer,
                    followUps: faq.followUps || [],
                });
            });
        }

        if (typeof JOURNEY_MILESTONES !== "undefined") {
            JOURNEY_MILESTONES.forEach((m) => {
                const detailText = (m.details || []).join(" ");
                const terms = new Set([
                    ...tokenize(`${m.title} ${m.summary} ${m.category} ${m.date} ${detailText}`),
                ]);
                if (m.category === "education") INTENT_SYNONYMS.education.forEach((k) => terms.add(k.replace(/-/g, "")));
                if (m.category === "professional") INTENT_SYNONYMS.experience.forEach((k) => terms.add(k));
                if (m.id.includes("debatetutor")) INTENT_SYNONYMS.fyp.forEach((k) => terms.add(k));

                let answerDetail = `**${m.title}** (${m.date}) — ${m.summary}`;
                if (m.details && m.details.length) {
                    answerDetail += "\n\n" + m.details.map((d) => `• ${d}`).join("\n");
                }
                answerDetail += "\n\nMore in [My Journey](#journey).";

                pushEntry(entries, {
                    id: `journey-${m.id}`,
                    weight: m.category === "project" ? 1.3 : 1,
                    terms,
                    phrases: [m.title.toLowerCase(), m.id.replace(/-/g, " ")],
                    answerShort: `**${m.title}** (${m.date}) — ${m.summary} [My Journey](#journey)`,
                    answerDetail,
                    followUps: ["Tell me more", "Rootcode competition", "How can I contact him?"],
                });
            });
        }

        pushEntry(entries, {
            id: "achievements-summary",
            weight: 1.55,
            terms: tokenize(
                "achievements awards competition certificates recognition workshops rootcode hult prize toastmasters quality week quest infinitus foundation westminster"
            ),
            phrases: [
                "what are his achievements",
                "his achievements",
                "list achievements",
                "awards and achievements",
                "achievements",
                "any awards",
            ],
            answerShort:
                "Highlights: **Rootcode Tech Triathlon 2026** (semi-finalist **Top 12**, finale **Top 6** of 170 teams), academic/pro certificates (Westminster foundation, PM, Hult Prize qualifier), and workshops (Quality Week **99x**, InsightX ML, Toastmasters, TED-Ed, AnalytIQ). See [Achievements](#achievements).",
            answerDetail:
                "Verified items on this site include **competition** (Rootcode Tech Triathlon 2026 — Top 12 semi-finalist, Top 6 grand finale of 170 teams), **Quest Infinitus** creds, **Foundation Certificate** (Westminster), **Project Management** certificates, **Hult Prize** on-campus qualifier, and **professional development** (Quality Week 99x, InsightX, Toastmasters, TED-Ed, AnalytIQ). Full list: [Achievements](#achievements).",
            followUps: ["Rootcode competition", "Education background", "Other achievements"],
        });

        if (typeof ACHIEVEMENT_GROUPS !== "undefined") {
            ACHIEVEMENT_GROUPS.forEach((group) => {
                (group.items || []).forEach((item) => {
                    const terms = new Set(tokenize(`${item.title} ${item.date} ${item.description || ""} ${group.title}`));
                    if (item.kind === "competition") {
                        ["rootcode", "triathlon", "competition", "semi", "finalist"].forEach((t) => terms.add(t));
                    }
                    let answerDetail = `**${item.title}** (${item.date})`;
                    if (item.stages && item.stages.length) {
                        answerDetail += "\n\n" + item.stages.map((s) => `• **${s.label}** — ${s.detail}`).join("\n");
                    } else if (item.lines && item.lines.length) {
                        answerDetail += "\n\n" + item.lines.map((l) => `• ${l}`).join("\n");
                    } else if (item.description) {
                        answerDetail += `\n\n${item.description}`;
                    }
                    answerDetail += "\n\n[Achievements](#achievements)";

                    const answerShort =
                        item.stages && item.stages.length
                            ? `**${item.title}** (${item.date}) — ${item.stages.map((s) => s.label).join(", ")}. [Achievements](#achievements)`
                            : `**${item.title}** (${item.date}). [Achievements](#achievements)`;

                    pushEntry(entries, {
                        id: `ach-${item.id}`,
                        weight: item.kind === "competition" ? 1.35 : 1,
                        terms,
                        phrases: [item.title.toLowerCase()],
                        answerShort,
                        answerDetail,
                        followUps: ["Other achievements", "Education", "Contact"],
                    });
                });
            });
        }

        document.querySelectorAll("#projects .project-card").forEach((card, index) => {
            const title = card.querySelector("h3")?.textContent?.trim() || `Project ${index + 1}`;
            const paras = [...card.querySelectorAll("p")].map((p) => p.textContent.trim());
            const desc = paras[0] || "";
            const stack = paras[1] || "";
            const href = card.querySelector("a[href]")?.getAttribute("href") || "";
            const terms = new Set(tokenize(`${title} ${desc} ${stack} project`));

            let answerShort = `**${title}** — ${desc}`;
            if (stack) answerShort += ` _(${stack})_`;
            let answerDetail = answerShort;
            if (href) {
                answerDetail += `\n\n[View project](${href})`;
                answerShort += href ? `\n\n[View project](${href})` : "";
            } else {
                answerDetail += "\n\nSee [Projects](#projects).";
                answerShort += "\n\n[Projects](#projects)";
            }

            pushEntry(entries, {
                id: `proj-${index}`,
                weight: 0.9,
                terms,
                phrases: [title.toLowerCase()],
                answerShort,
                answerDetail,
                followUps: ["List some projects", "Skills", "Contact"],
            });
        });

        knowledgeEntries = entries;
        knowledgeById = new Map(entries.map((e) => [e.id, e]));
    }

    function buildSecondaryKnowledge() {
        secondaryKnowledgeEntries = [];
        if (typeof CHATBOT_SECONDARY_KB === "undefined") return;

        CHATBOT_SECONDARY_KB.forEach((section) => {
            pushEntry(secondaryKnowledgeEntries, {
                id: section.id,
                weight: 1.1,
                terms: tokenize(section.terms),
                phrases: section.phrases || [],
                answerShort: section.answerShort,
                answerDetail: section.answerDetail,
                followUps: section.followUps || [],
            });
        });

        secondaryKnowledgeEntries.forEach((entry) => knowledgeById.set(entry.id, entry));
    }

    function getSecondaryReply(queryTokens, normalized, intents) {
        if (!secondaryKnowledgeEntries.length) return null;

        const secondaryIntentBoost = {
            about: ["kb-who"],
            education: ["kb-education"],
            skills: ["kb-skills"],
            experience: ["kb-work"],
            projects: ["kb-projects"],
            achievements: ["kb-community"],
            fyp: ["kb-research"],
            contact: ["kb-contact"],
            journey: ["kb-work", "kb-education", "kb-future"],
        };

        let ranked = secondaryKnowledgeEntries
            .map((entry) => ({
                entry,
                score: scoreQueryAgainstEntry(queryTokens, normalized, entry),
            }))
            .filter((r) => r.score > 0)
            .sort((a, b) => b.score - a.score);

        for (const intent of intents) {
            const boost = secondaryIntentBoost[intent];
            if (!boost) continue;
            ranked = ranked.map((r) => (boost.includes(r.entry.id) ? { ...r, score: r.score + 4 } : r));
            ranked.sort((a, b) => b.score - a.score);
        }

        if (ranked.length === 0 || ranked[0].score < SECONDARY_CONFIDENCE_MIN) return null;

        const packed = packageReply(ranked[0].entry, false);
        return { ...packed, confidence: ranked[0].score };
    }

    function enrichQueryTokens(raw) {
        const lower = fixQueryTypos(raw.toLowerCase());
        const set = new Set(tokenize(lower));
        if (typeof CHATBOT_PHRASE_ALIASES !== "undefined") {
            CHATBOT_PHRASE_ALIASES.forEach(({ match, terms }) => {
                if (lower.includes(match)) terms.forEach((t) => set.add(t.replace(/-/g, "")));
            });
        }
        return [...set];
    }

    function scorePhraseMatch(lowerQuery, entry) {
        let score = 0;
        (entry.phrases || []).forEach((phrase) => {
            const p = phrase.toLowerCase().trim();
            if (p && lowerQuery.includes(p)) score += 10;
        });
        return score;
    }

    function fixQueryTypos(text) {
        return String(text)
            .replace(/\bacheivements\b/gi, "achievements")
            .replace(/\bacheievement\b/gi, "achievement")
            .replace(/\bacheivments\b/gi, "achievements")
            .replace(/\bacheivment\b/gi, "achievement");
    }

    function normalizeUserQuery(lowerQuery) {
        return fixQueryTypos(lowerQuery)
            .replace(/[?!.,;:]+$/g, "")
            .replace(/\s+/g, " ")
            .trim();
    }

    function findExactPhraseEntry(normalizedQuery) {
        for (const entry of knowledgeEntries) {
            for (const phrase of entry.phrases || []) {
                const p = phrase.toLowerCase().trim();
                if (p && p === normalizedQuery) return entry;
            }
        }
        return null;
    }

    /** Longest matching curated phrase (works when stop words leave no query tokens). */
    function findEntryByPhrase(lowerQuery) {
        let bestEntry = null;
        let bestLen = 0;
        for (const entry of knowledgeEntries) {
            for (const phrase of entry.phrases || []) {
                const p = phrase.toLowerCase().trim();
                if (p && lowerQuery.includes(p) && p.length > bestLen) {
                    bestEntry = entry;
                    bestLen = p.length;
                }
            }
        }
        return bestEntry;
    }

    function scoreQueryAgainstEntry(queryTokens, lowerQuery, entry) {
        let score = scorePhraseMatch(lowerQuery, entry);
        const termList = entry.terms instanceof Set ? entry.terms : new Set(entry.terms);
        for (const t of queryTokens) {
            if (termList.has(t)) score += 2;
            for (const term of termList) {
                if (term.length > 3 && (term.includes(t) || t.includes(term))) score += 0.5;
            }
        }
        return score * (entry.weight || 1);
    }

    function defaultFollowUps(entry) {
        if (entry.id.startsWith("proj-")) return ["List some projects", "Skills", "Contact"];
        if (entry.id.startsWith("ach-")) return ["Rootcode competition", "Education", "Contact"];
        if (entry.id.startsWith("journey-")) return ["Tell me more", "Achievements", "Contact"];
        return ["What does Disandu do?", "Skills", "Contact"];
    }

    function packageReply(entry, useDetail) {
        const text = useDetail ? entry.answerDetail : entry.answerShort;
        const followUps = (entry.followUps && entry.followUps.length ? entry.followUps : defaultFollowUps(entry)).slice(0, 3);
        return { text, followUps, entryId: entry.id };
    }

    function detectIntents(queryTokens) {
        const intents = [];
        for (const [intent, words] of Object.entries(INTENT_SYNONYMS)) {
            if (words.some((w) => queryTokens.includes(w) || queryTokens.some((qt) => qt.includes(w) || w.includes(qt)))) {
                intents.push(intent);
            }
        }
        return intents;
    }

    function formatMarkdownLite(text) {
        const escaped = escapeHtml(text);
        const withBold = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        const withItalic = withBold.replace(/_([^_]+)_/g, "<em>$1</em>");
        const withBreaks = withItalic.replace(/\n/g, "<br>");
        return linkifyAnswer(withBreaks);
    }

    function getReply(userText) {
        const raw = userText.trim();
        if (!raw) return null;

        const lower = raw.toLowerCase();
        const normalized = normalizeUserQuery(lower);

        const exactPhraseEntry = findExactPhraseEntry(normalized);
        if (exactPhraseEntry) {
            const packed = packageReply(exactPhraseEntry, false);
            return { ...packed, confidence: 10 };
        }

        if (
            /\bwho\s+(?:is|'s|are)\s+disandu\b/i.test(normalized) ||
            /\bwhat\s+(?:is|does)\s+disandu(?:\s+do)?\b/i.test(normalized)
        ) {
            const entry = knowledgeById.get("faq-who") || knowledgeById.get("profile");
            if (entry) {
                const packed = packageReply(entry, false);
                return { ...packed, confidence: 10 };
            }
            return {
                text: "Disandu Perera is a **full-stack developer & UI/UX designer** with a strong **Python/backend** focus. He studies **BSc Computer Science** (Westminster via IIT), works as a **trainee software engineer at 99x**, and builds across web, research, and community tech. [About](#about) · [Journey](#journey)",
                followUps: ["Education background", "Work experience at 99x", "How can I contact him?"],
                entryId: "profile",
                confidence: 10,
            };
        }

        if (/^(hi|hello|hey|yo)\b/.test(lower)) {
            conversation.lastEntryId = null;
            return {
                text: "Hey! I'm Disandu's **portfolio guide** (answers from this site only). Try **education**, **99x**, **skills**, **Rootcode**, **DebateTutor FYP**, or **contact** — or use the chips below.",
                followUps: ["What does Disandu do?", "Rootcode competition", "How can I contact him?"],
                entryId: null,
                confidence: 10,
            };
        }
        if (/thank/.test(lower)) {
            return {
                text: "You're welcome! Ask another question or reach him via the [contact form](#contact).",
                followUps: ["Download CV", "List some projects"],
                entryId: null,
                confidence: 10,
            };
        }

        if (MORE_QUERY_RE.test(lower) && conversation.lastEntryId) {
            const entry = knowledgeById.get(conversation.lastEntryId);
            if (entry) {
                const packed = packageReply(entry, true);
                return { ...packed, confidence: 10 };
            }
        }

        if (/^full about\b/i.test(lower)) {
            const entry = knowledgeById.get("about-page");
            if (entry) {
                const packed = packageReply(entry, true);
                return { ...packed, confidence: 10 };
            }
        }

        if (
            /\bwhat\s+are\s+(?:his|the)\s+(?:achieve?ments?|acheive?ments?|awards?)\b/i.test(normalized) ||
            /\b(?:his|disandu'?s?)\s+(?:achieve?ments?|acheive?ments?|awards?)\b/i.test(normalized) ||
            /^(?:list\s+)?(?:achieve?ments?|acheive?ments?|awards?)\b/i.test(normalized)
        ) {
            const entry =
                knowledgeById.get("faq-achievements") || knowledgeById.get("achievements-summary");
            if (entry) {
                const packed = packageReply(entry, false);
                return { ...packed, confidence: 10 };
            }
        }

        const queryTokens = enrichQueryTokens(raw);
        if (!queryTokens.length) {
            const phraseEntry = findEntryByPhrase(normalized);
            if (phraseEntry) {
                const packed = packageReply(phraseEntry, false);
                return { ...packed, confidence: 10 };
            }
            return {
                text: "Try **education**, **99x**, **skills**, **Rootcode**, **DebateTutor**, or **contact**.",
                followUps: ["Education background", "Main technical skills"],
                entryId: null,
                confidence: 0,
            };
        }

        const intents = detectIntents(queryTokens);
        const intentBoost = {
            about: ["profile", "about-page"],
            contact: ["contact"],
            skills: ["skills-summary"],
            fyp: (id) => id.includes("debatetutor") || id === "faq-fyp",
            achievements: (id) =>
                id.startsWith("ach-") || id === "achievements-summary" || id === "faq-achievements",
            journey: (id) => id.startsWith("journey-"),
            projects: (id) => id.startsWith("proj-"),
            experience: (id) => id.includes("99x") || id.includes("bellvantage"),
        };

        let ranked = knowledgeEntries
            .map((entry) => ({
                entry,
                score: scoreQueryAgainstEntry(queryTokens, lower, entry),
            }))
            .filter((r) => r.score > 0)
            .sort((a, b) => b.score - a.score);

        for (const intent of intents) {
            const boost = intentBoost[intent];
            if (typeof boost === "function") {
                ranked = ranked.map((r) => (boost(r.entry.id) ? { ...r, score: r.score + 3 } : r));
            } else if (Array.isArray(boost)) {
                ranked = ranked.map((r) => (boost.includes(r.entry.id) ? { ...r, score: r.score + 4 } : r));
            }
            ranked.sort((a, b) => b.score - a.score);
        }

        if (intents.includes("projects") && ranked.filter((r) => r.entry.id.startsWith("proj-")).length > 3) {
            const top = ranked[0];
            if (!top || top.score < 8) {
                const names = ranked
                    .filter((r) => r.entry.id.startsWith("proj-"))
                    .slice(0, 6)
                    .map((r) => r.entry.answerShort.split("**")[1])
                    .filter(Boolean);
                return {
                    text: `He has many projects here — e.g. **${names.join("**, **")}**. Name one (Crypto App, Weather, MOODBEATS…) or see [Projects](#projects).`,
                    followUps: ["Crypto App", "Final year project DebateTutor", "Skills"],
                    entryId: null,
                    confidence: 6,
                };
            }
        }

        if (ranked.length === 0 || ranked[0].score < CONFIDENCE_MIN) {
            const secondary = getSecondaryReply(queryTokens, normalized, intents);
            if (secondary) return secondary;

            return {
                text: "I don't have a confident answer for that in this portfolio. Try a **specific topic** (99x, IIT, Rootcode, skills) or use the [contact form](#contact).",
                followUps: ["What does Disandu do?", "Rootcode competition", "Contact"],
                entryId: null,
                confidence: ranked[0]?.score || 0,
            };
        }

        const top = ranked[0];
        const packed = packageReply(top.entry, false);
        return { ...packed, confidence: top.score };
    }

    function botAvatarHtml() {
        return `<img src="${AVATAR_SRC}" alt="" class="portfolio-chatbot__avatar" width="32" height="32" decoding="async">`;
    }

    function userAvatarHtml() {
        return `<span class="portfolio-chatbot__avatar portfolio-chatbot__avatar--user" aria-hidden="true"><i class="fas fa-user"></i></span>`;
    }

    function createWidget() {
        const root = document.createElement("div");
        root.className = "portfolio-chatbot";
        root.innerHTML = `
            <button type="button" class="portfolio-chatbot__backdrop" id="chatbot-backdrop" tabindex="-1" aria-hidden="true" hidden></button>
            <div id="chatbot-panel" class="portfolio-chatbot__panel" role="dialog" aria-label="Portfolio assistant" aria-modal="true" hidden>
                <header class="portfolio-chatbot__header">
                    <div class="portfolio-chatbot__header-main">
                        <img src="${AVATAR_SRC}" alt="" class="portfolio-chatbot__header-avatar" width="40" height="40" decoding="async">
                        <div class="portfolio-chatbot__header-text">
                            <p class="portfolio-chatbot__title">Ask about Disandu</p>
                            <p class="portfolio-chatbot__status"><span class="portfolio-chatbot__status-dot" aria-hidden="true"></span>Answers from this portfolio only</p>
                        </div>
                    </div>
                    <div class="portfolio-chatbot__header-actions">
                        <button type="button" class="portfolio-chatbot__clear" id="chatbot-clear" aria-label="Clear conversation">
                            <i class="fas fa-rotate-left" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="portfolio-chatbot__close" id="chatbot-close" aria-label="Close chat">
                            <i class="fas fa-times" aria-hidden="true"></i>
                        </button>
                    </div>
                </header>
                <div class="portfolio-chatbot__messages-wrap">
                    <div class="portfolio-chatbot__messages" id="chatbot-messages" tabindex="0"></div>
                </div>
                <div class="portfolio-chatbot__chips-wrap">
                    <p class="portfolio-chatbot__chips-label">Suggestions</p>
                    <div class="portfolio-chatbot__chips" id="chatbot-chips"></div>
                </div>
                <form class="portfolio-chatbot__form" id="chatbot-form">
                    <label class="sr-only" for="chatbot-input">Your question</label>
                    <div class="portfolio-chatbot__composer">
                        <input type="text" id="chatbot-input" class="portfolio-chatbot__input" placeholder="Type your question…" autocomplete="off" maxlength="500" />
                        <button type="submit" class="portfolio-chatbot__send" aria-label="Send message">
                            <i class="fas fa-arrow-up" aria-hidden="true"></i>
                        </button>
                    </div>
                </form>
            </div>
            <button type="button" class="portfolio-chatbot__toggle" id="chatbot-toggle" aria-expanded="false" aria-controls="chatbot-panel">
                <span class="portfolio-chatbot__toggle-icon portfolio-chatbot__toggle-icon--open" aria-hidden="true"><i class="fas fa-comment-dots"></i></span>
                <span class="portfolio-chatbot__toggle-icon portfolio-chatbot__toggle-icon--close" aria-hidden="true"><i class="fas fa-chevron-down"></i></span>
                <span class="portfolio-chatbot__toggle-label">Ask me</span>
            </button>
        `;
        document.body.appendChild(root);

        const panel = root.querySelector("#chatbot-panel");
        return {
            root,
            panel,
            backdrop: root.querySelector("#chatbot-backdrop"),
            toggle: root.querySelector("#chatbot-toggle"),
            close: root.querySelector("#chatbot-close"),
            clear: root.querySelector("#chatbot-clear"),
            send: panel.querySelector(".portfolio-chatbot__send"),
            messages: panel.querySelector("#chatbot-messages"),
            chips: panel.querySelector("#chatbot-chips"),
            form: panel.querySelector("#chatbot-form"),
            input: panel.querySelector("#chatbot-input"),
        };
    }

    function buildFollowUpsHtml(followUps) {
        if (!followUps || !followUps.length) return "";
        const buttons = followUps
            .slice(0, 3)
            .map(
                (q) =>
                    `<button type="button" class="portfolio-chatbot__followup" data-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`
            )
            .join("");
        return `<div class="portfolio-chatbot__followups" role="group" aria-label="Suggested follow-ups">${buttons}</div>`;
    }

    function appendMessage(role, htmlContent, followUps) {
        const el = document.createElement("div");
        el.className = `portfolio-chatbot__msg portfolio-chatbot__msg--${role}`;
        if (role === "bot") {
            const followHtml = buildFollowUpsHtml(followUps);
            el.innerHTML = `${botAvatarHtml()}<div class="portfolio-chatbot__msg-body"><div class="portfolio-chatbot__bubble">${htmlContent}</div>${followHtml}</div>`;
        } else {
            el.innerHTML = `<div class="portfolio-chatbot__bubble">${htmlContent}</div>${userAvatarHtml()}`;
        }
        ui.messages.appendChild(el);
        window.requestAnimationFrame(() => {
            el.classList.add("portfolio-chatbot__msg--show");
        });
        ui.messages.scrollTo({ top: ui.messages.scrollHeight, behavior: "smooth" });
    }

    function appendBotReply(result) {
        if (!result) return;
        if (result.entryId) conversation.lastEntryId = result.entryId;
        appendMessage("bot", formatMarkdownLite(result.text), result.followUps);
    }

    function showTyping() {
        const el = document.createElement("div");
        el.className = "portfolio-chatbot__msg portfolio-chatbot__msg--bot portfolio-chatbot__msg--show";
        el.id = "chatbot-typing";
        el.innerHTML = `${botAvatarHtml()}<div class="portfolio-chatbot__bubble portfolio-chatbot__typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>`;
        ui.messages.appendChild(el);
        ui.messages.scrollTo({ top: ui.messages.scrollHeight, behavior: "smooth" });
    }

    function hideTyping() {
        document.getElementById("chatbot-typing")?.remove();
    }

    function renderChips() {
        ui.chips.innerHTML = "";
        SUGGESTED_PROMPTS.forEach((prompt) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "portfolio-chatbot__chip";
            btn.innerHTML = `<i class="fas ${prompt.icon}" aria-hidden="true"></i><span>${escapeHtml(prompt.text)}</span>`;
            btn.addEventListener("click", () => {
                ui.input.value = prompt.text;
                ui.form.requestSubmit();
            });
            ui.chips.appendChild(btn);
        });
    }

    const PANEL_ANIM_MS = 280;

    function setOpen(open) {
        isOpen = open;
        ui.root.classList.toggle("portfolio-chatbot--open", open);
        ui.toggle.setAttribute("aria-expanded", open ? "true" : "false");
        ui.toggle.setAttribute("aria-label", open ? "Close assistant chat" : "Open assistant chat");

        if (open) {
            ui.backdrop.hidden = false;
            ui.panel.hidden = false;
            window.requestAnimationFrame(() => {
                ui.root.classList.add("portfolio-chatbot--visible");
            });
            ui.input.focus({ preventScroll: true });
            document.body.classList.add("portfolio-chatbot-open");
        } else {
            ui.root.classList.remove("portfolio-chatbot--visible");
            document.body.classList.remove("portfolio-chatbot-open");
            window.setTimeout(() => {
                if (isOpen) return;
                ui.panel.hidden = true;
                ui.backdrop.hidden = true;
            }, PANEL_ANIM_MS);
        }
    }

    function setComposerDisabled(disabled) {
        ui.input.disabled = disabled;
        ui.send.disabled = disabled;
    }

    function handleUserMessage(text) {
        appendMessage("user", escapeHtml(text));
        ui.input.value = "";
        if (isTyping) return;
        isTyping = true;
        setComposerDisabled(true);
        showTyping();

        const delay = 350 + Math.min(text.length * 10, 700);
        window.setTimeout(() => {
            hideTyping();
            appendBotReply(getReply(text));
            isTyping = false;
            setComposerDisabled(false);
            ui.input.focus({ preventScroll: true });
        }, delay);
    }

    function resetConversation() {
        conversation.lastEntryId = null;
        ui.messages.innerHTML = "";
        appendBotReply({
            text: "Chat cleared. Ask anything about **Disandu** — education, **99x**, skills, projects, or achievements.",
            followUps: ["What does Disandu do?", "Rootcode competition", "How can I contact him?"],
            entryId: null,
            confidence: 10,
        });
    }

    let ui;

    function boot() {
        buildKnowledgeBase();
        buildSecondaryKnowledge();
        ui = createWidget();
        renderChips();

        appendBotReply({
            text: "Hi! I answer from **this portfolio only** — education, **99x**, skills, projects, achievements. What would you like to know?",
            followUps: ["What does Disandu do?", "Education background", "How can I contact him?"],
            entryId: null,
            confidence: 10,
        });

        ui.toggle.addEventListener("click", () => setOpen(!isOpen));
        ui.close.addEventListener("click", () => setOpen(false));
        ui.clear.addEventListener("click", resetConversation);
        ui.backdrop.addEventListener("click", () => setOpen(false));

        ui.form.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = ui.input.value.trim();
            if (!text) return;
            if (!isOpen) setOpen(true);
            handleUserMessage(text);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && isOpen) setOpen(false);
        });

        ui.messages.addEventListener("click", (e) => {
            const follow = e.target.closest(".portfolio-chatbot__followup");
            if (follow) {
                const query = follow.getAttribute("data-query");
                if (query) handleUserMessage(query);
                return;
            }

            const link = e.target.closest("a.chatbot-link");
            if (!link) return;
            const href = link.getAttribute("href");
            if (href && href.startsWith("#")) {
                e.preventDefault();
                setOpen(false);
                if (href === "#about") {
                    const aboutText = document.getElementById("about-text");
                    const aboutExpand = document.getElementById("about-expand");
                    if (aboutText) aboutText.classList.remove("about-text--clamped");
                    if (aboutExpand) {
                        aboutExpand.setAttribute("aria-expanded", "true");
                        aboutExpand.hidden = true;
                    }
                }
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();