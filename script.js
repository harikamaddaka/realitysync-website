// DOM Element Selectors
const joinBtn = document.getElementById('joinBtn');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const loginForm = document.getElementById('loginForm');

const wipModal = document.getElementById('wipModal');
const closeWip = document.getElementById('closeWip');
const wipTitle = document.getElementById('wipTitle');
const productCards = document.querySelectorAll('.product-card');
const footerWipLinks = document.querySelectorAll('.footer-wip');

const exploreBtn = document.getElementById('exploreProductsBtn');
const seeVisionBtn = document.getElementById('seeVisionBtn');
const navItems = document.querySelectorAll('.nav-item');
const newsletterForm = document.getElementById('newsletterForm');

// 1. Open Login Modal on "Join Our Journey" Click
joinBtn.addEventListener('click', () => {
  loginModal.classList.add('active');
});

// 2. Close Login Modal
closeLogin.addEventListener('click', () => {
  loginModal.classList.remove('active');
});

// Submit Login Action
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Logged in successfully!');
  loginModal.classList.remove('active');
  loginForm.reset();
});

// 3. Open WIP Modal for Product Cards & Links
const openWip = (title) => {
  wipTitle.textContent = title;
  wipModal.classList.add('active');
};

productCards.forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    openWip(card.getAttribute('data-title'));
  });
});

footerWipLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openWip(link.getAttribute('data-title'));
  });
});

// 4. Close WIP Modal
closeWip.addEventListener('click', () => {
  wipModal.classList.remove('active');
});

// 5. Scroll and Action Triggers
exploreBtn.addEventListener('click', () => {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

seeVisionBtn.addEventListener('click', () => {
  openWip("RealitySync Vision");
});

// 6. Navigation Tabs
navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// 7. Newsletter Form Handling
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Subscribed to newsletter successfully!');
  newsletterForm.reset();
});

// 8. Close Modals on Backdrop Click or Escape Key
window.addEventListener('click', (e) => {
  if (e.target === loginModal) loginModal.classList.remove('active');
  if (e.target === wipModal) wipModal.classList.remove('active');
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    loginModal.classList.remove('active');
    wipModal.classList.remove('active');
  }
});