// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Fade in on scroll
const elements = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s";
  observer.observe(el);
});

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

// pointer (mouse + touch unified)
const pointer = {
  x: null,
  y: null,
  radius: 120
};

// mouse move
window.addEventListener("mousemove", (e) => {
  pointer.x = e.x;
  pointer.y = e.y;
});

// touch move
window.addEventListener("touchmove", (e) => {
  pointer.x = e.touches[0].clientX;
  pointer.y = e.touches[0].clientY;
});

// reset pointer when leaving
window.addEventListener("mouseout", () => {
  pointer.x = null;
  pointer.y = null;
});

// resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// LGBT colors
const colors = [
  "#ff0018",
  "#ffa52c",
  "#ffff41",
  "#008018",
  "#0000f9",
  "#86007d"
];

class HeartParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 6 + 4;

    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;

    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    // normal movement
    this.x += this.vx;
    this.y += this.vy;

    // bounce edges
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

    // attraction to pointer
    if (pointer.x && pointer.y) {
      let dx = pointer.x - this.x;
      let dy = pointer.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < pointer.radius) {
        let force = (pointer.radius - distance) / pointer.radius;

        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
      }
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.size / 10, this.size / 10);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(0, -3, -5, -3, -5, 0);
    ctx.bezierCurveTo(-5, 3, 0, 5, 0, 8);
    ctx.bezierCurveTo(0, 5, 5, 3, 5, 0);
    ctx.bezierCurveTo(5, -3, 0, -3, 0, 0);

    ctx.fillStyle = this.color;
    ctx.shadowBlur = 20;
    ctx.shadowColor = this.color;
    ctx.fill();

    ctx.restore();
  }
}

// init
function init() {
  particles = [];
  for (let i = 0; i < 70; i++) {
    particles.push(new HeartParticle());
  }
}

// connect lines
function connect() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let distance = dx * dx + dy * dy;

      if (distance < 12000) {
        let opacity = 0.08;

        // stronger near pointer
        if (pointer.x && pointer.y) {
          let dxm = particles[a].x - pointer.x;
          let dym = particles[a].y - pointer.y;
          let distMouse = Math.sqrt(dxm * dxm + dym * dym);

          if (distMouse < pointer.radius) {
            opacity = 0.3;
          }
        }

        ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

// animation
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  connect();

  requestAnimationFrame(animate);
}

init();
animate();


// CTA hover boost
const btn = document.querySelector(".btn");

btn.addEventListener("mouseenter", () => {
  btn.style.transform = "scale(1.1)";
});

btn.addEventListener("mouseleave", () => {
  btn.style.transform = "scale(1)";
});