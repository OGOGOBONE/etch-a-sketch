const container = document.getElementById("container");

function createPixles(numberPerSide) {
    for (let i = 0; i < (numberPerSide < 80 ? numberPerSide * numberPerSide : 80 * 80); i++) {
        let pixle = document.createElement("div");
        pixle.classList.add(`lightPixle`);
        let ratio = 100/(numberPerSide < 80 ? numberPerSide : 80);
        pixle.style.width = `${ratio}%`;
        pixle.style.height = `${ratio}%`;
        pixle.addEventListener("mouseenter", () => pixle.className = "darkPixle")        
        container.appendChild(pixle);
    };
};

createPixles(15);

const button = document.querySelector("button");
button.addEventListener("click", () => {
    container.innerHTML = "";
    createPixles(prompt("How many pixles per side for the next drawing?"))
}
);