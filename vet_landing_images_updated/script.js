// Entrada suave das seções com IntersectionObserver
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(section => observer.observe(section));

// Tilt Effect interativo no banner (desktop/tablets com ponteiro preciso)
const heroCard = document.querySelector('#heroCard');
if (heroCard && window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const maxTilt = 16;
  heroCard.addEventListener('pointermove', event => {
    const rect = heroCard.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    const glareX = px * 100;
    const glareY = py * 100;
    heroCard.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.035)`;
    heroCard.style.setProperty('--glare-x', `${glareX}%`);
    heroCard.style.setProperty('--glare-y', `${glareY}%`);
    heroCard.querySelector('.tilt-glare').style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.42), transparent 58%)`;
    heroCard.classList.add('is-tilting');
  });
  heroCard.addEventListener('pointerleave', () => {
    heroCard.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)';
    heroCard.classList.remove('is-tilting');
  });
}

// Menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
menuToggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Demonstração de formulário: prepara mensagem para WhatsApp (substitua o número no link abaixo)
document.querySelector('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();
  const phone = '5500000000000'; // substitua pelo telefone real, com código do país e DDD
  const text = `Olá! Meu nome é ${name}. E-mail: ${email}. ${message}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
