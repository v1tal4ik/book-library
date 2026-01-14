import axios from "axios";

axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

export async function fetchBooks() {
	const response = await axios.get("/posts");
	return response.data;
}

/*
Пояснення:
- Усі HTTP-запити винесені в окремий файл
- axios.get повертає Promise
- await зупиняє виконання функції до відповіді
- response.data — це дані з сервера
- main.js не знає, ЯК саме ми отримуємо дані
- Це називається розділення відповідальності
*/
