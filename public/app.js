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
const form=document.querySelector('#rsvp-form');
if (location.hostname.endsWith('.github.io')) {
  form.hidden = true;
  const note = document.createElement('p');
  note.textContent = 'Bạn nhắn trực tiếp cho Khôi hoặc Hiền để báo ngày đến và số người tham dự nhé. Hẹn gặp bạn trong ngày vui!';
  form.before(note);
}
const status=document.querySelector('#form-status');
form.addEventListener('change',()=>{const absent=form.elements.attendance.value==='no';form.elements.guests.disabled=absent;form.elements.date.disabled=absent;});
form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const button=form.querySelector('button[type=submit]');button.disabled=true;status.textContent='Đang gửi lời hẹn…';
  const payload={name:form.elements.name.value,side:form.elements.side.value,attendance:form.elements.attendance.value,date:form.elements.date.value,guests:Number(form.elements.guests.value),message:form.elements.message.value};
  try{const response=await fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!response.ok)throw new Error('Failed');status.textContent='Cảm ơn bạn! Chúng mình đã nhận được lời hẹn và lời chúc của bạn. ♡';form.reset();form.elements.guests.disabled=false;form.elements.date.disabled=false;}
  catch{status.textContent='Chưa gửi được lời hẹn. Bạn vui lòng thử lại hoặc liên hệ trực tiếp với cô dâu, chú rể nhé.';}
  finally{button.disabled=false;}
});
