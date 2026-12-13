function changeBackground(image) {
    const background = document.querySelector(".background-layer");

    background.style.backgroundImage = `url('${image}')`;
}

const cards = document.querySelectorAll(".highlight-card");

    cards.forEach(card => {
        card.addEventListener("click",function() {
            const selectedBackground = this.dataset.bg;

            console.log(selectedBackground);
        });
    });