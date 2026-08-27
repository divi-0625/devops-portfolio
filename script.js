const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navLinks.forEach((link) => {
                    const href = link.getAttribute('href');

                    if (href === `#${entry.target.id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    },
    { threshold: 0.55 }
);

sections.forEach((section) => observer.observe(section));


const revealTargets = document.querySelectorAll(
    'main > section, .hero-content, .section-heading, .about-content, .skill-card, .project-card, .timeline-item, .contact-card, .contact-form, .contact-text'
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealTargets.forEach((target, index) => {
    target.classList.add('reveal');
    target.style.transitionDelay = `${Math.min(index * 70, 220)}ms`;
    revealObserver.observe(target);
});


// Contact form submission
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    try {
        const response = await fetch("/api/contact", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message);
            contactForm.reset();
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error('Error:', error);
        alert('Unable to send message.');
    }
});