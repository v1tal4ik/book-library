// Головна ідея: завантажуємо HTML-фрагмент і вставляємо його у відповідний контейнер.

import { fetchBooks } from "./api/books-api";

import { homeState } from "./state/home-state";

import { showError } from "./service/notification";
import { normalizeBooks } from "./service/normalize-books";
import { getCategories } from "./service/get-categories";

import { renderBooks } from "./render/books-render";
import { renderCategories } from "./render/categories-render";

import { initModal } from "./handlers/modal-handler";

import { initBookDetailsHandler } from "./handlers/book-details-handler";
import { initCategoriesHandler } from "./handlers/categories-handler";

// Header;
fetch("./partials/header.html")
	.then((res) => res.text())
	.then((html) => {
		const container = document.getElementById("header");
		container.innerHTML = html;
		initBurgerMenu();
	});

// Footer
fetch("./partials/footer.html")
	.then((res) => res.text())
	.then((html) => {
		const container = document.getElementById("footer");
		container.innerHTML = html;
	});

// Modal
fetch("./partials/modal.html")
	.then((res) => res.text())
	.then((html) => {
		document.body.insertAdjacentHTML("beforeend", html);

		// ❗ КРИТИЧНО ВАЖЛИВО
		// Ініціалізація ТІЛЬКИ після вставки HTML
		initModal();
	});

/*
Чому це важливо:
- modal.html НЕ існує в DOM на старті
- querySelector раніше → null
- ініціалізація після fetch → гарантовано працює
*/

function initBurgerMenu() {
	const burgerBtn = document.querySelector(".burger-btn");
	const nav = document.querySelector(".nav");
	const navClose = document.querySelector(".nav-close");

	burgerBtn?.addEventListener("click", () => {
		nav.classList.add("show");
	});

	navClose?.addEventListener("click", () => {
		nav.classList.remove("show");
	});

	nav?.addEventListener("click", (e) => {
		if (e.target.tagName === "A") {
			nav.classList.remove("show");
		}
	});
}

/* Пояснення:
- fetch() отримує HTML-файл.
- container.innerHTML вставляє його в DOM.
- Будь-які зміни у partials/header.html чи partials/footer.html автоматично відобразяться на всіх сторінках.
*/

const booksList = document.querySelector("#books-list");
const categoriesList = document.querySelector("#categories-list");

async function initHomePage() {
	try {
		const rawBooks = await fetchBooks();
		const partBooks = rawBooks.slice(0, 12);

		homeState.books = normalizeBooks(partBooks);

		renderBooks(homeState.books, booksList, false);

		const categories = getCategories(homeState.books);
		renderCategories(categories, categoriesList);

		// Підключаємо обробку кліку по категоріях
		initCategoriesHandler(categoriesList, booksList);

		// Підключаємо обробку кліку по кнопці всередині book
		initBookDetailsHandler(homeState.books);
	} catch (error) {
		console.log(error);
		showError("Не вдалося завантажити список книг");
	}
}

initHomePage();

document.addEventListener("favorites-updated", () => {
	// головна сторінка оновлює список книг, щоб індикатор favorite був актуальни
	renderBooks(homeState.books, booksList, false);
});

/*
Пояснення:
1. initHomePage — точка входу логіки сторінки
2. await fetchBooks() — отримуємо дані
3. renderBooks — малюємо інтерфейс
4. catch — ловимо будь-яку помилку
5. iziToast показує повідомлення користувачу
*/

/*
Пояснення: до 2
1. fetchBooks → отримуємо сирі дані
2. normalizeBooks → додаємо category
3. renderBooks → малюємо книги
4. getCategories → формуємо категорії
5. renderCategories → малюємо кнопки
*/

/* ==================================================
 Ключові ідеї, які потрібно засвоїти:
==================================================
1. Дані з бекенду майже ніколи не підходять напряму  
   → їх потрібно нормалізувати перед використанням

2. Бізнес-логіка ≠ UI  
   → категорії формуються в сервісах  
   → рендер відповідає лише за HTML

3. Категорії мають формуватися динамічно  
   → жодних "Science", "Fiction" у HTML вручну

4. Архітектура важливіша за функціонал  
   → код уже готовий до фільтрації, пошуку, favorites

5. "All" — це не категорія з бекенду  
   → це UI-логіка, яка додається на клієнті
*/
