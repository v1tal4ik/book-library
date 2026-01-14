export const homeState = {
	books: [], // Масив всіх книг після normalizeBooks
	activeCategory: "All", // Початкова категорія — "All"
};

/*
Пояснення:
- homeState зберігає всю необхідну інформацію
- Коли користувач клікає на категорію, ми змінюємо тільки activeCategory
- books завантажуються один раз з сервера
*/
