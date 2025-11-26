function updateClock(){
  const clock = document.getElementById('clock');
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  clock.textContent = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')} ${ampm}`;
}

setInterval(updateClock, 1000);
updateClock();

(function(){
  const slides = document.querySelectorAll('.slide');
  let activeIndex = 0;
  let slideInterval = setInterval(nextSlide, 5000);

  function nextSlide(){
    slides[activeIndex].classList.remove('active');
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add('active');
  }

  const sliderWrapper = document.querySelector('.slider-wrapper');
  sliderWrapper.addEventListener('mouseenter', ()=> clearInterval(slideInterval));
  sliderWrapper.addEventListener('mouseleave', ()=> slideInterval = setInterval(nextSlide, 5000));

})();
