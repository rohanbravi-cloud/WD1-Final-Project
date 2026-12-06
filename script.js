const $ = id => document.getElementById(id);

const heroImage = document.querySelector(".hero-image img");
function hideBrokenImage() { heroImage.hidden = true; }
heroImage.addEventListener("error", hideBrokenImage);
if (heroImage.complete && !heroImage.naturalWidth) hideBrokenImage();

const services = [
    ["✚", "General Dentistry", "Routine dental examinations, fillings and preventive oral healthcare.",
        ["Routine dental check-ups", "Tooth-coloured fillings", "Preventive oral care", "Cavity assessment and treatment"]],
    ["✧", "Dental Implants", "Consultations and treatment options for replacing missing teeth.",
        ["Single tooth replacement", "Multiple tooth replacement", "Implant suitability assessment", "Implant-supported restorations"]],
    ["✦", "Cosmetic Dentistry", "Teeth whitening and aesthetic treatments to enhance your smile.",
        ["Professional teeth whitening", "Dental veneers", "Smile assessment", "Cosmetic dental bonding"]],
    ["◎", "Root Canal Treatment", "Endodontic care for damaged or infected teeth.",
        ["Assessment of infected teeth", "Root canal treatment", "Natural tooth preservation", "Post-treatment restoration"]],
    ["▦", "Braces & Aligners", "Orthodontic treatment options for improving dental alignment.",
        ["Traditional metal braces", "Ceramic braces", "Clear aligners", "Bite and alignment assessment"]],
    ["☀", "Children's Dentistry", "Dental examinations and oral healthcare for children.",
        ["Pediatric dental check-ups", "Preventive dental treatments", "Cavity assessment", "Oral hygiene guidance"]],
    ["◇", "Crowns & Bridges", "Restorative solutions for damaged or missing teeth.",
        ["Dental crowns", "Dental bridges", "Damaged tooth restoration", "Missing tooth replacement"]],
    ["≈", "Teeth Cleaning", "Professional scaling and polishing to support oral hygiene.",
        ["Professional dental scaling", "Teeth polishing", "Plaque and tartar removal", "Oral hygiene guidance"]],
    ["⊕", "Oral Surgery", "Dental extractions and other oral surgical procedures.",
        ["Tooth extractions", "Wisdom tooth assessment", "Minor oral surgical procedures", "Oral surgery consultations"]]
];

$("servicesGrid").innerHTML = services.map(([icon, title, description, treatments], i) => `
    <article class="service-card">
        <div class="service-icon" aria-hidden="true">${icon}</div>
        <h3>${title}</h3>
        <p>${description}</p>
        <div class="service-details" id="serviceDetails${i}" inert>
            <div class="service-details-inner">
                <h4>Treatment Information</h4>
                <ul>${treatments.map(t => `<li>${t}</li>`).join("")}</ul>
                <a href="#contact" class="service-enquiry">Enquire about treatment →</a>
            </div>
        </div>
        <button class="service-toggle" aria-expanded="false" aria-controls="serviceDetails${i}">
            <span>Learn More</span>
            <span class="toggle-icon" aria-hidden="true">+</span>
        </button>
    </article>
`).join("");

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {
    card.querySelector(".service-toggle").onclick = () => {
        const isOpen = !card.classList.contains("expanded");
        serviceCards.forEach(item => {
            const open = item === card && isOpen, button = item.querySelector(".service-toggle");
            item.classList.toggle("expanded", open);
            item.querySelector(".service-details").inert = !open;
            button.setAttribute("aria-expanded", open);
            button.firstElementChild.textContent = open ? "Show Less" : "Learn More";
        });
    };
});

