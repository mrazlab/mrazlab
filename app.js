const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
if(menu&&nav){menu.addEventListener('click',()=>{const isOpen=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!isOpen));nav.classList.toggle('open',!isOpen);});}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
