// Contact form handler (demo only)
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const msg = document.getElementById('formMessage');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            msg.textContent = "Thank you! Your message has been sent (demo only).";
            form.reset();
        });
    }
});
