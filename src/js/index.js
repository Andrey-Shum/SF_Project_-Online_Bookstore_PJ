import '../scss/style.scss';

console.log('Bookshop: приложение запущено');

// ========================================
// Рекламный слайдер
// ========================================

const slides = document.querySelectorAll('.slider__slide');
const dots = document.querySelectorAll('.slider__dot');

let currentSlide = 0;
let sliderTimer;

// Показываем выбранный слайд
function showSlide(index) {
    if (index === currentSlide) {
        return;
    }

    // Скрываем текущий слайд
    slides[currentSlide].classList.remove('slider__slide--active');
    dots[currentSlide].classList.remove('slider__dot--active');
    dots[currentSlide].removeAttribute('aria-current');

    // Выбираем новый слайд с зацикливанием
    currentSlide = (index + slides.length) % slides.length;

    // Показываем новый слайд
    slides[currentSlide].classList.add('slider__slide--active');
    dots[currentSlide].classList.add('slider__dot--active');
    dots[currentSlide].setAttribute('aria-current', 'true');
}

// Автоматическое переключение слайдов
function startAutoSlide() {
    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {
        showSlide((currentSlide + 1) % slides.length);
    }, 5000);
}

// Переключение слайдов по точкам
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);

        // Перезапускаем таймер после ручного переключения
        startAutoSlide();
    });
});

// Запускаем автоматическое переключение
if (slides.length > 1 && slides.length === dots.length) {
    startAutoSlide();
}
