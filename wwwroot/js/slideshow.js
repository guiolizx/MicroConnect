const buttonsSlideshow = document.querySelectorAll(".ballButton");
const images = document.querySelectorAll(".headerImage");

let currentIndex = 0;
const intervalTime = 4000; 
const intervalTimeAfterClick = 8000;

let slideshowInterval = null;

function showImage(index) {
  images[currentIndex].classList.remove("active");
  buttonsSlideshow[currentIndex].classList.remove("selected");

  currentIndex = index;

  images[currentIndex].classList.add("active");
  buttonsSlideshow[currentIndex].classList.add("selected");
}

function startAutoSlide(delay = intervalTime) {
  clearInterval(slideshowInterval);
  slideshowInterval = setInterval(() => {
    const nextIndex = (currentIndex + 1) % images.length;
    showImage(nextIndex);
  }, delay);
}


buttonsSlideshow.forEach((ballButton, i) => {
  ballButton.addEventListener("click", () => {
    clearInterval(slideshowInterval);

    showImage(i);

    startAutoSlide(intervalTimeAfterClick);
  });
});

const slideshowTrack = document.querySelector(".slideshow > div");
if (slideshowTrack && images.length > 0) {
  slideshowTrack.addEventListener("click", (event) => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;

    const rect = slideshowTrack.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;

    if (offsetX <= 32) {
      clearInterval(slideshowInterval);
      const prevIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(prevIndex);
      startAutoSlide(intervalTimeAfterClick);
    } else if (offsetX >= rect.width - 32) {
      clearInterval(slideshowInterval);
      const nextIndex = (currentIndex + 1) % images.length;
      showImage(nextIndex);
      startAutoSlide(intervalTimeAfterClick);
    }
  });
}

startAutoSlide(intervalTime);