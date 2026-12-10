const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

// El canvas, fondo gris, ocupa toda la pantalla
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
ctx.fillStyle = "white";
ctx.fillRect(0, 0, canvas.width, canvas.height);

//tamaño y position cuadrado
const width = 250
const height = 250
let positionX = (canvas.width - width) / 2
let positionY = (canvas.height - height)

drawPlayer(positionX, positionY)

upMovement(positionX, positionY)

//dibujo cuadrado
function drawPlayer(pX, pY) {
  ctx.fillStyle = "red";
  ctx.fillRect(pX, pY, width, height);
  console.log(pY)
}

//Up movement
function upMovement(pX, pY) {
  ctx.clearRect(pX, pY, width, height);
  if (pY >= 1) {
    pY -= 1

    drawPlayer(pX, pY)

    requestAnimationFrame(() => upMovement(pX, pY));
  } else {
    drawPlayer(pX, pY)
  }

}

//AQUI ES LO QUE PLANTEAMOS EL OTRO DÍA.. LUEGO PODRÍAMOS HACER QUE CUANDO PRESIONAMOS LA TECLA, SUCEDA LO QUE ESTÁ ARRIBA 
// const keys = {};

// {
//   ArrowLeft: true;
//   ArrowRight: true;
// }

// window.addEventListener("keydown", (e) => {
//   if (e.key === "ArrowLeft") {
//     e.preventDefault();
//   }
//   keys[e.key] = true;
//   console.log(e.key)
// });

// console.log()





