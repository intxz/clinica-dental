const track = document.querySelector('.carousel-inner'); 
const slides = document.querySelectorAll('.slide');

let currentIndex = 0;
const totalSlides = slides.length;

function updateCarousel() {
  currentIndex++;
  if (currentIndex >= totalSlides) {
    currentIndex = 0;
  }
  // Desplazamiento horizontal relativo al ancho del contenedor
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

if (totalSlides > 0) {
  setInterval(updateCarousel, 5000);
}