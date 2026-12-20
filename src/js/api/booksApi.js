const API_URL = 'https://www.googleapis.com/books/v1/volumes';

const API_KEY = process.env.BOOKS_API_KEY;

// Соответствие категорий сайта категориям Google Books
const CATEGORY_SUBJECTS = {
    'Art & Fashion': 'Art',
    Biography: 'Biography & Autobiography',
    'Food & Drink': 'Cooking',
    'Health & Wellbeing': 'Health & Fitness',
    'History & Politics': 'History',
    'Travel & Maps': 'Travel',
};

// Получение книг по категории
export async function fetchBooksByCategory(
    category,
    startIndex = 0,
    maxResults = 6,
) {
    const subject = CATEGORY_SUBJECTS[category] || category;

    const params = new URLSearchParams({
        q: `subject:${subject}`,
        startIndex: String(startIndex),
        maxResults: String(maxResults),
        orderBy: 'relevance',
        printType: 'books',
        langRestrict: 'en',
    });

    if (API_KEY) {
        params.set('key', API_KEY);
    }

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
        throw new Error(
            `Ошибка Google Books API: ${response.status}`,
        );
    }

    const data = await response.json();

    return {
        items: data.items || [],
        totalItems: data.totalItems || 0,
    };
}
