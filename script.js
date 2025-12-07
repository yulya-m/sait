let burgerMenu = document.getElementById('burgerMenu');
let navMenu = document.getElementById('navMenu');
burgerMenu.addEventListener('click', function(){
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});
navMenu.addEventListener('click', function(){
    burgerMenu.classList.remove('active');
    navMenu.classList.remove('active');
});

let sendBtn = document.querySelector('.send_message');
sendBtn.addEventListener('click', function(){
    confirm('Подтвердить отправку данных?');
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
        document.getElementById('message').value = '';
});

let letsTalkBtn = document.getElementById('lets');
let talkModal = document.getElementById('talkModal');
letsTalkBtn.addEventListener('click', function(){
    talkModal.style.display = 'block';
});
window.addEventListener('click', function(event){
    if(event.target == talkModal){
        talkModal.style.display = 'none';
    }
});

let currentSlide = 0;
let sliders = document.querySelectorAll('.slide');
let prevBtn = document.querySelector('.portfolio .btn1');
let nextBtn = document.querySelector('.portfolio .btn2');
function showSlide(n){
    sliders.forEach(slide =>{
        slide.classList.remove('active');
    });
    sliders[n].classList.add('active');
    currentSlide = n;
}
nextBtn.addEventListener('click', function(){
    let nextSlide = currentSlide + 1;
    if(nextSlide >= sliders.length){
        nextSlide = 0;
    }
    showSlide(nextSlide);
});
prevBtn.addEventListener('click', function(){
    let prevSlide = currentSlide - 1;
    if(prevSlide < 0){
        prevSlide = sliders.length - 1;
    }
    showSlide(prevSlide);
});