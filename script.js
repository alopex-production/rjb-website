const menu=document.querySelector('.menu');const nav=document.querySelector('.header nav');
const closeMenu=()=>{nav.removeAttribute('style');menu.setAttribute('aria-expanded','false')};
menu?.addEventListener('click',()=>{
  if(menu.getAttribute('aria-expanded')==='true'){closeMenu();return}
  Object.assign(nav.style,{display:'flex',position:'absolute',top:'70px',left:'0',right:'0',padding:'25px 7vw',background:'#f7f4ef',flexDirection:'column',gap:'20px'});
  menu.setAttribute('aria-expanded','true')
});
nav?.addEventListener('click',e=>{if(e.target.closest('a')&&menu.getAttribute('aria-expanded')==='true')closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
matchMedia('(max-width:800px)').addEventListener('change',closeMenu);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.08});document.querySelectorAll('section').forEach(s=>{s.style.opacity='.001';s.style.transform='translateY(12px)';s.style.transition='opacity .7s ease,transform .7s ease';io.observe(s)});document.head.insertAdjacentHTML('beforeend','<style>section.show{opacity:1!important;transform:none!important}</style>');