const doctors = [
    ["doc1.png", "Dr. Bryan D Menezes", "Chief Dental Surgeon & Dental Implantologist",
        "Founder of Smile Isle Dental Care since 2011 and a fellow of the International Congress of Oral Implantologists. Specialises in implantology and evidence-based dentistry."],
    ["doc3.webp", "Dr. Sunaina S Pamnani", "Pediatric Dentist",
        "Specialises in preventive pediatric dentistry and pediatric sedation dentistry, creating comfortable and positive dental experiences for children."],
    ["doc2.webp", "Dr. Saurabh Pillai", "Oral & Maxillofacial Surgeon",
        "Specialises in oral and maxillofacial surgery with advanced fellowship training in oral oncology and a patient-centred approach."],
    ["doc5.webp", "Dr. Shreya Naik", "Orthodontist & Invisalign Consultant",
        "Specialises in teeth alignment and personalised orthodontic treatments, helping patients achieve healthy and confident smiles."],
    ["doc6.webp", "Dr. Mudit Kumar", "Periodontist & Laser Specialist",
        "Specialises in gum disease treatment, laser dentistry, gum aesthetics and minimally invasive periodontal procedures."],
    ["doc4.webp", "Dr. Shahnaz Parvin", "Associate General Dentist",
        "Provides comprehensive preventive, restorative and cosmetic dental care with a gentle, compassionate and evidence-based approach."]
];

$("teamGrid").innerHTML = doctors.map(([image, name, role, description]) => `
    <article class="team-card">
        <div class="team-image"><img src="image/${image}" alt="${name}" loading="lazy"></div>
        <div class="team-info">
            <h3>${name}</h3>
            <h4>${role}</h4>
            <p>${description}</p>
        </div>
    </article>
`).join("");

const menuToggle = $("menuToggle"), navLinks = $("navLinks");

function toggleMenu(open) {
    navLinks.classList.toggle("active", open);
    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", open);
}

menuToggle.onclick = () => toggleMenu(!navLinks.classList.contains("active"));
navLinks.querySelectorAll("a").forEach(link => {
    link.onclick = () => toggleMenu(false);
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
        toggleMenu(false);
        menuToggle.focus();
    }
});

document.addEventListener("click", e => {
    if (!e.target.closest("header")) toggleMenu(false);
});

function updateHeaderSpacing() {
    document.documentElement.style.scrollPaddingTop = `${document.querySelector("header").offsetHeight + 15}px`;
}

window.addEventListener("resize", () => {
    if (window.innerWidth > 1000) toggleMenu(false);
    updateHeaderSpacing();
});

updateHeaderSpacing();

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                target.classList.add("visible");
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".service-card, .about-grid, .team-card, .contact-grid").forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

const reviews = [
    ["jayaswi salian", `Had a great experience at Smile Isle with Dr. Bryan. He explained everything clearly, made the treatment comfortable, and answered all my questions in detail. The clinic is clean, well-maintained, and has advanced equipment, which made the whole procedure stress-free and almost pain-free. Highly recommend!`],
    ["Shivayogi Mysore Mutt", `I have been to Smile Isle Dental Care for my wife's treatment. The staff is extremely helpful and patient with us. The general staff took very good care of us right from the start. Dr. Bryan and Dr. Shahnaz treated my wife. They were very patient throughout the treatment, explained every step of the procedure in detail. My wife was very much comfortable throughout the treatment. I recommend this clinic for your dental treatments.`],
    ["Ajit Thayil", `Dr.Brayan was so informative, and extraction of both my wisdom tooth wasn't difficult and didn't have much pain, just followed the Dr Brayan's instructions and it healed in a week. I highly recommend visiting him for any dental issues.`],
    ["Ramya Krishnan", `Taking my daughter to dentist was a dreaded task. So after a lot of research we found Smile Isle and it couldn’t have gotten better. Dr Sunaina is absolutely the best. She ensures that the child and the parent are comfortable and well informed. My child is keen to visit again now! Thank you Smile Isle!`],
    ["UdayaKanth SG", `It was fabulous experience as I visited for an RCT treatment. Everything was smooth and painless process handled by the entire team.`],
    ["Libin George", `I recently had a root canal treatment with Dr. Aswathy at this dental clinic, and my experience was excellent. Dr. Aswathy was very professional, caring, and thorough throughout the entire process. She explained everything clearly, made me feel comfortable, and the treatment went smoothly. I’m really happy with the outcome and highly recommend her for anyone needing dental care!`],
    ["tanoj tks", `Dr.Bryan has been very friendly and the way he treated my 9years old brother was great. Making sure that he is not scared. Overall a lovely experience as always whenever I visit smile isle ☺️ clinic. Be it for my brother or for my Mother.`]
];

