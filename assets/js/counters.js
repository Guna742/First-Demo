/**
 * Animated Counter — triggers when metric cards enter viewport.
 * Uses same IntersectionObserver pattern as animations.js.
 */
document.addEventListener('DOMContentLoaded', () => {
    initCounters();
});

function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                entry.target.dataset.counted = 'true';
                animateCounter(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(el => observer.observe(el));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.counter, 10);
    const duration = 2000; // ms
    const start = performance.now();

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);
        const current = Math.round(easedProgress * target);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}
