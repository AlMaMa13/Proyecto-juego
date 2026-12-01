
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

// function leftMovement(){

// }

const keys = {};

// {
//   ArrowLeft: true;
//   ArrowRight: true;
// }

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
  }
  keys[e.key] = true;
  console.log(e.key)
});

console.log()


// requestAnimationFrame

// ctx.fillRect(positionX, positionY, width, height);

//A PARTIR DE AQUÍ, LO QUE HABÍAMOS PUESTO EN MAIN POR ERROR

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
//canvas.width = 320;
//canvas.height = 240;
//canvas.style.background = "#ccc";

// El canvas ocupa toda la pantalla
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Fondo gris
ctx.fillStyle = "#ccc";
ctx.fillRect(0, 0, canvas.width, canvas.height);




ctx.fillStyle = "red";


const width = 250
const height = 250

const positionX = (canvas.width - width) / 2
const positionY = (canvas.height - height)

requestAnimationFrame

ctx.fillRect(positionX, positionY, width, height);

window.