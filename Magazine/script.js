const wrapper = document.getElementById('smooth-wrapper');
const content = document.getElementById('smooth-content');

let currentY = 0;
let targetY = 0;
const ease = 0.055;

function setBodyHeight() {
    document.body.style.height = `${content.getBoundingClientRect().height}px`;
}

function animateScroll() {
    targetY = window.scrollY;
    currentY += (targetY - currentY) * ease;

    if (Math.abs(targetY - currentY) < 0.05) {
        currentY = targetY;
    }

    content.style.transform = `translate3d(0, ${-currentY}px, 0)`;
    requestAnimationFrame(animateScroll);
}

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced && wrapper && content) {
    setBodyHeight();
    window.addEventListener('resize', setBodyHeight);
    new ResizeObserver(setBodyHeight).observe(content);
    requestAnimationFrame(animateScroll);
}

const audreyQuoteTarget = document.getElementById("audrey");

    if (audreyQuoteTarget && "IntersectionObserver" in window) {
        const quoteObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    document.body.classList.toggle("audrey-white", entry.isIntersecting);
                });
            },
            {
                rootMargin: "-30% 0px -30% 0px",
                threshold: 0
            }
        );

        quoteObserver.observe(audreyQuoteTarget);
    }

    const audreyEl = document.getElementById("audrey");
let isNearAudrey = false;

if (audreyEl && "IntersectionObserver" in window) {
    const slowZoneObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                isNearAudrey = entry.isIntersecting;
            });
        },
        {
            rootMargin: "-20% 0px -20% 0px",
            threshold: 0
        }
    );
    slowZoneObserver.observe(audreyEl);
}