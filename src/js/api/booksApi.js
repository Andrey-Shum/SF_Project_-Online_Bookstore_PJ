const API_URL = 'https://www.googleapis.com/books/v1/volumes';

const API_KEY = process.env.BOOKS_API_KEY;

// Получение книг по категории
export async function fetchBooksByCategory(
    category,
    startIndex = 0,
    maxResults = 6,
) {
    const params = new URLSearchParams({
        q: `subject:${category}`,
        startIndex: String(startIndex),
        maxResults: String(maxResults),
        orderBy: 'relevance',
        printType: 'books',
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
