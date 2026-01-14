/* ==================================================
4. Рендер категорій у DOM
================================================== */

export function renderCategories(categories, container) {
	const markup = categories
		.map(
			(category) => `
      <li>
        <button class="category-btn" data-category="${category}">
          ${category}
        </button>
      </li>
    `
		)
		.join("");

	container.innerHTML = markup;
}

/*
Пояснення:
- Функція займається ТІЛЬКИ HTML
- Ніякої логіки фільтрації тут немає
*/
