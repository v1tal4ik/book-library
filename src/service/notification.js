/* ==================================================
4. Централізована обробка помилок
================================================== */

import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

export function showError(message) {
	iziToast.error({
		title: "Помилка",
		message,
		position: "bottomCenter",
	});
}

/*
ВАЖЛИВО:
- CSS iziToast імпортується тут
- Більше не потрібно підключати стилі в HTML
*/

/*
Пояснення:
- Усі повідомлення про помилки в одному місці
- Якщо зміниться бібліотека — змінюємо лише тут
*/
