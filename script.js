const canvas = document.querySelector("#hero-canvas");
const context = canvas.getContext("2d");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

const colors = ["#0f766e", "#d95d39", "#b8872b", "#1e2726"];
const points = Array.from({ length: 48 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  radius: 1.8 + Math.random() * 3.4,
  speed: 0.0004 + Math.random() * 0.0008,
  color: colors[index % colors.length],
}));

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * scale);
  canvas.height = Math.floor(window.innerHeight * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function draw(time = 0) {
  const width = window.innerWidth;
  const height = window.innerHeight;

  context.clearRect(0, 0, width, height);
  context.globalAlpha = 0.72;

  points.forEach((point, index) => {
    const drift = Math.sin(time * point.speed + index) * 28;
    const x = point.x * width + drift;
    const y = point.y * height + Math.cos(time * point.speed + index) * 20;

    context.beginPath();
    context.fillStyle = point.color;
    context.arc(x, y, point.radius, 0, Math.PI * 2);
    context.fill();
  });

  context.globalAlpha = 0.16;
  context.lineWidth = 1;

  for (let index = 0; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    context.beginPath();
    context.strokeStyle = index % 2 === 0 ? "#0f766e" : "#d95d39";
    context.moveTo(current.x * width, current.y * height);
    context.lineTo(next.x * width, next.y * height);
    context.stroke();
  }

  window.requestAnimationFrame(draw);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
draw();
