export function filterBooks(books, category) {
	if (category === "All") return books;
	const filteredArr = books.filter((book) => book.category === category);

	return filteredArr;
}
