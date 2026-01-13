// Header
fetch("./partials/header.html")
	.then((res) => res.text())
	.then((html) => {
		document.getElementById("header").innerHTML = html;
		initBurgerMenu();
	});

// Footer
fetch("./partials/footer.html")
	.then((res) => res.text())
	.then((html) => {
		document.getElementById("footer").innerHTML = html;
	});

// Burger menu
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
