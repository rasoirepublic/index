const gallery = document.querySelector('.gallery');
const track = gallery.querySelector('.food-track');
for (const [name, file] of restaurant.foodGallery) {
  const figure = document.createElement('figure');
  const photo = new Image();
  photo.src = 'images/' + file + '.jpg';
  photo.alt = '';
  photo.loading = 'lazy';
  const caption = document.createElement('figcaption');
  caption.textContent = name;
  figure.append(photo, caption);
  track.append(figure);
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const scene = hero.querySelector('.scene');
let pending = false;
function paintScroll() {
  pending = false;
  if (reduced.matches) {
    track.style.transform = '';
    scene.style.transform = '';
    return;
  }
  const height = document.documentElement.clientHeight;
  const box = gallery.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, (height - box.top) / (height + box.height)));
  const travel = Math.max(0, track.scrollWidth - gallery.clientWidth);
  track.style.transform = 'translate3d(' + (-travel * progress) + 'px,0,0)';
  const rise = Math.max(0, Math.min(hero.offsetHeight, -hero.getBoundingClientRect().top));
  scene.style.transform = 'translate3d(0,' + (rise * (innerWidth < 650 ? .07 : .17)) + 'px,0)';
}
function schedulePaint() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(paintScroll);
  }
}
addEventListener('scroll', schedulePaint, {passive:true});
addEventListener('resize', schedulePaint);
reduced.addEventListener('change', () => {
  if (reduced.matches) { playing = false; clock(); }
  schedulePaint();
});
paintScroll();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    }
  }, {threshold:0.08});
  function watch(node) {
    node.classList.add('scroll-reveal');
    observer.observe(node);
  }
  document.querySelectorAll('.item, .photo, #story article, .experience, .note blockquote').forEach(watch);
  new MutationObserver(changes => {
    for (const change of changes) {
      change.removedNodes.forEach(node => observer.unobserve(node));
      change.addedNodes.forEach(watch);
    }
  }).observe(document.querySelector('#items'), {childList:true});
}
