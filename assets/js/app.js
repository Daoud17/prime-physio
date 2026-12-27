
// =========================================
// PRIME PHYSIOTHERAPY & SPORTS CLINIC
// Main JavaScript
// =========================================

document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.navbar a');

    // =============== MOBILE MENU ===============

    if (menuToggle && navbar) {

        const setMenuState = (isOpen) => {

            menuToggle.classList.toggle('active', isOpen);
            navbar.classList.toggle('active', isOpen);

            menuToggle.setAttribute('aria-expanded', String(isOpen));

            menuToggle.setAttribute(
                'aria-label',
                isOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
            );
        };

        // Open and close hamburger menu

        menuToggle.addEventListener('click', () => {

            const isOpen = navbar.classList.contains('active');

            setMenuState(!isOpen);
        });

        // Close menu when clicking a navigation link

        navLinks.forEach(link => {

            link.addEventListener('click', () => {
                setMenuState(false);
            });
        });

        // Close menu when clicking outside the header

        document.addEventListener('click', (event) => {

            if (header && !header.contains(event.target)) {
                setMenuState(false);
            }
        });

        // Close menu using Escape key

        document.addEventListener('keydown', (event) => {

            if (
                event.key === 'Escape' &&
                navbar.classList.contains('active')
            ) {
                setMenuState(false);
                menuToggle.focus();
            }
        });

        // Reset menu when switching to desktop

        const desktopMedia = window.matchMedia('(min-width: 901px)');

        desktopMedia.addEventListener('change', (event) => {

            if (event.matches) {
                setMenuState(false);
            }
        });
    }

    // =============== HEADER SCROLL EFFECT ===============

    if (header) {

        const updateHeader = () => {

            header.classList.toggle('scrolled', window.scrollY > 20);
        };

        window.addEventListener('scroll', updateHeader, {
            passive: true
        });

        updateHeader();
    }

});


// =========================================
// HOMEPAGE HERO TEXT ANIMATION
// =========================================

const heroText = document.getElementById('hero-changing-text');

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

if (heroText && !reducedMotion.matches) {

    const heroPhrases = [
        'Move Better.',
        'Recover Stronger.',
        'Return to Sport.',
        'Restore Your Movement.',
        'Reach Your PRIME.'
    ];

    let currentPhrase = 0;

    setInterval(() => {

        // Fade out current text

        heroText.classList.add('fade-out');

        setTimeout(() => {

            // Change headline

            currentPhrase =
                (currentPhrase + 1) % heroPhrases.length;

            heroText.textContent = heroPhrases[currentPhrase];

            heroText.classList.remove('fade-out');
            heroText.classList.add('fade-in');

            // Fade in new text

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    heroText.classList.remove('fade-in');

                });

            });

        }, 400);

    }, 3000);

}


// =========================================
// WHAT WE TREAT - INTERACTIVE BODY MAP
// =========================================

const treatmentSection =
    document.querySelector('.treatment-section');

