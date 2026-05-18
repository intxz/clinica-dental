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

function initBeforeAfterSliders() {
  document.querySelectorAll('[data-ba-compare]').forEach((root) => {
    const viewport = root.querySelector('.ba-card__viewport');
    const handle = root.querySelector('.ba-card__handle');
    if (!viewport) return;

    let dragging = false;

    function getPos() {
      const v = getComputedStyle(root).getPropertyValue('--ba-pos').trim();
      const n = parseFloat(v);
      return Number.isFinite(n) ? n : 50;
    }

    function setPos(pct) {
      const x = Math.max(0, Math.min(100, pct));
      root.style.setProperty('--ba-pos', `${x}%`);
      if (handle) handle.setAttribute('aria-valuenow', String(Math.round(x)));
    }

    function clientToPct(clientX) {
      const rect = viewport.getBoundingClientRect();
      if (rect.width <= 0) return 50;
      return ((clientX - rect.left) / rect.width) * 100;
    }

    viewport.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      setPos(clientToPct(e.clientX));
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      setPos(clientToPct(e.clientX));
    });

    viewport.addEventListener('pointerup', () => {
      dragging = false;
    });

    viewport.addEventListener('pointercancel', () => {
      dragging = false;
    });

    if (handle) {
      handle.addEventListener('keydown', (e) => {
        const step = e.shiftKey ? 15 : 5;
        let p = getPos();
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          e.preventDefault();
          setPos(p - step);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          e.preventDefault();
          setPos(p + step);
        } else if (e.key === 'Home') {
          e.preventDefault();
          setPos(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          setPos(100);
        }
      });
    }
  });
}

initBeforeAfterSliders();

if (totalSlides > 0) {
  setInterval(updateCarousel, 5000);
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('active');
  });
});
