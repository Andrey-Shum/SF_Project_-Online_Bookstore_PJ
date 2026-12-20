import { getCart, removeFromCart } from './cart.js';

// Элементы корзины
const cartButton = document.querySelector('.header__action--cart');
const cartPanel = document.querySelector('.cart');
const cartOverlay = document.querySelector('.cart-overlay');
const cartCloseButton = document.querySelector('.cart__close');
const cartItems = document.querySelector('.cart__items');

// Открываем корзину
function openCart() {
    cartPanel.classList.add('cart--open');
    cartPanel.setAttribute('aria-hidden', 'false');
    cartPanel.inert = false;

    cartOverlay.hidden = false;
    cartButton.setAttribute('aria-expanded', 'true');

    cartCloseButton.focus();
}

// Закрываем корзину
function closeCart() {
    cartPanel.classList.remove('cart--open');
    cartPanel.setAttribute('aria-hidden', 'true');
    cartPanel.inert = true;

    cartOverlay.hidden = true;
    cartButton.setAttribute('aria-expanded', 'false');

    cartButton.focus();
}

// Отображаем книги в корзине
function renderCart() {
    const cart = getCart();

    cartItems.innerHTML = '';

    if (cart.length === 0) {
        const emptyMessage = document.createElement('p');

        emptyMessage.className = 'cart__empty';
        emptyMessage.textContent = 'Your cart is empty.';

        cartItems.append(emptyMessage);
        return;
    }

    cart.forEach((book) => {
        const item = document.createElement('article');
        item.className = 'cart__item';

        const image = document.createElement('img');
        image.className = 'cart__image';
        image.src = book.image || '';
        image.alt = book.title || 'Book cover';

        const info = document.createElement('div');
        info.className = 'cart__info';

        const title = document.createElement('h3');
        title.className = 'cart__book-title';
        title.textContent = book.title || 'Untitled';

        const authors = document.createElement('p');
        authors.className = 'cart__authors';
        authors.textContent = book.authors || 'Author unknown';

        info.append(title, authors);

        if (book.price !== null && book.price !== undefined
            && book.currencyCode) {
            const price = document.createElement('p');

            price.className = 'cart__price';
            price.textContent = `${book.price} ${book.currencyCode}`;

            info.append(price);
        }

        const removeButton = document.createElement('button');

        removeButton.className = 'cart__remove';
        removeButton.type = 'button';
        removeButton.textContent = 'Remove';
        removeButton.dataset.bookId = book.id;

        item.append(image, info, removeButton);
        cartItems.append(item);
    });
}

// Удаляем книгу из корзины
cartItems.addEventListener('click', (event) => {
    const removeButton = event.target.closest('.cart__remove');

    if (!removeButton) {
        return;
    }

    removeFromCart(removeButton.dataset.bookId);

    document.dispatchEvent(new CustomEvent('cartUpdated'));
});

// Обработчики открытия и закрытия
cartButton.addEventListener('click', openCart);
cartCloseButton.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Закрываем корзину клавишей Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && cartPanel.classList.contains('cart--open')) {
        closeCart();
    }
});

// Обновляем содержимое после изменения корзины
document.addEventListener('cartUpdated', renderCart);

// Первоначальное отображение
renderCart();