if (treatmentSection) {

    // =========================================
    // TREATMENT INFORMATION DATABASE
    // =========================================

    const treatmentData = {

        neck: {

            title: 'Neck Pain',

            icon: 'fa-head-side-virus',

            description:
                'Our personalized physiotherapy approach focuses ' +
                'on improving neck mobility, managing muscular ' +
                'tension and supporting comfortable movement ' +
                'through targeted rehabilitation.',

            conditions: [
                'Cervical Pain',
                'Neck Stiffness',
                'Muscular Tension',
                'Restricted Mobility',
                'Cervicogenic Headaches'
            ]

        },

        shoulder: {

            title: 'Shoulder Pain',

            icon: 'fa-person',

            description:
                'We assess shoulder mobility, strength and function ' +
                'to develop individualized rehabilitation programs ' +
                'that support recovery and improve everyday ' +
                'movement and physical performance.',

            conditions: [
                'Rotator Cuff Injuries',
                'Frozen Shoulder',
                'Shoulder Instability',
                'Shoulder Tendinopathy',
                'Restricted Mobility'
            ]

        },

        elbow: {

            title: 'Elbow & Wrist Pain',

            icon: 'fa-hand',

            description:
                'Targeted physiotherapy for elbow, wrist and ' +
                'forearm conditions, focusing on improving ' +
                'mobility, strength and tolerance to daily ' +
                'activities and repetitive movements.',

            conditions: [
                'Tennis Elbow',
                "Golfer's Elbow",
                'Wrist Sprains',
                'Tendinopathy',
                'Repetitive Strain Injuries'
            ]

        },

        back: {

            title: 'Back Pain',

            icon: 'fa-bone',

            description:
                'Individualized assessment and rehabilitation ' +
                'for back discomfort and spinal conditions. ' +
                'Our approach focuses on movement, strength, ' +
                'functional mobility and long-term self-management.',

            conditions: [
                'Lower Back Pain',
                'Sciatica',
                'Disc-Related Symptoms',
                'Muscular Tension',
                'Spinal Stiffness'
            ]

        },

        hip: {

            title: 'Hip Pain',

            icon: 'fa-person-walking',

            description:
                'Personalized treatment programs designed to ' +
                'improve hip mobility, muscular strength and ' +
                'functional movement while supporting a return ' +
                'to comfortable daily activities.',

            conditions: [
                'Hip Stiffness',
                'Hip Tendinopathy',
                'Muscle Strains',
                'Hip Joint Discomfort',
                'Mobility Limitations'
            ]

        },

        knee: {

            title: 'Knee Pain',

            icon: 'fa-bone',

            description:
                'Targeted rehabilitation to restore knee ' +
                'stability, mobility and strength. Our treatment ' +
                'approach supports recovery from knee injuries ' +
                'and a gradual return to everyday activities ' +
                'or sports performance.',

            conditions: [
                'ACL Injuries',
                'Meniscus Injuries',
                'Patellofemoral Pain',
                'Ligament Sprains',
                'Patellar Tendinopathy',
                'Post-Operative Rehabilitation'
            ]

        },

        ankle: {

            title: 'Ankle & Foot Pain',

            icon: 'fa-shoe-prints',

            description:
                'Specialized rehabilitation focused on ankle ' +
                'stability, foot mobility, balance and strength ' +
                'to support comfortable walking, physical ' +
                'activity and injury recovery.',

            conditions: [
                'Ankle Sprains',
                'Achilles Tendinopathy',
                'Plantar Fasciitis',
                'Ankle Instability',
                'Foot Pain'
            ]

        },

        sports: {

            title: 'Sports Injuries',

            icon: 'fa-person-running',

            description:
                'Sport-specific rehabilitation designed to ' +
                'support injury recovery, rebuild strength ' +
                'and improve movement quality while preparing ' +
                'athletes for a gradual and appropriate ' +
                'return to performance.',

            conditions: [
                'Muscle Strains',
                'Ligament Sprains',
                'Overuse Injuries',
                'Tendon Injuries',
                'Sports Rehabilitation',
                'Return-to-Sport Training'
            ]

        }

    };

    // =========================================
    // BODY JOINT COORDINATES
    // =========================================

    const jointPositions = [

        {
            region: 'neck',
            x: 120,
            y: 86,
            label: 'Neck'
        },

        {
            region: 'shoulder',
            x: 66,
            y: 116,
            label: 'Shoulder'
        },

        {
            region: 'shoulder',
            x: 174,
            y: 116,
            label: 'Shoulder'
        },

        {
            region: 'elbow',
            x: 42,
            y: 209,
            label: 'Elbow'
        },

        {
            region: 'elbow',
            x: 198,
            y: 209,
            label: 'Elbow'
        },

        {
            region: 'elbow',
            x: 23,
            y: 270,
            label: 'Wrist'
        },

        {
            region: 'elbow',
            x: 217,
            y: 270,
            label: 'Wrist'
        },

        {
            region: 'back',
            x: 120,
            y: 237,
            label: 'Lower Back'
        },

        {
            region: 'hip',
            x: 89,
            y: 272,
            label: 'Hip'
        },

        {
            region: 'hip',
            x: 151,
            y: 272,
            label: 'Hip'
        },

        {
            region: 'knee',
            x: 101,
            y: 384,
            label: 'Knee'
        },

        {
            region: 'knee',
            x: 139,
            y: 384,
            label: 'Knee'
        },

        {
            region: 'ankle',
            x: 98,
            y: 474,
            label: 'Ankle'
        },

        {
            region: 'ankle',
            x: 142,
            y: 474,
            label: 'Ankle'
        }

    ];

    // =========================================
    // SELECT HTML ELEMENTS
    // =========================================

    const treatmentCards =
        treatmentSection.querySelectorAll('.treatment-card');

    const anatomyPointsContainer =
        treatmentSection.querySelector('#anatomy-points');

    const infoPanel =
        treatmentSection.querySelector('#treatment-info');

    const infoInner =
        treatmentSection.querySelector('.treatment-info-inner');

    const infoIcon =
        treatmentSection.querySelector('#treatment-info-icon');

    const infoLabel =
        treatmentSection.querySelector('#treatment-info-label');

    const infoTitle =
        treatmentSection.querySelector('#treatment-info-title');

    const infoDescription =
        treatmentSection.querySelector(
            '#treatment-info-description'
        );

    const conditionTags =
        treatmentSection.querySelector(
            '#treatment-condition-tags'
        );

    // =========================================
    // INTERACTION SETTINGS
    // =========================================

    const svgNamespace =
        'http://www.w3.org/2000/svg';

    const supportsHover = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    );

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let selectedRegion = null;

    // =========================================
    // GENERATE SVG BODY JOINTS
    // =========================================

    function createBodyPoints() {

        anatomyPointsContainer.replaceChildren();

        jointPositions.forEach(joint => {

            // Main SVG group

            const point = document.createElementNS(
                svgNamespace,
                'g'
            );

            point.setAttribute(
                'class',
                'anatomy-point'
            );

            point.setAttribute(
                'transform',
                `translate(${joint.x} ${joint.y})`
            );

            point.setAttribute(
                'data-region',
                joint.region
            );

            point.setAttribute(
                'role',
                'button'
            );

            point.setAttribute(
                'tabindex',
                '0'
            );

            point.setAttribute(
                'aria-label',
                `Explore ${joint.label} conditions`
            );

            point.setAttribute(
                'aria-pressed',
                'false'
            );

            point.setAttribute(
                'aria-controls',
                'treatment-info'
            );

            // Joint tooltip

            const tooltip = document.createElementNS(
                svgNamespace,
                'title'
            );

            tooltip.textContent = joint.label;

            // Invisible click area

            const hitArea = document.createElementNS(
                svgNamespace,
                'circle'
            );

            hitArea.setAttribute(
                'class',
                'point-hit-area'
            );

            hitArea.setAttribute('r', '17');

            // Outer glow

            const halo = document.createElementNS(
                svgNamespace,
                'circle'
            );

            halo.setAttribute(
                'class',
                'point-halo'
            );

            halo.setAttribute('r', '13');

            // Center point

            const core = document.createElementNS(
                svgNamespace,
                'circle'
            );

            core.setAttribute(
                'class',
                'point-core'
            );

            core.setAttribute('r', '5');

            // Add elements to the joint

            point.append(
                tooltip,
                hitArea,
                halo,
                core
            );

            anatomyPointsContainer.appendChild(point);

        });

    }

    // Generate all joints

    createBodyPoints();

    const anatomyPoints =
        treatmentSection.querySelectorAll('.anatomy-point');

    // =========================================
    // UPDATE VISUAL HIGHLIGHTS
    // =========================================

    function updateHighlights(region = selectedRegion) {

        // Update treatment cards

        treatmentCards.forEach(card => {

            const cardRegion = card.dataset.region;

            const isSelected =
                cardRegion === selectedRegion;

            const isHovered =
                cardRegion === region &&
                cardRegion !== selectedRegion;

            card.classList.toggle(
                'is-selected',
                isSelected
            );

            card.classList.toggle(
                'is-hovered',
                isHovered
            );

            card.setAttribute(
                'aria-pressed',
                String(isSelected)
            );

        });

        // Update SVG joints

        anatomyPoints.forEach(point => {

            const pointRegion = point.dataset.region;

            const isHighlighted =
                pointRegion === region ||
                region === 'sports';

            const isSelected =
                pointRegion === selectedRegion ||
                selectedRegion === 'sports';

            point.classList.toggle(
                'is-highlighted',
                isHighlighted
            );

            point.classList.toggle(
                'is-selected',
                isSelected
            );

            point.setAttribute(
                'aria-pressed',
                String(isSelected)
            );

        });

    }

    // =========================================
    // UPDATE CONDITION TAGS
    // =========================================

    function updateConditionTags(conditions) {

        conditionTags.replaceChildren();

        conditions.forEach(condition => {

            const tag =
                document.createElement('span');

            tag.className =
                'treatment-condition-tag';

            const icon =
                document.createElement('i');

            icon.className =
                'fa-solid fa-check';

            icon.setAttribute(
                'aria-hidden',
                'true'
            );

            const text =
                document.createElement('span');

            text.textContent = condition;

            tag.append(icon, text);

            conditionTags.appendChild(tag);

        });

    }

    // =========================================
    // INFORMATION REVEAL ANIMATION
    // =========================================

    function animateInformation() {

        infoInner.classList.remove('is-revealing');

        if (reducedMotion.matches) return;

        // Restart the animation on each selection

        void infoInner.offsetWidth;

        infoInner.classList.add('is-revealing');

    }

    // =========================================
    // SELECT TREATMENT REGION
    // =========================================

    function selectRegion(region, scrollToInfo = false) {

        const data = treatmentData[region];

        if (!data) return;

        selectedRegion = region;

        // Update card and joint appearance

        updateHighlights(region);

        // Update information panel

        infoPanel.classList.add('has-selection');

        infoIcon.className =
            `fa-solid ${data.icon}`;

        infoLabel.textContent =
            'Selected Treatment Area';

        infoTitle.textContent =
            data.title;

        infoDescription.textContent =
            data.description;

        // Generate condition tags

        updateConditionTags(data.conditions);

        // Play reveal animation

        animateInformation();

        // On mobile, bring the information into view

        if (
            scrollToInfo &&
            window.innerWidth <= 600
        ) {

            infoPanel.scrollIntoView({

                behavior: reducedMotion.matches
                    ? 'auto'
                    : 'smooth',

                block: 'nearest'

            });

        }

    }

    // =========================================
    // RESET TREATMENT SELECTION
    // =========================================

    function resetSelection() {

        selectedRegion = null;

        updateHighlights(null);

        infoPanel.classList.remove('has-selection');

        infoIcon.className =
            'fa-solid fa-circle-info';

        infoLabel.textContent =
            'Explore Your Condition';

        infoTitle.textContent =
            'Select a Body Region';

        infoDescription.textContent =
            'Click any highlighted joint or treatment card ' +
            'to discover more about the conditions we treat ' +
            'and how physiotherapy may support your recovery.';

        conditionTags.replaceChildren();

        animateInformation();

    }

    // =========================================
    // TREATMENT CARD INTERACTIONS
    // =========================================

    treatmentCards.forEach(card => {

        const region = card.dataset.region;

        // Desktop hover

        card.addEventListener('mouseenter', () => {

            if (supportsHover.matches) {

                updateHighlights(region);

            }

        });

        // Restore selected region after hover

        card.addEventListener('mouseleave', () => {

            updateHighlights(selectedRegion);

        });

        // Keyboard focus

        card.addEventListener('focus', () => {

            updateHighlights(region);

        });

        card.addEventListener('blur', () => {

            updateHighlights(selectedRegion);

        });

        // Select or deselect treatment

        card.addEventListener('click', () => {

            if (selectedRegion === region) {

                resetSelection();

            } else {

                selectRegion(region, true);

            }

        });

    });

    // =========================================
    // SVG BODY JOINT INTERACTIONS
    // =========================================

    anatomyPoints.forEach(point => {

        const region = point.dataset.region;

        // Highlight corresponding card on hover

        point.addEventListener('mouseenter', () => {

            if (supportsHover.matches) {

                updateHighlights(region);

            }

        });

        point.addEventListener('mouseleave', () => {

            updateHighlights(selectedRegion);

        });

        // Keyboard focus

        point.addEventListener('focus', () => {

            updateHighlights(region);

        });

        point.addEventListener('blur', () => {

            updateHighlights(selectedRegion);

        });

        // Click or tap a joint

        point.addEventListener('click', () => {

            if (selectedRegion === region) {

                resetSelection();

            } else {

                selectRegion(region, true);

            }

        });

        // Keyboard selection

        point.addEventListener('keydown', event => {

            if (
                event.key === 'Enter' ||
                event.key === ' '
            ) {

                event.preventDefault();

                if (selectedRegion === region) {

                    resetSelection();

                } else {

                    selectRegion(region, true);

                }

            }

        });

    });

    // =========================================
    // ESCAPE KEY - RESET SELECTION
    // =========================================

    treatmentSection.addEventListener(
        'keydown',
        event => {

            if (event.key === 'Escape') {

                resetSelection();

            }

        }
    );

    // =========================================
    // INITIALIZE DEFAULT APPEARANCE
    // =========================================

    updateHighlights(null);

}



