import { renderBooks } from "../render/books-render";
import { getFavorites } from "../service/favorites-storage";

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

const list = document.getElementById("favorites-list");

export function initFavoritePage() {
	const favorites = getFavorites();

	renderBooks(favorites, list);
}

initFavoritePage();
