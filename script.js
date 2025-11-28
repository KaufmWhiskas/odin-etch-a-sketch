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
            square.style.backgroundColor = getColor();
        });
    });
};

function getColor(){
    if(color){
        return "rgb(" + (Math.floor(Math.random() * 256)) + "," + (Math.floor(Math.random() * 256)) + "," + (Math.floor(Math.random() * 256)) + ")";
    }
    else {
        return "white"
    }
}
const reset = document.querySelector("#new-grid");
const white = document.querySelector("#white");
const rainbow = document.querySelector("#rainbow")

function newGrid(){
    let squares = document.querySelectorAll(".squares")
    squares.forEach(square => {
        square.remove();
    });
    let gridSize = prompt("Enter the side length of the grid: ")
    createGrid(gridSize);
    makeInteractive();
};

let color = false;
reset.addEventListener("click", () => newGrid());
white.addEventListener("click", () => {color = false});
rainbow.addEventListener("click", () => {color = true});
createGrid();
makeInteractive();
