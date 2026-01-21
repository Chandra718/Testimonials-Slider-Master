const slides = document.querySelectorAll('.slide, .slide-active');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentIndex = 0;

function updateSlider(index){
    slides.forEach((slide, i) => {
        if(i === index){
            slide.classList.remove('slide');
            slide.classList.add('slide-active');
        } else {
            slide.classList.remove('slide-active');
            slide.classList.add('slide');
        }
    });
}

function showNext(){
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider(currentIndex);
}

function showPrev(){
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider(currentIndex);
}

if(nextBtn) nextBtn.addEventListener('click', showNext);
if(prevBtn) prevBtn.addEventListener('click', showPrev);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
});