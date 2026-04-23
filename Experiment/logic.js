// ============ INTRO ============
const intro = document.getElementById('intro');
const introOrb = document.getElementById('introOrb');
const introBurst = document.getElementById('introBurst');

if (introOrb) {
  introOrb.addEventListener('click', () => {
    introBurst.classList.add('burst');
    setTimeout(() => intro.classList.add('hide'), 900);
    setTimeout(() => intro.remove(), 1600);
  });
}

// ============ CUSTOM CURSOR ============
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

if (dot && ring && !matchMedia('(hover: none)').matches) {
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.opacity = ring.style.opacity = 1;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';

    const t = e.target;
    ring.classList.toggle('hover', !!t.closest('a, button, .magnetic, .flip-card'));
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

// ============ NAVBAR ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navbar.classList.toggle('menu-open');
    document.body.style.overflow = navbar.classList.contains('menu-open') ? 'hidden' : '';
  });
}

document.querySelectorAll('.mobile-menu a, .nav-links a, .nav-cta').forEach(a => {
  a.addEventListener('click', () => {
    navbar.classList.remove('menu-open');
    document.body.style.overflow = '';
  });
});

// ============ MAGNETIC BUTTONS ============
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.3;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ============ TILT CARDS ============
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform =
      `perspective(1000px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ============ FLIP CARDS ============
document.querySelectorAll(".flip-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});

// ============ AJAX FORM + CONFETTI ============
const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");

if (form && submitBtn) {
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // 🚀 STOP reload

    submitBtn.textContent = "Sending...";

    const formData = new FormData(form);

    fetch("submit.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.text())
      .then(data => {

if (data.trim() === "success") {

  submitBtn.textContent = "✓ Sent!";
  form.reset();

  const overlay = document.getElementById("successOverlay");
  overlay.classList.add("show");

  // 🎉 CONFETTI (stronger + centered burst)
  for (let i = 0; i < 120; i++) {
    const c = document.createElement("div");

    c.style.position = "fixed";
    c.style.width = "10px";
    c.style.height = "10px";
    c.style.background = `hsl(${Math.random()*360}, 90%, 60%)`;

    // START FROM CENTER 🔥
    c.style.left = "50%";
    c.style.top = "50%";

    c.style.borderRadius = "50%";
    c.style.zIndex = "99999";

    document.body.appendChild(c);

    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 600;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    requestAnimationFrame(() => {
      c.style.transition = "all 1.5s ease-out";
      c.style.transform = `translate(${x}px, ${y}px)`;
      c.style.opacity = 0;
    });

    setTimeout(() => c.remove(), 1500);
  }

  // auto close overlay after 3s
  setTimeout(() => {
    overlay.classList.remove("show");
  }, 3000);
}

      })
      .catch(() => {
        submitBtn.textContent = "Failed!";
      });
  });
}

// ============ REVEAL ============
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));