// Clique nos cards -> alerta com nome da série
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const titulo = card.querySelector('img').alt;
    alert(`Você clicou em: ${titulo}`);
  });
});

// Clique no botão de login -> alerta
document.getElementById('login').addEventListener('click', () => {
  alert("Tela de login em construção...");
});

// ===== MENU HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  // animação hamburguer em X
  hamburger.classList.toggle('open');
});
