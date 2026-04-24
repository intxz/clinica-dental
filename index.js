const track = document.querySelector('.carousel-inner');
const slides = document.querySelectorAll('.slide');
const cards = document.querySelectorAll('.treatment-card');
//tiririri
let currentIndex = 0;
const totalSlides = slides.length;

function updateCarousel() {
  currentIndex++;
  if (currentIndex >= totalSlides) {
    currentIndex = 0;
  }
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function initLocationReviews() {
  const tracks = document.querySelectorAll('.reviews-track');

  tracks.forEach(track => {
    let currentReview = 0;
    const reviews = track.querySelectorAll('.review-item');
    const totalReviews = reviews.length;

    if (totalReviews > 1) {
      setInterval(() => {
        currentReview++;
        if (currentReview >= totalReviews) {
          currentReview = 0;
        }
        // Deslizar de arriba hacia abajo (moviendo el contenedor en el eje Y)
        track.style.transform = `translateY(-${currentReview * 100}%)`;
      }, 15000); // 5 segundos para dar tiempo a leer
    }
  });
}

// Inicializar el carrusel de opiniones
initLocationReviews();

function initFadeCarousel() {
  const fadeSlides = document.querySelectorAll('.fade-slide');
  let currentFade = 0;
  
  if (fadeSlides.length > 1) {
    setInterval(() => {
      fadeSlides[currentFade].classList.remove('active');
      currentFade++;
      if (currentFade >= fadeSlides.length) {
        currentFade = 0;
      }
      fadeSlides[currentFade].classList.add('active');
    }, 15000); // 15 segundos
  }
}

// Inicializar el carrusel de imágenes Antes y Después
initFadeCarousel();

if (totalSlides > 0) {
  setInterval(updateCarousel, 5000);
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('active');
  });
});