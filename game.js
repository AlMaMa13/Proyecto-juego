
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 320;
  canvas.height = 240;
  canvas.style.background = "#ccc";


  ctx.fillStyle = "red";

  const positionX = 0
  const positionY = 100

  const width = 100
  const height = 100


  // requestAnimationFrame

  ctx.fillRect(positionX, positionY, width, height);

