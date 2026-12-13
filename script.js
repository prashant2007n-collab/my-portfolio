const cards = document.querySelectorAll(".highlight-card");
const popup = document.getElementById("image-popup");
const popupImage = document.getElementById("popup-image");
const closePopup = document.getElementById("close-popup")

cards.forEach(card=>{
	card.addEventListener("click", () => {
        const imagePath = card.dataset.image;

		popupImage.src = imagePath;
		popup.showModal();

        popupImage.onerror = () => {
            console.error("Image not fount:", imagePath)
        }
	});
});

closePopup.addEventListener("click", () => {
	popup.close();
});
			