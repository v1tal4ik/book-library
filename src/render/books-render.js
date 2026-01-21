/* ==================================================
5. Динамічне формування інтерфейсу
================================================== */

import { isFavorite } from "../service/favorites-storage";

export function renderBooks(books, container, hideModalBtn = true) {
	const markup = books
		.map(
			(book) =>
				`
        <li class="book-card ${isFavorite(book.id) ? "favorite" : ""}">
          <h3>${book.title}</h3>
          <p>${book.body}</p>
          <p>${book.category}</p>
		  ${hideModalBtn ? "" : `<button class='open-details-btn' data-id=${book.id}>Open details</button>`}
		  
        </li>
      `,
		)
		.join("");

	container.innerHTML = markup;
}

/*
Пояснення:
- Дані → HTML
- Ніяких fetch або axios тут немає
- Функція займається ТІЛЬКИ відображенням
- Індикатор favorite (border) відображає книги вже додані у Favorites
*/