// =========================================
// PRIME STATISTICS COUNTER ANIMATION
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const statsSection = document.querySelector(".prime-stats");

    // Prevent errors on other website pages
    if (!statsSection) return;

    const counters = statsSection.querySelectorAll(
        ".prime-stat-number"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Animation duration in milliseconds
    const duration = 2000;

    let hasAnimated = false;

    const formatter = new Intl.NumberFormat("en-US");

    // =========================================
    // DISPLAY FINAL NUMBER
    // =========================================

    function displayFinalNumber(counter) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) return;

        counter.textContent = formatter.format(target);
    }

    // =========================================
    // COUNT FROM ZERO TO TARGET
    // =========================================

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) return;

        if (reducedMotion) {
            displayFinalNumber(counter);
            return;
        }

        let startTime = null;

        function updateCounter(currentTime) {

            if (startTime === null) {
                startTime = currentTime;
            }

            const elapsedTime = currentTime - startTime;

            const progress = Math.min(
                elapsedTime / duration,
                1
            );

            // Smooth deceleration towards the final number
            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                target * easedProgress
            );

            counter.textContent =
                formatter.format(currentValue);

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                displayFinalNumber(counter);

            }
        }

        requestAnimationFrame(updateCounter);
    }

    // =========================================
    // START ALL COUNTERS ONCE
    // =========================================

    function startStatistics() {

        if (hasAnimated) return;

        hasAnimated = true;

        statsSection.classList.add("stats-visible");

        counters.forEach(function (counter, index) {

            if (reducedMotion) {

                displayFinalNumber(counter);

            } else {

                setTimeout(function () {

                    animateCounter(counter);

                }, index * 120);

            }

        });
    }

    // =========================================
    // ACCESSIBILITY & BROWSER FALLBACK
    // =========================================

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        counters.forEach(displayFinalNumber);

        return;
    }

    // Prepare the scroll entrance animation
    statsSection.classList.add("stats-ready");

    counters.forEach(function (counter) {

        counter.textContent = "0";

    });

    // =========================================
    // DETECT WHEN SECTION ENTERS VIEWPORT
    // =========================================

    const statsObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    startStatistics();

                    // Animation runs only once
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    statsObserver.observe(statsSection);

});




