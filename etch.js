

const gridSize = 600;

let rows = 16; 
let col = 16;  

const sketchArea = document.getElementById('sketch_area');
sketchArea.style.width = `${gridSize}px`;
sketchArea.style.height = `${gridSize}px`;  

let input = document.querySelector('.rowscols');

blackBtn = document.querySelector('.blk');
randomBtn = document.querySelector('.random');
eraserBtn = document.querySelector('.eraser');
function btnBackgroundColor() {
    if (blackBtn.classList.contains('active')) {
        return 'black';
    } else if (randomBtn.classList.contains('active')) {
        return `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    } else if (eraserBtn.classList.contains('active')) {
        return 'white';
    }
    return 'blue'; // default color        

}

const colorBtns = [blackBtn, randomBtn, eraserBtn];

colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        colorBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

function setBackgroundColor() {
    const gridCells = document.querySelectorAll('.grid-cell');
    gridCells.forEach(cell => {
        cell.addEventListener('mouseover', () => {
            cell.style.backgroundColor = btnBackgroundColor();
        });
    });
}

function createGrid() {
    sketchArea.innerHTML = ''; // Clear previous grid
    for (let i = 0; i < (rows * col); i++) {
        const gridCell = document.createElement('div');
        gridCell.classList.add('grid-cell');
        gridCell.style.width = `${gridSize / col -2}px`;
        gridCell.style.height = `${gridSize / rows -2}px`;
        document.querySelector('.container').appendChild(gridCell);
        gridCell.addEventListener('mouseover', setBackgroundColor);
        
}}
const rowCountSpan = document.querySelector('.row-count');
input.addEventListener('input', () => {
    rows = Number(input.value);
    col = Number(input.value);
    rowCountSpan.textContent = rows;  
    createGrid();
});

createGrid();