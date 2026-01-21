import { addToFavorites, isFavorite, removeFromFavorites } from "../service/favorites-storage";

export function initFavoriteButton(book) {
	const btn = document.querySelector(".favorite-btn");
	if (!btn) return;

	btn.addEventListener("click", () => {
		const favorite = isFavorite(book.id);
		if (favorite) {
			removeFromFavorites(book.id);
		} else {
			addToFavorites(book);
		}
		// Сигналізуємо всім сторінкам про оновлення
		document.dispatchEvent(new Event("favorites-updated"));
	});
}

/*
Пояснення:
- кнопка працює без fetch
- стан береться з localStorage
- UI оновлюється миттєво
*/
