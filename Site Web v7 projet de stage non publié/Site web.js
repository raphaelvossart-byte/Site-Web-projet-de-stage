// Highlight dynamique au clic sur une nav-item

  const navItems = document.querySelectorAll(".nav-items");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navItems.forEach(el => el.classList.remove("active"));
      item.classList.add("active");
    });
  });

  function changerOnglet(id) {
    document.querySelectorAll('.onglet').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// Image qui défile

let currentIndex = 0;

function showSlide(i) {
    const slides = document.getElementById('slides'); 
    const totalSlides = slides.children.length;

    if (i >= totalSlides) {
        currentIndex = 0;
    } else if (i < 0) { 
        index = totalSlides - 1;
    } else {
        currentIndex = i;
    }

    slides.style.transform = 'translateX(' + (-currentIndex * 100) + '%)';
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

showSlide(currentIndex);

document.addEventListener('keydown', function(event) {
  if (event.key === "ArrowLeft") {
    prevSlide();
  } else if (event.key === "ArrowRight") {
    nextSlide();
  }
});

