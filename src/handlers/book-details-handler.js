import { openModal } from "./modal-handler";
import { initFavoriteButton } from "./favorites-handler";
import { isFavorite } from "../service/favorites-storage";

export function initBookDetailsHandler(books) {
	document.addEventListener("click", (event) => {
		if (!event.target.classList.contains("open-details-btn")) return;

		const bookId = Number(event.target.dataset.id);
		const book = books.find((item) => item.id === bookId);

		if (!book) return;
		const favorite = isFavorite(book.id);

		const markup = `
            <h2>${book.title}</h2>
            <p>${book.body}</p>
			<button class='favorite-btn' data-id=${book.id}>
			${favorite ? "Remove from favorites" : "Add to favorites"}
			</button>
        `;

		openModal(markup);
		initFavoriteButton(book);
	});
}

/*
Пояснення:
- Кнопка змінює текст залежно від стану
- Використовується лише локальний стан + localStorage
- Модалка не робить fetch
*/
