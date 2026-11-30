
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