const track = $("reviewTrack"), viewport = $("reviewWindow"), dots = $("reviewDots");
let current = 0, touchStart = 0;

track.innerHTML = reviews.map(([name, text]) => `
    <article class="review-card">
        <h3>${name}</h3>
        <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p class="review-text">${text}</p>
    </article>
`).join("");

dots.innerHTML = reviews.map((_, i) => `
    <button class="review-dot" aria-label="Show review ${i + 1}"></button>
`).join("");

const cards = [...track.children], indicators = [...dots.children];

function showReview(index) {
    current = (index + reviews.length) % reviews.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    indicators.forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
        dot.setAttribute("aria-current", i === current);
        cards[i].setAttribute("aria-hidden", i !== current);
    });
}

indicators.forEach((dot, i) => dot.onclick = () => showReview(i));
$("nextReview").onclick = () => showReview(current + 1);
$("prevReview").onclick = () => showReview(current - 1);

viewport.addEventListener("touchstart", e => {
    touchStart = e.changedTouches[0].screenX;
}, { passive: true });

viewport.addEventListener("touchend", e => {
    const distance = touchStart - e.changedTouches[0].screenX;
    if (Math.abs(distance) > 50) showReview(current + Math.sign(distance));
}, { passive: true });

showReview(0);

const clinicClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata", weekday: "short",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});

function updateClinicStatus() {
    const parts = Object.fromEntries(clinicClock.formatToParts(new Date()).map(p => [p.type, p.value]));
    const day = parts.weekday, time = Number(parts.hour) * 60 + Number(parts.minute);
    const opening = 600, closing = day === "Sat" ? 1080 : 1200;
    const open = day !== "Sun" && time >= opening && time < closing;
    const status = open ? "Open now" : "Closed now";

    const message = open
        ? `· Closes at ${day === "Sat" ? 6 : 8} PM`
        : day === "Sun" ? "· Opens Monday at 10 AM"
        : time < opening ? "· Opens today at 10 AM"
        : day === "Sat" ? "· Opens Monday at 10 AM"
        : "· Opens tomorrow at 10 AM";

    $("clinicStatus").className = `clinic-status ${open ? "open" : "closed"}`;
    if ($("statusText").textContent !== status) $("statusText").textContent = status;
    if ($("statusTime").textContent !== message) $("statusTime").textContent = message;
}

updateClinicStatus();
setInterval(updateClinicStatus, 1000);

const socials = [
    ["LinkedIn", "linkedin", "https://www.linkedin.com/company/smile-isle-dental-care",
        '<i class="fa-brands fa-linkedin-in" aria-hidden="true"></i>'],
    ["Instagram", "instagram", "https://www.instagram.com/dr.bryan.menezes/",
        '<i class="fa-brands fa-instagram" aria-hidden="true"></i>'],
    ["Practo", "practo", "https://www.practo.com/bangalore/clinic/smile-isle-dental-care-rmv-2nd-stage-1",
        '<span class="social-wordmark">P</span>'],
    ["Justdial", "justdial", "https://justdial.com/dt-15DDUZVR",
        '<span class="social-wordmark">JD</span>'],
    ["Facebook", "facebook", "https://www.facebook.com/SmileIsleDentalCare",
        '<i class="fa-brands fa-facebook-f" aria-hidden="true"></i>']
];

const socialHTML = socials.map(([name, brand, url, icon]) => `
    <a href="${url}" class="${brand}" target="_blank" rel="noopener noreferrer" aria-label="${name}" title="${name}">
        ${icon}
    </a>
`).join("");

document.querySelectorAll(".social-links").forEach(element => {
    element.innerHTML = socialHTML;
});

$("year").textContent = new Date().getFullYear();
if (document.fonts) document.fonts.ready.then(updateHeaderSpacing);