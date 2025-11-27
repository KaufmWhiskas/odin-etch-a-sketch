const container = document.querySelector("#grid-container");

for(let i = 0; i < 16*16; i++) {
    let square = document.createElement("div");
    square.classList.add("squares");
    container.appendChild(square);
}

const squares = document.querySelectorAll(".squares")

squares.forEach(square => {
    square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "white";
    });
});