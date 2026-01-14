/* ==================================================
2. Додавання категорії до книги
================================================== */

export function normalizeBooks(books) {
	return books.map((book) => {
		let category = "Fiction";

		if (book.id % 3 === 0) category = "Science";
		if (book.id % 3 === 2) category = "History";
		return {
			...book,
			category,
		};
	});
}

/*
Пояснення:
- Ми НЕ змінюємо API
- Ми нормалізуємо дані після отримання
- Усі книги тепер мають поле category
*/
