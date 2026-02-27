document.addEventListener('DOMContentLoaded', function() {
  // Simple hero slider
  const slides = Array.from(document.querySelectorAll('.slide'));
  
  if (slides.length) {
    let idx = 0;
    let timer = null;
    
    const show = (i) => {
      slides.forEach(s => s.classList.remove('active'));
      slides[i].classList.add('active');
    };
    
    const next = () => {
      idx = (idx + 1) % slides.length;
      show(idx);
    };
    
    const prev = () => {
      idx = (idx - 1 + slides.length) % slides.length;
      show(idx);
    };
    
    const start = () => {
      if (!timer) {
        timer = setInterval(next, 5000);
      }
    };
    
    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };
    
    // Button controls
    document.querySelectorAll('.slider-btn.next, .slider-btn.prev').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.currentTarget.classList.contains('next')) {
          next();
        } else {
          prev();
        }
        start();
      });
    });
    
    // Pause on hover
    const sliderEl = document.querySelector('.hero-slider');
    sliderEl.addEventListener('mouseenter', stop);
    sliderEl.addEventListener('mouseleave', start);
    
    show(idx);
    start();
  }
  
  // Scroll to top button
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    const onScroll = () => {
      if (window.scrollY > 300) {
        scrollBtn.style.display = 'flex';
      } else {
        scrollBtn.style.display = 'none';
      }
    };
    
    window.addEventListener('scroll', onScroll);
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    onScroll();
  }
});