// =========================================
// SERVICE DETAILS - SCROLL REVEAL
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const serviceDetails = document.querySelectorAll(
        ".service-detail"
    );

    // Prevent errors on other pages

    if (!serviceDetails.length) return;

    // Respect reduced motion preferences

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    // Create scroll observer

    const serviceObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "is-visible"
                    );

                    // Animate only once

                    observer.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.1
        }

    );

    // Prepare each service section

    serviceDetails.forEach(function (service) {

        service.classList.add("reveal-ready");

        serviceObserver.observe(service);

    });

});



// =========================================
// WHAT WE TREAT - CONDITIONS EXPLORER
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const explorer = document.querySelector(
        ".conditions-explorer"
    );

    if (!explorer) return;

    const regionButtons = explorer.querySelectorAll(
        ".condition-region"
    );

    const resultPanel = document.getElementById(
        "condition-result"
    );

    const resultIcon = document.getElementById(
        "condition-result-icon"
    );

    const resultTitle = document.getElementById(
        "condition-result-title"
    );

    const resultDescription = document.getElementById(
        "condition-result-description"
    );

    const conditionsList = document.getElementById(
        "condition-result-list"
    );

    const treatmentList = document.getElementById(
        "condition-treatment-list"
    );

    // =====================================
    // CONDITIONS DATA
    // =====================================

    const conditionsData = {

        // NECK CONDITIONS

        neck: {

            title: "Neck Conditions",

            icon: "fa-user",

            description:
                "Neck discomfort can affect your ability " +
                "to work, sleep and perform everyday " +
                "activities. Physiotherapy focuses on " +
                "managing symptoms, restoring mobility " +
                "and improving physical function.",

            conditions: [
                "Neck pain and stiffness",
                "Cervical disc conditions",
                "Muscle tension",
                "Cervicogenic headaches",
                "Whiplash-associated disorders"
            ],

            treatments: [
                "Clinical and movement assessment",
                "Appropriate manual therapy",
                "Neck mobility and strengthening exercises",
                "Ergonomic and movement education"
            ]

        },

        // SHOULDER CONDITIONS

        shoulder: {

            title: "Shoulder Conditions",

            icon: "fa-person",

            description:
                "Shoulder conditions can limit reaching, " +
                "lifting and everyday arm movements. " +
                "Our rehabilitation approach focuses on " +
                "restoring shoulder mobility, strength " +
                "and functional stability.",

            conditions: [
                "Rotator cuff injuries",
                "Frozen shoulder",
                "Shoulder tendinopathy",
                "Shoulder instability",
                "Shoulder impingement symptoms"
            ],

            treatments: [
                "Shoulder movement assessment",
                "Progressive mobility exercises",
                "Rotator cuff strengthening",
                "Shoulder stability and functional training"
            ]

        },

        // ELBOW AND WRIST CONDITIONS

        elbow: {

            title: "Elbow & Wrist Conditions",

            icon: "fa-hand",

            description:
                "Elbow and wrist discomfort can interfere " +
                "with gripping, lifting, typing and " +
                "repetitive daily activities. Rehabilitation " +
                "is tailored to your symptoms and " +
                "functional requirements.",

            conditions: [
                "Tennis elbow",
                "Golfer's elbow",
                "Wrist sprains",
                "Carpal tunnel syndrome",
                "Tendon injuries"
            ],

            treatments: [
                "Upper limb functional assessment",
                "Progressive tendon loading exercises",
                "Grip and forearm strengthening",
                "Activity modification and movement guidance"
            ]

        },

        // BACK AND SPINE CONDITIONS

        back: {

            title: "Back & Spine Conditions",

            icon: "fa-bone",

            description:
                "Back and spinal discomfort can affect " +
                "mobility, work and overall quality of life. " +
                "Our approach emphasizes individualized " +
                "assessment, symptom management and " +
                "progressive functional rehabilitation.",

            conditions: [
                "Lower back pain",
                "Sciatica",
                "Disc-related conditions",
                "Thoracic pain",
                "Muscular back pain",
                "Spondylolisthesis-related symptoms"
            ],

            treatments: [
                "Spinal and functional assessment",
                "Individualized mobility exercises",
                "Trunk strengthening and movement control",
                "Pain management and movement education"
            ]

        },

        // HIP CONDITIONS

        hip: {

            title: "Hip Conditions",

            icon: "fa-person-walking",

            description:
                "Hip conditions may affect walking, " +
                "standing, exercise and everyday movement. " +
                "Physiotherapy aims to improve hip mobility, " +
                "muscle strength and lower-body function.",

            conditions: [
                "Hip pain and stiffness",
                "Hip osteoarthritis",
                "Hip tendinopathy",
                "Muscle strains",
                "Greater trochanteric pain"
            ],

            treatments: [
                "Hip and lower-limb assessment",
                "Progressive hip strengthening",
                "Mobility and stability exercises",
                "Walking and functional movement training"
            ]

        },

        // KNEE CONDITIONS

        knee: {

            title: "Knee Conditions",

            icon: "fa-bone",

            description:
                "Knee injuries and musculoskeletal " +
                "conditions can affect walking, climbing " +
                "stairs and participation in sports. " +
                "Rehabilitation focuses on restoring " +
                "mobility, strength and functional stability.",

            conditions: [
                "ACL injuries",
                "Meniscus injuries",
                "Patellofemoral pain",
                "Knee osteoarthritis",
                "Patellar tendinopathy",
                "Ligament sprains"
            ],

            treatments: [
                "Knee and lower-limb assessment",
                "Progressive muscle strengthening",
                "Balance and stability exercises",
                "Functional and return-to-activity training"
            ]

        },

        // ANKLE AND FOOT CONDITIONS

        ankle: {

            title: "Ankle & Foot Conditions",

            icon: "fa-shoe-prints",

            description:
                "Ankle and foot conditions can affect " +
                "balance, walking and physical activity. " +
                "Our rehabilitation approach focuses on " +
                "improving mobility, strength and " +
                "comfortable functional movement.",

            conditions: [
                "Ankle sprains",
                "Plantar fasciitis",
                "Achilles tendinopathy",
                "Ankle instability",
                "Foot pain",
                "Overuse injuries"
            ],

            treatments: [
                "Foot and ankle functional assessment",
                "Mobility and strengthening exercises",
                "Balance and proprioception training",
                "Gradual return to walking and sport"
            ]

        },

        // SPORTS INJURIES

        sports: {

            title: "Sports Injuries",

            icon: "fa-person-running",

            description:
                "Sports-related injuries can affect " +
                "athletes and active individuals at every " +
                "level. Our rehabilitation approach supports " +
                "progressive recovery and preparation " +
                "for a gradual return to physical activity.",

            conditions: [
                "Muscle strains",
                "Ligament sprains",
                "Overuse injuries",
                "Sports-related tendon injuries",
                "Recurrent sports injuries"
            ],

            treatments: [
                "Sports injury assessment",
                "Progressive strength and conditioning",
                "Sport-specific movement rehabilitation",
                "Return-to-sport preparation"
            ]

        }

    };

    // =====================================
    // GENERATE INFORMATION LIST
    // =====================================

    function updateList(listElement, items) {

        listElement.replaceChildren();

        items.forEach(function (item) {

            const listItem = document.createElement("li");

            const icon = document.createElement("i");

            icon.className = "fa-solid fa-circle-check";

            icon.setAttribute("aria-hidden", "true");

            const text = document.createElement("span");

            text.textContent = item;

            listItem.appendChild(icon);
            listItem.appendChild(text);

            listElement.appendChild(listItem);

        });

    }

    // =====================================
    // UPDATE CONDITION INFORMATION
    // =====================================

    function selectCondition(conditionKey) {

        const condition = conditionsData[conditionKey];

        if (!condition) return;

        // Update selected region buttons

        regionButtons.forEach(function (button) {

            const isActive =
                button.dataset.condition === conditionKey;

            button.classList.toggle(
                "is-active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        // Update result icon

        resultIcon.className =
            "fa-solid " + condition.icon;

        // Update heading and description

        resultTitle.textContent = condition.title;

        resultDescription.textContent =
            condition.description;

        // Update conditions list

        updateList(
            conditionsList,
            condition.conditions
        );

        // Update treatments list

        updateList(
            treatmentList,
            condition.treatments
        );

        // Restart entrance animation

        resultPanel.classList.remove("is-updating");

        void resultPanel.offsetWidth;

        resultPanel.classList.add("is-updating");

    }

    // =====================================
    // REGION BUTTON EVENTS
    // =====================================

    regionButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            if (button.classList.contains("is-active")) {
                return;
            }

            selectCondition(button.dataset.condition);

            // Scroll to information on mobile

            if (window.innerWidth <= 600) {

                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                resultPanel.scrollIntoView({

                    behavior: reducedMotion
                        ? "auto"
                        : "smooth",

                    block: "start"

                });

            }

        });

    });

    // =====================================
    // INITIAL CONDITION
    // =====================================

    selectCondition("neck");

});






