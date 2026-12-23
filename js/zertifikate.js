// Zertifikate: Pfeile blaettern im Kreis, Wischen geht direkt ueber das Scrollen
document.querySelectorAll('.certs').forEach(box => {
  const view = box.querySelector('.cert-view'), imgs = [...view.children], label = box.querySelector('.cert-nav p');
  const current = () => Math.round(view.scrollLeft / view.clientWidth);
  let target = 0;
  const show = i => { if (label.textContent !== imgs[i].dataset.name) label.textContent = imgs[i].dataset.name; };
  const go = dir => {
    target = (target + dir + imgs.length) % imgs.length;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    view.scrollTo({ left: target * view.clientWidth, behavior: calm ? 'auto' : 'smooth' });
    show(target);
  };
  box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => go(+b.dataset.dir)));
  view.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(e.key === 'ArrowLeft' ? -1 : 1); }
  });
  // Erst nach dem Ende der Bewegung abgleichen, sonst springt die Beschriftung beim Klicken
  let t;
  view.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { target = current(); show(target); }, 120); });
});
