let currentIndex = 0;
const images = document.querySelectorAll('.slider img');
setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    document.querySelector('.slider').style.transform = `translateX(-${currentIndex * 100}%)`;
}, 3000);



const plusBtn1 = document.getElementById('plusBtn1');
const infoBox1 = document.getElementById('infoBox1');

plusBtn1.onclick = () => {
    plusBtn1.classList.toggle('active');
    infoBox1.classList.toggle('show');
};
