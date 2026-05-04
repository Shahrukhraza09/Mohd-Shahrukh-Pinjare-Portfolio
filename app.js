// Custom Cursor
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;

document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx - 6 + "px";
    cursor.style.top = my - 6 + "px";
});

function animateRing() {
    rx += (mx - rx - 20) * 0.12;
    ry += (my - ry - 20) * 0.12;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(animateRing);
}
animateRing();

document
    .querySelectorAll("a, button, .btn, .card-3d, .skill-card, .project-card")
    .forEach((el) => {
        el.addEventListener("mouseenter", () => {
            cursor.style.transform = "scale(2)";
            ring.style.width = "60px";
            ring.style.height = "60px";
            ring.style.borderColor = "var(--accent2)";
        });
        el.addEventListener("mouseleave", () => {
            cursor.style.transform = "scale(1)";
            ring.style.width = "40px";
            ring.style.height = "40px";
            ring.style.borderColor = "var(--accent)";
        });
    });

// Particle canvas
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const particles = [];
for (let i = 0; i < 80; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
    });
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.alpha})`;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 120) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = `rgba(0,212,255,${0.08 * (1 - d / 120)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(drawParticles);
}
drawParticles();

// 3D tilt on cards
document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        card.style.transform = `translateY(-10px) rotateX(${-dy * 8}deg) rotateY(${dx * 8}deg) scale(1.02)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.1,
    },
);
reveals.forEach((r) => observer.observe(r));

// Nav active link
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 100;
    sections.forEach((s) => {
        const link = document.querySelector(`.nav-links a[href="#${s.id}"]`);
        if (
            link &&
            scrollY >= s.offsetTop &&
            scrollY < s.offsetTop + s.offsetHeight
        ) {
            document
                .querySelectorAll(".nav-links a")
                .forEach((a) => (a.style.color = ""));
            link.style.color = "var(--accent)";
        }
    });
});