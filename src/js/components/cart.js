// Корзина покупок
const CART_STORAGE_KEY = 'bookshop-cart';

// Получаем корзину из LocalStorage
export function getCart() {
    try {
        const cart = localStorage.getItem(CART_STORAGE_KEY);
        return cart ? JSON.parse(cart) : [];
    } catch (error) {
        console.error('Не удалось загрузить корзину:', error);
        return [];
    }
}

// Сохраняем корзину в LocalStorage
function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// Добавляем книгу в корзину
export function addToCart(book) {
    if (!book || !book.id) {
        return getCart();
    }

    const cart = getCart();
    const existingBook = cart.find((item) => item.id === book.id);

    if (existingBook) {
        existingBook.quantity += 1;
    } else {
        cart.push({
            ...book,
            quantity: 1,
        });
    }

    saveCart(cart);
    return cart;
}

// Удаляем книгу из корзины
export function removeFromCart(bookId) {
    const cart = getCart();
    const updatedCart = cart.filter((item) => item.id !== bookId);

    saveCart(updatedCart);
    return updatedCart;
}

// Изменяем количество книг
export function updateCartQuantity(bookId, quantity) {
    const cart = getCart();
    const book = cart.find((item) => item.id === bookId);

    if (!book) {
        return cart;
    }

    if (quantity <= 0) {
        return removeFromCart(bookId);
    }

    book.quantity = quantity;
    saveCart(cart);

    return cart;
}

// Получаем общее количество книг
export function getCartCount() {
    return getCart().reduce(
        (total, book) => total + book.quantity,
        0,
    );
}

// Получаем общую стоимость корзины
export function getCartTotal() {
    return getCart().reduce(
        (total, book) => total + (Number(book.price) || 0) * book.quantity,
        0,
    );
}
