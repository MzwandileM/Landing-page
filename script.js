const toggle = document.querySelector('.toggle');
const navLinks = document.querySelector('.nav_links');

toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a nav link is tapped (mobile)
document.querySelectorAll('.nav_links a').forEach(link => {
    link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

/* =========================
   SCROLL ANIMATIONS
========================= */

const animatedElements = document.querySelectorAll(
    '.scroll-fade-up, ' +
    '.scroll-left, ' +
    '.scroll-right, ' +
    '.scroll-scale, ' +
    '.scroll-fade, ' +
    '.scroll-stagger'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('show');

        // Stagger children
        if (entry.target.classList.contains('scroll-stagger')) {
            [...entry.target.children].forEach((child, index) => {
                child.style.transitionDelay = `${index * 100}ms`;
                child.classList.add('show');
            });

            // Once revealed, drop the animation classes so hover effects work without delay
            setTimeout(() => {
                [...entry.target.children].forEach(child => {
                    child.style.transitionDelay = '';
                    child.classList.remove('show');
                });
                entry.target.classList.remove('scroll-stagger', 'show');
            }, entry.target.children.length * 100 + 800);
        }

        observer.unobserve(entry.target);
    });
}, {
    threshold: 0.15
});

animatedElements.forEach(element => {
    observer.observe(element);
});
/* =========================
   IMPROVEMENTS
========================= */

const navbar = document.querySelector('.navbar');
const toTop = document.querySelector('.to_top');

const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
    toTop.classList.toggle('visible', window.scrollY > 600);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

// Keep the menu button's label in step, and close the menu with Escape
const syncToggle = () => {
    const open = toggle.classList.contains('active');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
new MutationObserver(syncToggle).observe(toggle, { attributes: true, attributeFilter: ['class'] });

document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    toggle.classList.remove('active');
    navLinks.classList.remove('active');
});

// Highlight the section being read
const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.nav_links a').forEach(link => {
            link.classList.toggle('current', link.hash === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section').forEach(section => sectionObserver.observe(section));

// Make the main buttons go somewhere
[
    ['.contact_btn button', '#cta'],
    ['.start_project', '#pricing'],
    ['.our_work', '#testimonials'],
    ['.stats_card button', '#testimonials'],
    ['.get_started', '#cta'],
    ['.project', '#pricing'],
    ['.call', '#footer'],
].forEach(([selector, target]) => {
    document.querySelectorAll(selector).forEach(button => {
        button.addEventListener('click', () => document.querySelector(target).scrollIntoView());
    });
});

// Empty links should not reload the page
document.querySelectorAll('a[href=""]').forEach(link => {
    link.addEventListener('click', event => event.preventDefault());
});

// Demo form: validate, but be clear that nothing is sent
const emailForm = document.querySelector('.email_form');
emailForm.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('.form_note').textContent =
        'This is a demo, so your email was not sent or saved.';
    emailForm.reset();
});
