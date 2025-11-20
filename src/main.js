const burgerBtn = document.querySelector(".burger-btn");
const nav = document.querySelector(".nav");
const navClose = document.querySelector(".nav-close");

// Відкриваємо/закриваємо меню
burgerBtn.addEventListener("click", () => {
	nav.classList.toggle("show");
});

// Закриваємо при кліку на хрестик
navClose.addEventListener("click", () => {
	nav.classList.remove("show");
});

// Закриваємо при кліку на посилання
nav.querySelectorAll("span").forEach((link) => {
	link.addEventListener("click", () => {
		nav.classList.remove("show");
	});
});

/* Пояснення:
- Клас .show показує або ховає меню.
- JS контролює всі події: клік на бургер, клік на хрестик, клік на посилання.
- Це гнучкіше і легше розширювати, ніж через CSS чекбокс.
*/
