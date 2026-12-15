const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
if(menuButton&&navLinks){
  menuButton.addEventListener('click',()=>{
    const open=navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Open navigation');
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const video=document.querySelector('.hero-video');
if(video){
  video.controls=false;
  video.muted=true;
  video.loop=true;
  video.playsInline=true;
  const keepPlaying=()=>{if(video.paused){const attempt=video.play();if(attempt&&typeof attempt.catch==='function')attempt.catch(()=>{});}};
  keepPlaying();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)keepPlaying();});
}