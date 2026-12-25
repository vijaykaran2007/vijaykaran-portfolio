
// PARTICLE BACKGROUND

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.alpha = Math.random() * 0.8 + 0.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) {
      this.speedX *= -1;
    }

    if (this.y < 0 || this.y > canvas.height) {
      this.speedY *= -1;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 40, 40, ${this.alpha})`;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff2020";
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

for (let i = 0; i < 100; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();


// MOUSE GLOW

const mouseGlow = document.querySelector(".mouse-glow");
const cursorDot = document.querySelector(".cursor-dot");

window.addEventListener("mousemove", (e) => {
  mouseGlow.style.left = e.clientX + "px";
  mouseGlow.style.top = e.clientY + "px";

  cursorDot.style.left = e.clientX + "px";
  cursorDot.style.top = e.clientY + "px";
});


// MOUSE SPARKS

window.addEventListener("click", (e) => {
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement("span");

    spark.style.position = "fixed";
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";
    spark.style.width = "4px";
    spark.style.height = "4px";
    spark.style.background = "#ff3333";
    spark.style.borderRadius = "50%";
    spark.style.boxShadow = "0 0 12px red";
    spark.style.pointerEvents = "none";
    spark.style.zIndex = "300";

    document.body.appendChild(spark);

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 65 + 20;

    spark.animate([
      {
        transform: "translate(0,0) scale(1)",
        opacity: 1
      },
      {
        transform: `translate(
          ${Math.cos(angle) * distance}px,
          ${Math.sin(angle) * distance}px
        ) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 700,
      easing: "ease-out"
    });

    setTimeout(() => spark.remove(), 750);
  }
});


// SCROLL REVEAL

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});


// MOBILE MENU

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});





// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const status = document.getElementById("formStatus");

  status.textContent =
    "Form design is ready. Connect an email service to receive messages.";

  contactForm.reset();
});

/* ===== SIX PROJECT CARD ANIMATION ===== */

(() => {
    const section = document.querySelector("#projects");
    const stage = document.querySelector(".project-stage");
    const cards = [...document.querySelectorAll(
        "#projects .project-card"
    )];

    if (!section || !stage || cards.length !== 6) return;

    const clamp = (v, min, max) =>
        Math.max(min, Math.min(max, v));

    function updateProjects() {
        const rect = section.getBoundingClientRect();

        const distance = Math.max(
            1,
            section.offsetHeight - window.innerHeight
        );

        const progress = clamp(
            -rect.top / distance,
            0,
            1
        );

        const mobile = window.innerWidth <= 700;
        const columns = mobile ? 2 : 3;
        const gap = mobile ? 12 : 24;

        const width = cards[0].offsetWidth;
        const height = cards[0].offsetHeight;

        const rows = Math.ceil(cards.length / columns);

        cards.forEach((card, i) => {
            const col = i % columns;
            const row = Math.floor(i / columns);

            const finalX =
                (col - (columns - 1) / 2) * (width + gap);

            const rowGap = Math.min(
                height + gap,
                stage.clientHeight * 0.30
            );

            const finalY =
                (row - (rows - 1) / 2) * rowGap;

            // Each card enters one after another
            const start = i * 0.10;
            const t = clamp(
                (progress - start) / 0.22,
                0,
                1
            );

            const smooth =
                t * t * (3 - 2 * t);

            // Start below the screen
            const startX = i % 2 === 0 ? -100 : 100;
            const startY = window.innerHeight * 0.75;

            const x =
                startX + (finalX - startX) * smooth;

            const y =
                startY + (finalY - startY) * smooth;

            const rotateX = 20 * (1 - smooth);
            const rotateY =
                (i % 2 ? 35 : -35) * (1 - smooth);
            const rotateZ =
                (i % 2 ? 15 : -15) * (1 - smooth);

            card.style.opacity = String(t);
            card.style.zIndex = i + 1;

            card.style.transform = `
                translate(-50%, -50%)
                translate3d(${x}px, ${y}px, ${-350 * (1 - smooth)}px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                rotateZ(${rotateZ}deg)
                scale(${0.7 + 0.3 * smooth})
            `;
        });
    }

    window.addEventListener("scroll", updateProjects, {
        passive: true
    });

    window.addEventListener("resize", updateProjects);
    window.addEventListener("load", updateProjects);

    updateProjects();
})();



