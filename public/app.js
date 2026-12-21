const lightbox = document.querySelector('#lightbox');
const fullPhoto = lightbox.querySelector('img');
let currentPhoto = 1;
function showPhoto(number) {
  currentPhoto = (number + 9) % 10 + 1;
  fullPhoto.src = `assets/photo-${String(currentPhoto).padStart(2,'0')}.webp`;
  fullPhoto.alt = `Ảnh cưới Xuân Khôi và Thu Hiền, ảnh ${currentPhoto} trên 10`;
  lightbox.querySelector('.photo-counter').textContent = `${currentPhoto} / 10`;
}
document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
  showPhoto(Number(button.dataset.photo)); lightbox.showModal(); document.body.classList.add('modal-open');
}));
lightbox.querySelector('.close-lightbox').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('close',()=>document.body.classList.remove('modal-open'));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
lightbox.querySelector('.prev-photo').addEventListener('click',()=>showPhoto(currentPhoto-1));
lightbox.querySelector('.next-photo').addEventListener('click',()=>showPhoto(currentPhoto+1));
document.addEventListener('keydown',e=>{if(lightbox.open){if(e.key==='ArrowLeft')showPhoto(currentPhoto-1);if(e.key==='ArrowRight')showPhoto(currentPhoto+1);}});
