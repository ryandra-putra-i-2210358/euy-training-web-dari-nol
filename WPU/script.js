const hai = document.querySelector(".btn");

hai.addEventListener("click", function () {
  alert("Hello, W33oddrld! tesdts d d sas");
});

const btn2 = document.querySelector(".btn2");
const container = document.querySelector(".container");

btn2.addEventListener("click", function () {
  container.style.backgroundColor = "lightblue";
});

function changeBackgroundColor() {
  const colors = [
    "lightblue",
    "lightgreen",
    "lightyellow",
    "lightpink",
    "lightgray",
    "yellow",
    "orange",
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  container.style.backgroundColor = randomColor;
}

btn2.addEventListener("click", changeBackgroundColor);

const btn3 = document.createElement("button");
btn3.textContent = "Click Me for Random Color";
document.body.appendChild(btn3);

btn3.addEventListener("click", changeBackgroundColor);

let isColorChanged = false;

btn3.addEventListener("click", function () {
  if (!isColorChanged) {
    changeBackgroundColor();
    isColorChanged = true;
  } else {
    container.style.backgroundColor = "";
    isColorChanged = false;
  }
});
