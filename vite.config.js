import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
	root: "src",
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, "index.html"),
				about: resolve(__dirname, "src/pages/about.html"),
				books: resolve(__dirname, "src/pages/books.html"),
				contact: resolve(__dirname, "src/pages/contact.html"),
			},
		},
	},
});
