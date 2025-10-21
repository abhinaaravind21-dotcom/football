function bookTicket(event) {
  event.preventDefault();
  const message = document.getElementById('message');
  message.textContent = "🎉 Your ticket has been booked successfully!";
  message.style.color = "#00ff88";
  message.style.fontWeight = "bold";
}

// 🌟 Smooth Scroll Reveal Animation
const fadeElements = document.querySelectorAll('.fade-in, .slide-up');

function revealOnScroll() {
  fadeElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // trigger on load

// 🌈 Button hover sound or glow effect
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
  button.addEventListener('mouseover', () => {
    button.style.boxShadow = "0 0 20px #00ffcc";
  });
  button.addEventListener('mouseout', () => {
    button.style.boxShadow = "";
  });
});

// 🏃 Fun bounce effect on logo click
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('click', () => {
    logo.style.transform = 'scale(1.3) rotate(10deg)';
    setTimeout(() => logo.style.transform = '', 300);
  });
}

const hero = document.querySelector('.hero');

hero.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;
  hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

// Smooth scroll animation and reveal on scroll
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".hero, .players, .ticket-form");

  const revealOnScroll = () => {
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // run once when page loads
});
