// Ganti gambar otomatis (kode kamu sebelumnya)
let slides = document.querySelectorAll('.slide');
let current = 0;

function changeSlide() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

setInterval(changeSlide, 4000);

// ======== POPUP HELP DESK ========
const helpdeskBtn = document.getElementById('helpdeskBtn');
const helpdeskModal = document.getElementById('helpdeskModal');
const closeHelpdesk = document.querySelector('.close-btn');

helpdeskBtn.addEventListener('click', () => {
  helpdeskModal.classList.add('active');
});

closeHelpdesk.addEventListener('click', () => {
  helpdeskModal.classList.remove('active');
});

helpdeskModal.addEventListener('click', (e) => {
  if (e.target === helpdeskModal) {
    helpdeskModal.classList.remove('active');
  }
});

// ==================== SIGNUP HANDLER ====================
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const user = {
      username: document.getElementById('newUsername').value.trim(),
      password: document.getElementById('newPassword').value.trim(),
      nama: document.getElementById('nama').value.trim(),
    };

    localStorage.setItem('userData', JSON.stringify(user));
    alert('Pendaftaran berhasil! Silakan login.');
    window.location.href = 'login.html';
  });
}

// ==================== LOGIN HANDLER ====================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (userData && username === userData.username && password === userData.password) {
      localStorage.setItem('isLoggedIn', 'true');
      alert('Login berhasil!');
      window.location.href = 'booking.html';
    } else {
      alert('Username atau password salah!');
    }
  });
}

// ==================== BOOKING BUTTON LOGIC ====================
const bookingBtn = document.getElementById('bookingBtn');
if (bookingBtn) {
  bookingBtn.addEventListener('click', function (e) {
    e.preventDefault();
    if (localStorage.getItem('isLoggedIn') === 'true') {
      window.location.href = 'booking.html';
    } else {
      window.location.href = 'login.html';
    }
  });
}

