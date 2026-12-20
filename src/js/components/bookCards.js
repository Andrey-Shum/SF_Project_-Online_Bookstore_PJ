// Создание карточки книги
function createBookCard(book) {
    const info = book.volumeInfo || {};
    const saleInfo = book.saleInfo || {};

    const authors = info.authors
        ? info.authors.join(', ')
        : 'Unknown author';

    const title = info.title || 'Untitled';

    const description = info.description
        ? `${info.description.slice(0, 150)}...`
        : 'Description is not available.';

    const image = info.imageLinks?.thumbnail || '';

    const rating = info.averageRating
        ? '★'.repeat(Math.round(info.averageRating))
        : 'No rating';

    const reviews = info.ratingsCount
        ? `${info.ratingsCount} reviews`
        : '';

    const price = saleInfo.listPrice
        ? `${saleInfo.listPrice.amount} ${saleInfo.listPrice.currencyCode}`
        : 'Price unavailable';

    const card = document.createElement('article');
    card.classList.add('book-card');

    const cover = document.createElement('div');
    cover.classList.add('book-card__cover');

    if (image) {
        const imageWrapper = document.createElement('div');
        imageWrapper.classList.add('book-card__image');

        const img = document.createElement('img');
        img.src = image.replace('http://', 'https://');
        img.alt = `Cover of ${title}`;

        imageWrapper.append(img);
        cover.append(imageWrapper);
    } else {
        cover.textContent = 'Cover unavailable';
    }

    const infoBlock = document.createElement('div');
    infoBlock.classList.add('book-card__info');

    const authorElement = document.createElement('p');
    authorElement.classList.add('book-card__author');
    authorElement.textContent = authors;

    const titleElement = document.createElement('h2');
    titleElement.classList.add('book-card__title');
    titleElement.textContent = title;

    const ratingBlock = document.createElement('div');
    ratingBlock.classList.add('book-card__rating');

    const ratingElement = document.createElement('span');
    ratingElement.textContent = rating;

    const reviewsElement = document.createElement('span');
    reviewsElement.textContent = reviews;

    ratingBlock.append(ratingElement, reviewsElement);

    const descriptionElement = document.createElement('p');
    descriptionElement.classList.add('book-card__description');
    descriptionElement.textContent = description;

    const priceElement = document.createElement('p');
    priceElement.classList.add('book-card__price');
    priceElement.textContent = price;

    const button = document.createElement('button');
    button.classList.add('book-card__button');
    button.type = 'button';
    button.textContent = 'Buy now';

    infoBlock.append(
        authorElement,
        titleElement,
        ratingBlock,
        descriptionElement,
        priceElement,
        button,
    );

    card.append(cover, infoBlock);

    return card;
}

// Отображение списка книг
export function renderBooks(books, append = false) {
    const booksList = document.querySelector('#books-list');

    if (!booksList) {
        return;
    }

    // Очищаем список, если загружаем новую категорию
    if (!append) {
        booksList.innerHTML = '';
    }

    // Добавляем карточки книг
    books.forEach((book) => {
        booksList.append(createBookCard(book));
    });
}
