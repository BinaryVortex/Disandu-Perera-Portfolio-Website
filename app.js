const canvas = document.getElementById('hero-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 500;

const particleCount = 10000;
const particlesGeometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2000;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;
    const color = Math.random();
    colors[i * 3] = color < 0.33 ? 0.5 : color < 0.66 ? 0.2 : 1;
    colors[i * 3 + 1] = color < 0.33 ? 0.2 : color < 0.66 ? 0.5 : 0.8;
    colors[i * 3 + 2] = color < 0.33 ? 1 : color < 0.66 ? 0.8 : 0.5;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 2,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

const ambientLight = new THREE.AmbientLight(0x202020);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1, 1000);
pointLight.position.set(0, 0, 0);
scene.add(pointLight);

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

function animateNebula() {
    requestAnimationFrame(animateNebula);
    const time = Date.now() * 0.0005;
    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3 + 1] += Math.sin(time + positions[i3] * 0.01) * 0.5;
    }
    particlesGeometry.attributes.position.needsUpdate = true;

    camera.position.x += (mouseX * 200 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 100 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

animateNebula();

const aboutCanvas = document.getElementById('about-canvas');
const aboutScene = new THREE.Scene();
const aboutCamera = new THREE.PerspectiveCamera(75, aboutCanvas.clientWidth / aboutCanvas.clientHeight, 0.1, 1000);
const aboutRenderer = new THREE.WebGLRenderer({ canvas: aboutCanvas, alpha: true });

aboutRenderer.setSize(aboutCanvas.clientWidth, aboutCanvas.clientHeight);
aboutCamera.position.z = 5;

const aboutGeometry = new THREE.PlaneGeometry(4, 4);
const aboutMaterial = new THREE.MeshPhongMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.5 });
const aboutPlane = new THREE.Mesh(aboutGeometry, aboutMaterial);
aboutScene.add(aboutPlane);

const aboutAmbientLight = new THREE.AmbientLight(0x404040);
aboutScene.add(aboutAmbientLight);

const aboutDirectionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
aboutDirectionalLight.position.set(0, 1, 1);
aboutScene.add(aboutDirectionalLight);

aboutPlane.visible = false;

function animateAbout() {
    requestAnimationFrame(animateAbout);
    if (aboutPlane.visible) {
        aboutPlane.rotation.y += 0.02;
        aboutCamera.position.z = Math.max(2, aboutCamera.position.z - 0.05);
        aboutCamera.lookAt(aboutPlane.position);
    }
    aboutRenderer.render(aboutScene, aboutCamera);
}

animateAbout();

const navLinks = document.querySelectorAll('nav a');
const isMobileReveal = window.matchMedia('(max-width: 768px)').matches;
const revealedSectionIds = new Set();

function revealAbout(section) {
    if (!aboutPlane.visible) {
        aboutPlane.visible = true;
        aboutPlane.position.set(0, 0, 0);
        aboutPlane.rotation.y = 0;
        aboutCamera.position.z = 5;
    }
    const aboutContent = section.querySelector('.about-content');
    if (aboutContent) aboutContent.classList.add('animate-zoom-in');
}

function finishCardReveal(card) {
    card.classList.add('card-visible');
    card.style.opacity = '1';
    card.style.transform = 'none';
}

function markCardVisible(card, delaySeconds) {
    const fallbackMs = Math.max(400, Math.round((delaySeconds + 0.55) * 1000));
    window.setTimeout(() => finishCardReveal(card), fallbackMs);
}

function cardLooksStuck(card) {
    if (card.classList.contains('card-visible')) return false;
    const style = window.getComputedStyle(card);
    if (parseFloat(style.opacity) < 0.98) return true;
    const transform = style.transform;
    if (!transform || transform === 'none') return false;
    return /rotateY|translateX\(-100px\)|matrix3d/i.test(transform);
}

function revealCards(section) {
    const cards = section.querySelectorAll('.card-item');
    const isSkills = section.id === 'skills';
    const stagger = isMobileReveal ? 0.03 : isSkills ? 0.06 : 0.08;
    const maxDelay = isMobileReveal ? 0.35 : isSkills ? 0.2 : 0.9;
    // 3D flip often leaves the first skill card edge-on (looks empty)
    const animationName = isSkills || isMobileReveal ? 'cardFadeIn' : 'cardRotateIn';

    cards.forEach((card, index) => {
        const delay = Math.min(index * stagger, maxDelay);
        card.style.animation = `${animationName} 0.5s ease-out ${delay}s forwards`;
        card.addEventListener('animationend', () => finishCardReveal(card), { once: true });
        markCardVisible(card, delay);
    });
}

function revealJourney(section) {
    const intro = section.querySelector('.journey-intro');
    if (intro) intro.classList.add('animate-fade-in');
}

function revealAchievements(section) {
    const intro = section.querySelector('.achievements-intro');
    if (intro) intro.classList.add('animate-fade-in');
}

