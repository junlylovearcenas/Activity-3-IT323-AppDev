let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
let slideInterval = null;

function showSlide(n) {
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function changeSlide(direction) {
    if (!slides.length) return;
    if (slideInterval) clearInterval(slideInterval);
    showSlide(currentSlide + direction);
    slideInterval = setInterval(nextSlide, 5000);
}

// Ensure autoplay starts after initial parse (script is loaded with `defer`)
if (slides.length > 1) {
    slideInterval = setInterval(nextSlide, 5000);
}

// Make sure inline handlers can access it even in stricter environments
window.changeSlide = changeSlide;