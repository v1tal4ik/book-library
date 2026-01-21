let modal;
let modalBody;
let closeBtn;

export function openModal(content) {
	modalBody.innerHTML = content;
	modal.classList.remove("is-hidden");
}

export function closeModal() {
	modal.classList.add("is-hidden");
	modalBody.innerHTML = "";
}

export function initModal() {
	modal = document.getElementById("modal");
	modalBody = document.getElementById("modal-body");
	closeBtn = document.querySelector(".modal-close-btn");

	if (!modal || !modalBody || !closeBtn) {
		console.error("Modal elements not found!");
		return;
	}

	closeBtn.addEventListener("click", closeModal);
	modal.addEventListener("click", (event) => {
		if (event.target === modal) {
			closeModal();
		}
	});
}
