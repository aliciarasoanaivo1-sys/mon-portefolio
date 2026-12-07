// ==========================================
// 1. MODE SOMBRE / CLAIR
// ==========================================

const themeBtn = document.getElementById('theme-btn');

// Vérifier si un thème sombre était déjà sauvegardé
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  themeBtn.textContent = '☀️';
}

// Changer le thème au clic
themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeBtn.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    themeBtn.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});

// ==========================================
// 2. COPIER L'ADRESSE EMAIL EN UN CLIC
// ==========================================

const copyEmailBtn = document.getElementById('copy-email-btn');
const feedbackMsg = document.getElementById('copy-feedback');

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', function () {
    const email = copyEmailBtn.getAttribute('data-email');

    navigator.clipboard.writeText(email).then(function () {
      feedbackMsg.textContent = 'Adresse email copiée : ' + email;

      setTimeout(function () {
        feedbackMsg.textContent = '';
      }, 3000);
    });
  });
}