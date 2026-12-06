const track = document.querySelector('.showcase-track');
const links = document.querySelectorAll('.scene-nav a');

if (track && links.length) {
  links[0].setAttribute('aria-current', 'true');
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const slide = document.getElementById(link.hash.slice(1));
      if (!slide) return;

      event.preventDefault();
      const offset = slide.getBoundingClientRect().left - track.getBoundingClientRect().left;
      track.scrollBy({ left: offset });
      links.forEach((item) => item.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'true');
    });
  });
}
