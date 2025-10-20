const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Ajustar tamaño del canvas a la ventana
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ❌ QUITAMOS el color de fondo sólido
// canvas.style.background = "#f0f8ff";

let objetos = [];
let contadorEliminados = 0;

// Música de fondo
const backgroundMusic = new Audio('./assets/audio/ghost.mp3');
backgroundMusic.loop = true;

// Autoplay al hacer clic
window.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    backgroundMusic.play();
  }
});

// Mostrar contador
function mostrarContador() {
  ctx.font = "28px 'Comic Sans MS'";
  ctx.fillStyle = "orange";
  ctx.textAlign = "right";
  ctx.shadowColor = "black";
  ctx.shadowBlur = 10;
  ctx.fillText(`👻 Eliminados: ${contadorEliminados}`, canvas.width - 30, 50);
}

// Clase Fantasma
class Fantasma {
  constructor(x, y, size, color, speed, dirX, dirY) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
    this.speed = speed;
    this.dirX = dirX;
    this.dirY = dirY;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 20;

    // Cuerpo
    ctx.beginPath();
    ctx.arc(0, -this.size / 3, this.size / 2, Math.PI, 0, false);
    ctx.rect(-this.size / 2, -this.size / 3, this.size, this.size / 1.5);
    ctx.moveTo(-this.size / 2, this.size / 6);
    for (let i = -this.size / 2; i <= this.size / 2; i += this.size / 3) {
      ctx.quadraticCurveTo(i + this.size / 6, this.size / 3, i + this.size / 3, this.size / 6);
    }
    ctx.closePath();
    ctx.fill();

    // Ojos
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(-this.size / 4, -this.size / 4, this.size / 8, 0, Math.PI * 2);
    ctx.arc(this.size / 4, -this.size / 4, this.size / 8, 0, Math.PI * 2);
    ctx.fill();

    // Pupilas
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(-this.size / 4, -this.size / 4, this.size / 16, 0, Math.PI * 2);
    ctx.arc(this.size / 4, -this.size / 4, this.size / 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  update() {
    this.x += this.dirX * this.speed;
    this.y += this.dirY * this.speed;

    // Reaparecer cuando salen del canvas
    if (
      this.x < -this.size ||
      this.x > canvas.width + this.size ||
      this.y < -this.size ||
      this.y > canvas.height + this.size
    ) {
      this.x = Math.random() * canvas.width;
      this.y = -this.size;
      this.speed = Math.random() * 3 + 2;
      const dir = randomDir();
      this.dirX = dir.dx;
      this.dirY = dir.dy;
      this.color = randomColor();
    }

    this.draw();
  }

  isClicked(mouseX, mouseY) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    return Math.sqrt(dx * dx + dy * dy) < this.size;
  }
}

// Dirección aleatoria
function randomDir() {
  const dirs = [
    { dx: 0, dy: 1 },
    { dx: 0, dy: -1 },
    { dx: 1, dy: 1 },
    { dx: -1, dy: 1 },
    { dx: 1, dy: -1 },
    { dx: -1, dy: -1 }
  ];
  return dirs[Math.floor(Math.random() * dirs.length)];
}

// Color aleatorio
function randomColor() {
  return `hsl(${Math.random() * 360}, 100%, 70%)`;
}

// Generar fantasmas
function generarFantasmas(n) {
  for (let i = 0; i < n; i++) {
    const size = Math.random() * 25 + 25;
    const x = Math.random() * canvas.width;
    const y = Math.random() * -canvas.height;
    const color = randomColor();
    const speed = Math.random() * 3 + 1;
    const dir = randomDir();
    objetos.push(new Fantasma(x, y, size, color, speed, dir.dx, dir.dy));
  }
}

// Click para eliminar fantasmas
canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = event.clientX - rect.left;
  const mouseY = event.clientY - rect.top;

  for (let i = 0; i < objetos.length; i++) {
    if (objetos[i].isClicked(mouseX, mouseY)) {
      objetos.splice(i, 1);
      contadorEliminados++;

      const size = Math.random() * 25 + 25;
      const x = Math.random() * canvas.width;
      const y = -size;
      const color = randomColor();
      const speed = Math.random() * 3 + 1;
      const dir = randomDir();
      objetos.push(new Fantasma(x, y, size, color, speed, dir.dx, dir.dy));
      break;
    }
  }
});

// Animación
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  objetos.forEach((obj) => obj.update());
  mostrarContador();
  requestAnimationFrame(animate);
}

// Inicializar
generarFantasmas(20);
animate();
