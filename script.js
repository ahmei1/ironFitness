// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== SCROLL REVEAL (supports all reveal types) =====
function revealOnScroll() {
  const windowHeight = window.innerHeight;
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 60) {
      el.classList.add('active');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== ADD STAGGER CLASSES TO GRIDS =====
function addStaggerClasses() {
  // Programs grid
  document.querySelectorAll('.programs-grid .program-card').forEach((card, i) => {
    card.classList.remove('reveal');
    card.classList.add('reveal-scale', `delay-${(i % 3) + 1}`);
  });

  // Pricing grid
  document.querySelectorAll('.pricing-grid .pricing-card').forEach((card, i) => {
    card.classList.remove('reveal');
    card.classList.add('reveal', `delay-${(i % 3) + 1}`);
  });

  // Testimonials grid
  document.querySelectorAll('.testimonials-grid .testimonial-card').forEach((card, i) => {
    card.classList.remove('reveal');
    card.classList.add('reveal', `delay-${(i % 3) + 1}`);
  });

  // Stats
  document.querySelectorAll('.stats-grid .stat-item').forEach((item, i) => {
    item.classList.remove('reveal');
    item.classList.add('reveal-scale', `delay-${(i % 4) + 1}`);
  });

  // About grid: image from left, text from right
  const aboutImage = document.querySelector('.about-image');
  const aboutText = document.querySelector('.about-text');
  if (aboutImage) { aboutImage.classList.remove('reveal'); aboutImage.classList.add('reveal-left'); }
  if (aboutText) { aboutText.classList.remove('reveal'); aboutText.classList.add('reveal-right', 'delay-2'); }

  // About features stagger
  document.querySelectorAll('.about-feature').forEach((f, i) => {
    f.classList.add('reveal', `delay-${i + 1}`);
  });

  // Contact: info from left, form from right
  const contactInfo = document.querySelector('.contact-info');
  const contactForm = document.querySelector('.contact-form');
  if (contactInfo) { contactInfo.classList.remove('reveal'); contactInfo.classList.add('reveal-left'); }
  if (contactForm) { contactForm.classList.remove('reveal'); contactForm.classList.add('reveal-right', 'delay-2'); }

  // Contact details stagger
  document.querySelectorAll('.contact-detail').forEach((d, i) => {
    d.classList.add('reveal', `delay-${i + 1}`);
  });
}
document.addEventListener('DOMContentLoaded', addStaggerClasses);

// ===== STAT COUNTER ANIMATION =====
let statAnimated = false;
function animateStats() {
  if (statAnimated) return;
  const statsSection = document.querySelector('.stats-bar');
  if (!statsSection) return;
  const top = statsSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 100) {
    statAnimated = true;
    document.querySelectorAll('.stat-item h3').forEach(stat => {
      const text = stat.textContent;
      const match = text.match(/(\d+)/);
      if (match) {
        const target = parseInt(match[0]);
        const suffix = text.replace(match[0], '');
        let current = 0;
        const duration = 2000;
        const startTime = performance.now();
        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          current = Math.floor(eased * target);
          stat.textContent = current + suffix;
          if (progress < 1) requestAnimationFrame(update);
          else stat.textContent = target + suffix;
        }
        requestAnimationFrame(update);
      }
    });
  }
}
window.addEventListener('scroll', animateStats);

// ===== PARALLAX EFFECT ON HERO =====
function parallaxHero() {
  const heroImg = document.querySelector('.hero-bg img');
  if (!heroImg) return;
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(${1.05 + scrollY * 0.0002}) translateY(${scrollY * 0.3}px)`;
  }
}
window.addEventListener('scroll', parallaxHero);

// ===== FLOATING PARTICLES IN HERO =====
function initParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const count = 40;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.4 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 165, 78, ${p.opacity})`;
      ctx.fill();

      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });

    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(200, 165, 78, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}
document.addEventListener('DOMContentLoaded', initParticles);

// ===== TYPING EFFECT FOR HERO TAGLINE =====
function initTypingEffect() {
  const tagline = document.querySelector('.hero-tagline');
  if (!tagline) return;
  const fullText = tagline.textContent;
  tagline.textContent = '';
  tagline.style.opacity = '1';

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  tagline.appendChild(cursor);

  let i = 0;
  function type() {
    if (i < fullText.length) {
      tagline.insertBefore(document.createTextNode(fullText[i]), cursor);
      i++;
      setTimeout(type, 30 + Math.random() * 30);
    } else {
      // Remove cursor after 2 seconds
      setTimeout(() => cursor.remove(), 2000);
    }
  }
  // Start after hero animation finishes
  setTimeout(type, 1400);
}
document.addEventListener('DOMContentLoaded', initTypingEffect);

// ===== TILT EFFECT ON PRICING CARDS =====
document.querySelectorAll('.pricing-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -4;
    const rotateY = (x - centerX) / centerX * 4;
    card.style.transform = `translateY(-8px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== TOAST NOTIFICATION =====
function showToast(message, duration = 3500) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ===== FORM HELPERS =====
function getFormData() {
  return {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value.trim(),
  };
}

function validateForm() {
  const { firstName, lastName, email, phone, subject, message } = getFormData();
  if (!firstName || !lastName || !email || !phone || !subject || !message) {
    showToast('⚠️ Please fill in all fields before sending.');
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('⚠️ Please enter a valid email address.');
    return false;
  }
  return true;
}

// ===== SEND VIA WHATSAPP =====
function sendWhatsApp() {
  if (!validateForm()) return;
  const { firstName, lastName, email, phone, subject, message } = getFormData();
  const whatsappNumber = '250780000000';
  const text = `🏋️ *IRON FITNESS — New Inquiry*\n\n` +
    `*Name:* ${firstName} ${lastName}\n` +
    `*Email:* ${email}\n` +
    `*Phone:* ${phone}\n` +
    `*Subject:* ${subject}\n\n` +
    `*Message:*\n${message}`;
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  showToast('✅ Opening WhatsApp — send your message!');
}

// ===== SEND VIA EMAIL =====
function sendEmail() {
  if (!validateForm()) return;
  const { firstName, lastName, email, phone, subject, message } = getFormData();
  const emailTo = 'ironfitnessrwanda@gmail.com';
  const emailSubject = `[Iron Fitness Inquiry] ${subject}`;
  const emailBody = `Hello Iron Fitness Team,\n\nName: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\n\nMessage:\n${message}\n\n---\nSent from Iron Fitness Website`;
  window.location.href = `mailto:${emailTo}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  showToast('✅ Opening your email client — send your message!');
}

// ===== PRICING PLAN SELECTION =====
function selectPlan(plan) {
  document.getElementById('subject').value = 'Membership Inquiry';
  document.getElementById('message').value = `Hi! I'm interested in the ${plan} plan. Please share more details about how to sign up.`;
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  showToast(`✅ ${plan} selected — fill out the form to get started!`);
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
