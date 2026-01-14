/* ==================================================
5. Динамічне формування інтерфейсу
================================================== */

export function renderBooks(books, container) {
	const markup = books
		.map(
			(book) =>
				`
        <li class="book-card">
          <h3>${book.title}</h3>
          <p>${book.body}</p>
          <p>${book.category}</p>
        </li>
      `
		)
		.join("");

	container.innerHTML = markup;
}

/*
Пояснення:
- Дані → HTML
- Ніяких fetch або axios тут немає
- Функція займається ТІЛЬКИ відображенням
*/
