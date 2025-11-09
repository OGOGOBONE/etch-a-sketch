const container = document.getElementById("container");

function createPixles(numberPerSide) {
    for (let i = 0; i < numberPerSide * numberPerSide; i++) {
        let pixle = document.createElement("div");
        pixle.classList.add("pixle");
        pixle = document.getElementsByClassName("pixle");
        container.appendChild(pixle);
    };
};