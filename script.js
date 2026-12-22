const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Portfolio filtering
const filters = document.querySelectorAll('.filter');
const galleryItems = [...document.querySelectorAll('.gallery-item')];
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    galleryItems.forEach(item => {
      const visible = selected === 'all' || item.dataset.category === selected;
      item.classList.toggle('hidden', !visible);
    });
  });
});

// Accessible image lightbox with next / previous navigation
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const visibleGalleryItems = () => galleryItems.filter(item => !item.classList.contains('hidden'));
let currentImageIndex = 0;
function showLightbox(index) {
  const items = visibleGalleryItems();
  if (!items.length) return;
  currentImageIndex = (index + items.length) % items.length;
  const item = items[currentImageIndex];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector('img').alt;
  lightboxCaption.textContent = item.querySelector('span').textContent;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
galleryItems.forEach(item => item.addEventListener('click', () => {
  showLightbox(visibleGalleryItems().indexOf(item));
}));
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => showLightbox(currentImageIndex - 1));
document.getElementById('lightboxNext').addEventListener('click', () => showLightbox(currentImageIndex + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showLightbox(currentImageIndex - 1);
  if (event.key === 'ArrowRight') showLightbox(currentImageIndex + 1);
});

// Scroll reveal and back-to-top
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 550);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.getElementById('year').textContent = new Date().getFullYear();

// Booking enquiry: validate and open WhatsApp with a pre-filled message
const bookingForm = document.getElementById('bookingForm');
const formError = document.getElementById('formError');
bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  formError.textContent = '';
  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.replace(/\D/g, '');
  const eventType = document.getElementById('eventType').value;
  const eventDate = document.getElementById('eventDate').value || 'Not decided yet';
  const message = document.getElementById('message').value.trim();

  if (name.length < 2) {
    formError.textContent = 'Please enter your name (at least 2 characters).';
    document.getElementById('customerName').focus();
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    formError.textContent = 'Please enter a valid 10-digit Indian mobile number.';
    document.getElementById('customerPhone').focus();
    return;
  }
  if (!eventType) {
    formError.textContent = 'Please select your event type.';
    document.getElementById('eventType').focus();
    return;
  }

  const enquiry = `Hello SUNNY STUDIO,\n\nI would like to enquire about photography services.\n\nName: ${name}\nPhone: ${phone}\nEvent Type: ${eventType}\nEvent Date: ${eventDate}\nMessage: ${message || 'No additional message'}\n\nPlease share availability and details.`;
  const whatsappUrl = `https://wa.me/919873030534?text=${encodeURIComponent(enquiry)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

document.getElementById('eventDate').min = new Date().toISOString().split('T')[0];
