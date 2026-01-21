/* ==================================================
5. Обробка кліку по категорії (initCategoriesHandler)
================================================== */

/*
Функція initCategoriesHandler:

1. Приймає контейнер категорій і контейнер книг
2. Підключає один обробник на container (event delegation)
3. Дістає кнопку, на яку клікнув користувач
4. Зчитує категорію через data-attribute
5. Оновлює state.activeCategory
6. Викликає filterBooks, передаючи books і activeCategory
7. Викликає renderBooks для перерендеру DOM

Переваги:
- Не додаємо обробник на кожну кнопку окремо
- Мінімум логіки в HTML
- UI завжди відповідає state
*/

import { homeState } from "../state/home-state";
import { filterBooks } from "../service/filter-books";
import { renderBooks } from "../render/books-render";

export function initCategoriesHandler(categoriesContainer, booksContainer) {
	categoriesContainer.addEventListener("click", (event) => {
		// closest знаходить найближчий елемент з класом category-btn
		const btn = event.target.closest(".category-btn");
		if (!btn) return; // Якщо клікнули не на кнопку — нічого не робимо

		// Зчитуємо категорію
		const category = btn.dataset.category;

		// Оновлюємо state
		homeState.activeCategory = category;

		// Фільтруємо книги локально
		const filteredBooks = filterBooks(homeState.books, category);

		// Перерендерюємо DOM
		renderBooks(filteredBooks, booksContainer, false);
	});
}
