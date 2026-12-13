function changeBackground(image) {
    const background = document.querySelector(".background-layer");

    background.style.backgroundImage = `url('${image}')`;
}