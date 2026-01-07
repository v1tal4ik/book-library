import iziToast from "izitoast";
import axios from "axios";

// КРОК 1. Базові змінні (стан)

const postList = document.getElementById("postList");
const pagination = document.getElementById("pagination");

const limit = 30;
let currentPage = 1;
let total = 0;

//  limit — розмір сторінки
//  currentPage — активна сторінка
//  total — загальна кількість записів

// КРОК 2. Обчислення offset
function getOffset(page) {
	return (page - 1) * limit;
}

// page = 1 → offset = 0
// page = 2 → offset = 10
// page = 3 → offset = 20

// КРОК 4. Завантаження даних
async function loadPosts(page) {
	const offset = getOffset(page);

	const params = new URLSearchParams({
		_limit: limit,
		_start: offset,
	});

	try {
		const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?${params}`);
		const posts = response.data;
		total = response.headers["x-total-count"];

		// КРОК 5. Відображення списку
		// При класичній пагінації список перемальовується
		postList.innerHTML = "";

		posts.forEach((post) => {
			const li = document.createElement("li");
			li.textContent = post.title;
			postList.appendChild(li);
		});

		// КРОК 6. Обчислення кількості сторінок
		const totalPages = Math.ceil(total / limit); // 100/30 = 3.33  = 4
		renderPagination(totalPages);
	} catch (error) {
		// КРОК 8. Обробка помилки (iziToast)
		iziToast.error({
			title: "Помилка",
			message: "Не вдалося завантажити дані",
			position: "bottomCenter",
		});
	}
}

// Helpers
// КРОК 7. Рендер кнопок сторінок
function renderPagination(totalPages) {
	pagination.innerHTML = "";

	for (let page = 1; page <= totalPages; page++) {
		const btn = document.createElement("button");
		btn.textContent = page;

		if (page === currentPage) {
			btn.classList.add("active");
		}

		btn.addEventListener("click", () => {
			currentPage = page;
			loadPosts(page);
		});

		pagination.appendChild(btn);
	}
}

// КРОК 9. Перше автозавантаження
loadPosts(currentPage);

/*
1. limit визначає розмір сторінки.
2. offset визначає, скільки елементів пропустити.
3. total потрібен для обчислення кількості сторінок.
4. offset = (page - 1) * limit.
5. Класична пагінація перемальовує список.
6. Нумерація сторінок дає повний контроль користувачу.
7. iziToast зручний для UX-обробки помилок.
*/
