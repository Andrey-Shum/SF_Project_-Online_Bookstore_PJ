import '../scss/style.scss';
import { fetchBooksByCategory } from './api/booksApi.js';
import { renderBooks } from './components/bookCards.js';
import { getCartCount } from './components/cart.js';
import './components/cartView.js';

console.log('Bookshop: приложение запущено');

// ========================================
// Счётчик корзины
// ========================================

const cartCountElement = document.querySelector(
    '.header__cart-count',
);

// Обновляем количество книг в корзине
function updateCartCount() {
    if (!cartCountElement) {
        return;
    }

    const count = getCartCount();

    cartCountElement.textContent = count;
    cartCountElement.hidden = count === 0;
}

// Обновляем счётчик после добавления книги
document.addEventListener('cartUpdated', updateCartCount);

// Первоначальное обновление счётчика
updateCartCount();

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

const loadMoreButton = document.querySelector(
    '.catalog__button',
);

const BOOKS_PER_PAGE = 6;

let currentBooks = [];
let currentCategory = 'Architecture';
let currentStartIndex = 0;
let totalBooks = 0;
let isLoading = false;
let pendingCategory = null;

// Загружаем книги выбранной категории
async function loadBooks(
    category,
    startIndex = 0,
    append = false,
) {
    if (isLoading) {
        return;
    }

    isLoading = true;

    if (loadMoreButton) {
        loadMoreButton.disabled = true;
    }

    try {
        const result = await fetchBooksByCategory(
            category,
            startIndex,
            BOOKS_PER_PAGE,
        );

        // Проверяем, что категория не изменилась
        if (category !== currentCategory) {
            return;
        }

        totalBooks = result.totalItems;

        // Проверяем книги, которые уже отображаются
        const existingIds = new Set(
            append ? currentBooks.map((book) => book.id) : [],
        );

        // Оставляем только новые книги
        const newBooks = result.items.filter((book) => {
            if (!book.id) {
                return true;
            }

            if (existingIds.has(book.id)) {
                return false;
            }

            existingIds.add(book.id);
            return true;
        });

        if (append) {
            currentBooks = [
                ...currentBooks,
                ...newBooks,
            ];
        } else {
            currentBooks = newBooks;
        }

        renderBooks(newBooks, append);

        currentStartIndex = startIndex + result.items.length;

        // Скрываем кнопку, если больше книг нет
        if (loadMoreButton) {
            loadMoreButton.hidden = (
                result.items.length < BOOKS_PER_PAGE
                || currentStartIndex >= totalBooks
            );
        }

        console.log(
            `Категория: ${category}. Загружено книг: ${currentBooks.length}`,
        );
    } catch (error) {
        console.error(
            'Не удалось загрузить книги:',
            error.message,
        );
    } finally {
        isLoading = false;

        if (loadMoreButton) {
            loadMoreButton.disabled = false;
        }

        // Загружаем последнюю выбранную категорию
        if (pendingCategory !== null) {
            const categoryToLoad = pendingCategory;
            pendingCategory = null;

            loadBooks(categoryToLoad);
        }
    }
}

// Обработка выбора категории
categoryLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        currentCategory = link.dataset.category;
        currentStartIndex = 0;
        currentBooks = [];
        totalBooks = 0;

        categoryLinks.forEach((item) => {
            item.classList.remove('categories__link--active');
        });

        link.classList.add('categories__link--active');

        if (isLoading) {
            pendingCategory = currentCategory;
            return;
        }

        pendingCategory = null;
        loadBooks(currentCategory);
    });
});

// Загрузка следующих шести книг
if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
        loadBooks(currentCategory, currentStartIndex, true);
    });
}

// Первоначальная загрузка
loadBooks(currentCategory);
