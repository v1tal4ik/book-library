const STROAGE_KEY = "favorite-books";

export function getFavorites() {
	const data = JSON.parse(localStorage.getItem(STROAGE_KEY)) ?? [];
	return data;
}

export function isFavorite(id) {
	const data = getFavorites();
	const isFavorite = data.some((item) => item.id === id);
	return isFavorite;
}

export function addToFavorites(book) {
	const favorites = getFavorites();
	const newFavorites = JSON.stringify([...favorites, book]);
	localStorage.setItem(STROAGE_KEY, newFavorites);
}

export function removeFromFavorites(id) {
	const data = getFavorites();
	const newFavorites = JSON.stringify(data.filter((item) => item.id !== id));
	localStorage.setItem(STROAGE_KEY, newFavorites);
}

/*
Пояснення:
- STORAGE_KEY — єдине джерело правди
- JSON.parse / stringify — обовʼязкові
- Уся логіка ізольована в одному файлі
*/
