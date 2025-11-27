const container = document.querySelector("#grid-container");


function createGrid(gridSize = 16){
    if (gridSize > 100){
        gridSize = 100
    }
    for(let i = 0; i < gridSize*gridSize; i++) {
        let square = document.createElement("div");
        square.classList.add("squares");
        square.style.width = (800 / gridSize) + "px";
        square.style.height = (800 / gridSize) + "px";
        container.appendChild(square);
    };
};

function makeInteractive(){
    let squares = document.querySelectorAll(".squares")
    squares.forEach(square => {
        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "white";
        });
    });
};

const reset = document.querySelector("#new-grid");

function newGrid(){
    let squares = document.querySelectorAll(".squares")
    squares.forEach(square => {
        square.remove();
    });
    let gridSize = prompt("Enter the side length of the grid: ")
    createGrid(gridSize);
    makeInteractive();
};

reset.addEventListener("click", () => newGrid());
createGrid();
makeInteractive();
