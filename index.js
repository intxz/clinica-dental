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

if (totalSlides > 0) {
  setInterval(updateCarousel, 5000);
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('active');
  });
});