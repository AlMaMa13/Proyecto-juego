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

// leftMovement(positionX, positionY) Comentado para que no se mueva automático nada más arrancar

//dibujo cuadrado
function drawPlayer(pX, pY) {
  ctx.fillStyle = "red";
  ctx.fillRect(pX, pY, width, height);
  // console.log(pX)
}


//IDEA DE FUNCIÓN PARA MOVIMIENTO A DERECHA E IZQUIERDA
// function lateralMovement() {
//   ctx.clearRect(pX, pY, width, height);
//   if (pX >= 1) {
//     pX -= 1
//     drawPlayer(pX, pY)
//     requestAnimationFrame(() => lateralMovement(pX, pY));
//   } else {
//     drawPlayer(pX, pY)
//   }
// }

//Left movement
function leftMovement(pX, pY) {
  ctx.clearRect(pX, pY, width, height);
  if (pX >= 1) {
    pX -= 1
    drawPlayer(pX, pY)
    requestAnimationFrame(() => leftMovement(pX, pY));
  } else {
    drawPlayer(pX, pY)
  }

}

//AQUI ES LO QUE PLANTEAMOS EL OTRO DÍA.. LUEGO PODRÍAMOS HACER QUE CUANDO PRESIONAMOS LA TECLA, SUCEDA LO QUE ESTÁ ARRIBA 
const keys = {};

window.addEventListener("keydown", (e) => {

  if (e.key === "ArrowLeft") {
    e.preventDefault();
    // keys[e.key] = true;
    leftMovement(positionX, positionY)
    console.log(keys)
  }
});


// AQUÍ NECESITAMOS HACER QUE PARE DE MOVERSE Y QUE DIBUJE EL CUADRADO COMPLETO EN EL PUNTO DONDE ESTÉ AL SOLTAR LA TECLA.
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    // keys[e.key] = false;
    drawPlayer(positionX, positionY)
    console.log("HOLA")
  }

});





