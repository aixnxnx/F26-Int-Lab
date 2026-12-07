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