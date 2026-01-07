/*
Загальна ідея
1. Першу сторінку завантажуємо одразу.
2. Кнопка "Завантажити ще" — додає наступні порції.
3. Дані додаються в кінець списку.
*/

import axios from "axios";

// КРОК 1. DOM-елементи
const loadBtn = document.getElementById("loadBtn");
const status = document.getElementById("status");
const postList = document.getElementById("postList");

// КРОК 2. Стан пагінації
let page = 1; // - поточна група(сторінка)
const limit = 30; // - розмір групи(сторінки)

// КРОК 3. Універсальна функція завантаження

async function loadPosts() {
	status.textContent = "Завантажуємо ...";

	const params = new URLSearchParams({
		_page: page,
		_limit: limit,
	});

	// КРОК 4. HTTP-запит через axios
	try {
		const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?${params}`);
		const posts = response.data;

		// КРОК 5. Додаємо пости в кінець списку
		posts.forEach((post) => {
			const li = document.createElement("li");
			li.textContent = `${post.id}. ${post.title}`;
			postList.appendChild(li);
		});
		// - старі пости залишаються
		// - нові з’являються знизу

		// КРОК 6. Перевірка на кінець списку
		if (posts.length < limit) {
			// кінець списку
			loadBtn.disabled = true;
			status.textContent = "Більше постів немає";
			return;
		}

		// Що тут відбувається?
		// Ми завжди просимо сервер повернути limit елементів
		// Якщо сервер повернув менше, ніж ми просили
		// Це означає: дані закінчились

		// limit = 5

		// Сервер повернув:
		// 5 елементів → ще МОЖУТЬ бути дані
		// 3 елементи → дані ЗАКІНЧИЛИСЬ
		// 0 елементів → точно кінець

		// return;
		// Зупиняє виконання функції, щоб:
		// не збільшувати page
		// не робити зайві запити
		// не вводити користувача в оману

		// КРОК 7. Підготовка до наступного завантаження
		page += 1;
		// page = 1 → перша група
		// page = 2 → друга група
		// page = 3 → третя група

		// Послідовність дій
		// 1. page = 1 → завантажили
		// 2. page += 1 → тепер page = 2
		// 3. Клік → завантажиться друга порція

		status.textContent = "Готово";
	} catch (error) {
		// КРОК 8. Обробка помилки
		console.log(error);
		status.textContent = "Помилка завантаження: " + error.message;
	}
}

// КРОК 9. Перша загрузка — АВТОМАТИЧНО
loadPosts();

// КРОК 10. Кнопка «Завантажити ще»
loadBtn.addEventListener("click", loadPosts);

/*
1. Перше завантаження виконується автоматично.
2. Кнопка додає наступні порції даних.
3. page збільшується після кожного запиту.
4. limit контролює кількість елементів.
5. Axios працює з response.data.
6. Дані додаються в кінець списку.
7. Один load-функціонал — кілька сценаріїв.
*/