// =========================================
// BOOK AN APPOINTMENT FORM
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("booking-form");

    if (!form) return;

    const phoneInput = document.getElementById("booking-phone");
    const submitButton = document.getElementById("booking-submit");
    const statusMessage = document.getElementById("booking-status");

    const successModal = document.getElementById("booking-success-modal");
    const closeButton = document.getElementById("booking-modal-close");
    const doneButton = document.getElementById("booking-modal-done");

    submitButton.disabled = false;

    // Hide previous status messages

    statusMessage.hidden = true;
    statusMessage.textContent = "";

    // =====================================
    // LEBANESE PHONE NUMBER NORMALIZATION
    // =====================================

    function normalizePhone(value) {

        let digits = value.replace(/\D/g, "");

        if (digits.startsWith("00961")) {

            digits = digits.slice(5);

        } else if (
            digits.startsWith("961") &&
            digits.length >= 10
        ) {

            digits = digits.slice(3);

        }

        if (digits.startsWith("0")) {

            digits = digits.slice(1);

        }

        return digits;

    }

    // =====================================
    // CLEAR VALIDATION ERRORS
    // =====================================

    phoneInput.addEventListener("input", function () {

        phoneInput.setCustomValidity("");

    });

    // =====================================
    // AUTOMATIC PHONE NUMBER FORMATTING
    // =====================================

    phoneInput.addEventListener("blur", function () {

        const digits = normalizePhone(phoneInput.value);

        if (digits.length === 7) {

            phoneInput.value =
                digits.slice(0, 1) + " " +
                digits.slice(1, 4) + " " +
                digits.slice(4);

        } else if (digits.length === 8) {

            phoneInput.value =
                digits.slice(0, 2) + " " +
                digits.slice(2, 5) + " " +
                digits.slice(5);

        }

    });

    // =====================================
    // RESET BOOKING FORM
    // =====================================

    function resetBookingForm() {

        // Reset all form fields

        form.reset();

        // Clear all custom validation errors

        form.querySelectorAll("input, select, textarea")
            .forEach(function (field) {

                field.setCustomValidity("");

            });

        // Clear previous status messages

        statusMessage.hidden = true;
        statusMessage.textContent = "";

        // Enable submit button

        submitButton.disabled = false;

    }

    // =====================================
    // FORM VALIDATION AND CONFIRMATION
    // =====================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        statusMessage.hidden = true;
        statusMessage.textContent = "";

        const phone = normalizePhone(phoneInput.value);

        // Validate Lebanese phone number

        if (!/^[1-9]\d{6,7}$/.test(phone)) {

            phoneInput.setCustomValidity(
                "Please enter a valid Lebanese phone number."
            );

            phoneInput.reportValidity();

            return;

        }

        // =================================
        // CONFIRMATION MESSAGE
        // =================================

        document.getElementById(
            "booking-success-title"
        ).textContent = "Form Completed Successfully!";

        document.getElementById(
            "booking-success-message"
        ).textContent =
            "Thank you for completing the appointment form.";

        // Display confirmation popup

        successModal.showModal();

    });

    // =====================================
    // CLOSE POPUP - X BUTTON
    // =====================================

    closeButton.addEventListener("click", function () {

        successModal.close();

    });

    // =====================================
    // DONE BUTTON - RESET FORM
    // =====================================

    doneButton.addEventListener("click", function () {

        // Clear all form fields

        resetBookingForm();

        // Close confirmation popup

        successModal.close();

    });

    // =====================================
    // CLOSE WHEN CLICKING OUTSIDE
    // =====================================

    successModal.addEventListener("click", function (event) {

        if (event.target === successModal) {

            const rect = successModal.getBoundingClientRect();

            if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            ) {

                successModal.close();

            }

        }

    });

    // =====================================
    // RESTORE FOCUS AFTER CLOSING
    // =====================================

    successModal.addEventListener("close", function () {

        submitButton.focus();

    });

});
