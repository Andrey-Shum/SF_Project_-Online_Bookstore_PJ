import {
    addToCart,
    getCart,
    removeFromCart,
} from './cart.js';

const PLACEHOLDER_IMAGE = 'assets/images/books/placeholder.svg';

// Обновляем состояние кнопок карточек
function updateCartButtons() {
    const cart = getCart();
    const cartIds = cart.map((book) => book.id);

    const buttons = document.querySelectorAll(
        '.book-card__button[data-book-id]',
    );

    buttons.forEach((button) => {
        const isInCart = cartIds.includes(button.dataset.bookId);

        button.textContent = isInCart
            ? 'In the cart'
            : 'Buy now';
    });
}

// Создание карточки книги
function createBookCard(book) {
    const info = book.volumeInfo || {};
    const saleInfo = book.saleInfo || {};

    const authors = info.authors
        ? info.authors.join(', ')
        : 'Unknown author';

    const title = info.title || 'Untitled';

    const description = info.description
        || 'Description is not available.';

    const image = info.imageLinks?.thumbnail
        ? info.imageLinks.thumbnail.replace('http://', 'https://')
        : PLACEHOLDER_IMAGE;

    const rating = Number(info.averageRating) || 0;
    const filledStars = Math.round(rating);

    const reviews = info.ratingsCount
        ? `${info.ratingsCount} reviews`
        : '';

    const bookPrice = saleInfo.listPrice?.amount ?? null;
    const currencyCode = saleInfo.listPrice?.currencyCode ?? null;

    const card = document.createElement('article');
    card.classList.add('book-card');

    const cover = document.createElement('div');
    cover.classList.add('book-card__cover');

    const imageWrapper = document.createElement('div');
    imageWrapper.classList.add('book-card__image');

    const img = document.createElement('img');
    img.classList.add('book-card__cover-image');
    img.src = image;
    img.alt = `Cover of ${title}`;

    img.addEventListener('error', () => {
        img.src = PLACEHOLDER_IMAGE;
    });

    imageWrapper.append(img);
    cover.append(imageWrapper);

    const infoBlock = document.createElement('div');
    infoBlock.classList.add('book-card__info');

    const authorElement = document.createElement('p');
    authorElement.classList.add('book-card__author');
    authorElement.textContent = authors;

    const titleElement = document.createElement('h2');
    titleElement.classList.add('book-card__title');
    titleElement.textContent = title;

    // Показываем рейтинг только при наличии данных
    if (rating > 0) {
        const ratingBlock = document.createElement('div');
        ratingBlock.classList.add('book-card__rating');

        const ratingElement = document.createElement('span');
        ratingElement.classList.add('book-card__rating-stars');
        ratingElement.setAttribute(
            'aria-label',
            `Rating: ${rating} out of 5`,
        );

        for (let i = 0; i < 5; i += 1) {
            const star = document.createElement('span');
            star.setAttribute('aria-hidden', 'true');

            star.classList.add(
                'book-card__star',
                i < filledStars
                    ? 'book-card__star--filled'
                    : 'book-card__star--empty',
            );

            star.textContent = '★';
            ratingElement.append(star);
        }

        ratingBlock.append(ratingElement);

        if (reviews) {
            const reviewsElement = document.createElement('span');
            reviewsElement.textContent = reviews;
            ratingBlock.append(reviewsElement);
        }

        infoBlock.append(ratingBlock);
    }

    const descriptionElement = document.createElement('p');
    descriptionElement.classList.add('book-card__description');
    descriptionElement.textContent = description;

    const button = document.createElement('button');
    button.classList.add('book-card__button');
    button.type = 'button';
    button.textContent = 'Buy now';

    if (book.id) {
        button.dataset.bookId = book.id;
    }

    button.addEventListener('click', () => {
        if (!book.id) {
            return;
        }

        const cart = getCart();
        const isInCart = cart.some((item) => item.id === book.id);

        if (isInCart) {
            removeFromCart(book.id);
        } else {
            addToCart({
                id: book.id,
                title,
                authors,
                image,
                price: bookPrice,
                currencyCode,
            });
        }

        document.dispatchEvent(new CustomEvent('cartUpdated'));
    });

    infoBlock.append(
        authorElement,
        titleElement,
        descriptionElement,
    );

    // Показываем цену только при наличии данных
    if (bookPrice !== null && currencyCode) {
        const priceElement = document.createElement('p');
        priceElement.classList.add('book-card__price');
        priceElement.textContent = `${bookPrice} ${currencyCode}`;

        infoBlock.append(priceElement);
    }

    infoBlock.append(button);

    card.append(cover, infoBlock);

    return card;
}

// Синхронизируем кнопки после изменения корзины
document.addEventListener('cartUpdated', updateCartButtons);

// Отображение списка книг
export function renderBooks(books, append = false) {
    const booksList = document.querySelector('#books-list');

    if (!booksList) {
        return;
    }

    if (!append) {
        booksList.innerHTML = '';
    }

    books.forEach((book) => {
        booksList.append(createBookCard(book));
    });

    updateCartButtons();
}
