// Mobile menu and the highlighted section
const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const sections = [...document.querySelectorAll('main > section')];
function updateHeader() {
  header.classList.toggle('dark', scrollY > 35 || nav.classList.contains('open'));
  const current = sections.filter(section => section.getBoundingClientRect().top <= 140).pop();
  for (const link of nav.children) {
    if (current && link.hash === '#' + current.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
  updateHeader();
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
addEventListener('scroll',updateHeader,{passive:true});
updateHeader();

// Show the local time in India, regardless of the visitor's time zone.
function indiaTime() {
  const time = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata', hour:'2-digit',minute:'2-digit'});
  document.querySelector('#clock').textContent = time.format(new Date()) + ' IST';
}
indiaTime();
setInterval(indiaTime,15000);

document.querySelector('#copy').onclick = async () => {
  const note = document.querySelector('#notice');
  try {
    await navigator.clipboard.writeText('@angshup5');
    note.textContent = 'Copied @angshup5';
  } catch {
    note.textContent = 'Select and copy my username here — @angshup5';
  }
};
