const input = document.getElementById("input");
const button = document.getElementById("button");
const color = document.getElementById("color");
const shape = document.getElementById("shape");
const size = document.getElementById("size");
button.addEventListener('click', function () {
    boxContainer.innerHTML = "";
    const numberofBoxes = input.value;
    const backgroundcolor = color.value;
    const boxShape = shape.value;
    const shapesize= size.value;
    input.value = "";
    size.value=" ";
    for (let i=1;i <=numberofBoxes;i++) {
        const box = document.createElement("div");
        box.classList.add(boxShape);   
        box.innerHTML = boxShape;  
        box.style.backgroundColor = backgroundcolor;
        box.style.width = shapesize + "mm";
        box.style.height = shapesize + "mm";
        boxContainer.appendChild(box);
    }
});