function revealContact(section) {
    const contactItems = section.querySelectorAll('.contact-item');
    const stagger = isMobileReveal ? 80 : 150;
    contactItems.forEach((item, index) => {
        window.setTimeout(() => {
            item.style.animation = 'contactFadeIn 0.45s ease-out forwards';
            item.classList.add('card-visible');
        }, index * stagger);
    });
}

function revealSection(section) {
    if (!section || !section.id || revealedSectionIds.has(section.id)) return;
    revealedSectionIds.add(section.id);
    section.classList.add('animate-fade-in');

    if (section.id === 'about') revealAbout(section);
    if (section.id === 'journey') revealJourney(section);
    if (section.id === 'achievements') revealAchievements(section);
    if (section.id === 'skills' || section.id === 'projects') revealCards(section);
    if (section.id === 'contact') revealContact(section);
}

function getRevealMarker(section) {
    return section.querySelector('[data-section-reveal]') || section.querySelector('h2') || section;
}

function isMarkerInViewport(section) {
    const marker = getRevealMarker(section);
    const rect = marker.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top < viewportHeight * 0.92 && rect.bottom > -40;
}

function revealVisibleSections() {
    document.querySelectorAll('section#about, section#journey, section#achievements, section#skills, section#projects, section#contact').forEach((section) => {
        if (isMarkerInViewport(section)) revealSection(section);
    });
}

function revealStuckCards() {
    ['skills', 'projects'].forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        if (!revealedSectionIds.has(id) && isMarkerInViewport(section)) {
            revealSection(section);
            return;
        }

        if (!revealedSectionIds.has(id)) return;

        section.querySelectorAll('.card-item').forEach((card) => {
            if (cardLooksStuck(card)) finishCardReveal(card);
        });
    });
}

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const section = entry.target.closest('section') || entry.target;
            revealSection(section);
        });
    },
    { threshold: 0, rootMargin: '0px 0px 0px 0px' }
);

document.querySelectorAll('section#about, section#journey, section#achievements, section#skills, section#projects, section#contact').forEach((section) => {
    revealObserver.observe(section);
    const marker = section.querySelector('[data-section-reveal]');
    if (marker) revealObserver.observe(marker);
});

let scrollPending = false;
window.addEventListener(
    'scroll',
    () => {
        if (scrollPending) return;
        scrollPending = true;
        requestAnimationFrame(() => {
            revealVisibleSections();
            revealStuckCards();
            scrollPending = false;
        });
    },
    { passive: true }
);

window.addEventListener('resize', revealVisibleSections, { passive: true });
window.addEventListener('load', revealVisibleSections, { once: true });
window.addEventListener('orientationchange', () => {
    window.setTimeout(revealVisibleSections, 150);
});
requestAnimationFrame(revealVisibleSections);

let revealWatchdogTicks = 0;
const revealWatchdog = window.setInterval(() => {
    revealVisibleSections();
    revealStuckCards();
    revealWatchdogTicks += 1;
    if (revealWatchdogTicks >= 12) window.clearInterval(revealWatchdog);
}, 500);

navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (!targetSection) return;

        closeMobileNav();
        targetSection.scrollIntoView({ behavior: 'smooth' });
        revealSection(targetSection);
        window.setTimeout(() => revealSection(targetSection), 450);
    });
});

function closeMobileNav() {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('nav-toggle');
    if (!nav || !toggle) return;
    nav.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-menu-open');
}

function initMobileNav() {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('nav-toggle');
    if (!nav || !toggle) return;

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('nav-menu-open', isOpen);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMobileNav();
    });

    window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
        if (event.matches) closeMobileNav();
    });
}

initMobileNav();

function initAboutExpand() {
    const text = document.getElementById('about-text');
    const expand = document.getElementById('about-expand');
    if (!text || !expand) return;

    const mobileQuery = window.matchMedia('(max-width: 767px)');

    function applyClamp() {
        const mobile = mobileQuery.matches;
        const expanded = expand.getAttribute('aria-expanded') === 'true';
        if (!mobile) {
            text.classList.remove('about-text--clamped');
            expand.hidden = true;
            return;
        }
        if (expanded) {
            text.classList.remove('about-text--clamped');
            expand.hidden = true;
            return;
        }
        text.classList.add('about-text--clamped');
        expand.hidden = text.scrollHeight <= text.clientHeight + 2;
    }

    expand.addEventListener('click', () => {
        expand.setAttribute('aria-expanded', 'true');
        text.classList.remove('about-text--clamped');
        expand.hidden = true;
    });

    mobileQuery.addEventListener('change', applyClamp);
    window.addEventListener('resize', applyClamp);
    window.requestAnimationFrame(applyClamp);
}

initAboutExpand();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    aboutCamera.aspect = aboutCanvas.clientWidth / aboutCanvas.clientHeight;
    aboutCamera.updateProjectionMatrix();
    aboutRenderer.setSize(aboutCanvas.clientWidth, aboutCanvas.clientHeight);
});
