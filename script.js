const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('.section, .hero');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();

    const id = link.getAttribute('href').substring(1);

    navLinks.forEach(l => l.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));

    link.classList.add('active');
    document.getElementById(id).classList.add('active');
  });
});