/* ==================================================
3. Формування списку категорій
================================================== */

export function getCategories(books) {
	const categories = books.map((books) => books.category);
	const uniqieCategories = [...new Set(categories)];

	return ["All", ...uniqieCategories];
}

/*
Пояснення:
- map → дістаємо категорії
- Set → прибираємо дублікати
- "All" додаємо вручну (UI-логіка)
*/
