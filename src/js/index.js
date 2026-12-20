import '../scss/style.scss';
import { fetchBooksByCategory } from './api/booksApi.js';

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

// ========================================
// Google Books API и категории
// ========================================

const categoryLinks = document.querySelectorAll(
    '.categories__link',
);

let currentBooks = [];

// Загружаем книги выбранной категории
async function loadBooks(category) {
    try {
        const result = await fetchBooksByCategory(category);

        currentBooks = result.items;

        console.log(
            `Категория: ${category}. Загружено книг: ${currentBooks.length}`,
        );
    } catch (error) {
        console.error(
            'Не удалось загрузить книги:',
            error.message,
        );
    }
}

// Обработка выбора категории
categoryLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        // Убираем активный класс у всех категорий
        categoryLinks.forEach((item) => {
            item.classList.remove('categories__link--active');
        });

        // Активируем выбранную категорию
        link.classList.add('categories__link--active');

        // Загружаем книги выбранной категории
        loadBooks(link.dataset.category);
    });
});

// Загружаем первую категорию при открытии страницы
loadBooks('Architecture');
