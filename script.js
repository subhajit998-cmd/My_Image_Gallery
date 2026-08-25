const photos = [
  { id: 1,  cat: 'nature',  title: 'Fog Line',        seed: 'nature1',  meta: 'f/2.8 · 1/250 · ISO 200' },
  { id: 2,  cat: 'urban',   title: 'Concrete Grid',    seed: 'urban1',   meta: 'f/8 · 1/500 · ISO 100' },
  { id: 3,  cat: 'portrait',title: 'Half Light',       seed: 'portrait1',meta: 'f/1.8 · 1/125 · ISO 400' },
  { id: 4,  cat: 'street',  title: 'Crosswalk',        seed: 'street1',  meta: 'f/5.6 · 1/1000 · ISO 200' },
  { id: 5,  cat: 'nature',  title: 'Low Tide',         seed: 'nature2',  meta: 'f/11 · 1/60 · ISO 100' },
  { id: 6,  cat: 'urban',   title: 'Stairwell',        seed: 'urban2',   meta: 'f/4 · 1/200 · ISO 320' },
  { id: 7,  cat: 'street',  title: 'Corner Store',     seed: 'street2',  meta: 'f/2.8 · 1/320 · ISO 200' },
  { id: 8,  cat: 'portrait',title: 'Window Seat',      seed: 'portrait2',meta: 'f/2.2 · 1/160 · ISO 250' },
  { id: 9,  cat: 'nature',  title: 'Ridge Line',       seed: 'nature3',  meta: 'f/9 · 1/125 · ISO 100' },
  { id: 10, cat: 'urban',   title: 'Overpass',         seed: 'urban3',   meta: 'f/6.3 · 1/400 · ISO 160' },
  { id: 11, cat: 'street',  title: 'Late Bus',         seed: 'street3',  meta: 'f/3.5 · 1/250 · ISO 400' },
  { id: 12, cat: 'portrait',title: 'Doorway',          seed: 'portrait3',meta: 'f/2 · 1/200 · ISO 200' },
  { id: 13, cat: 'nature',  title: 'Treeline',         seed: 'nature4',  meta: 'f/8 · 1/250 · ISO 100' },
  { id: 14, cat: 'urban',   title: 'Loading Dock',     seed: 'urban4',   meta: 'f/5 · 1/320 · ISO 200' },
  { id: 15, cat: 'street',  title: 'Rain, 6pm',        seed: 'street4',  meta: 'f/2.8 · 1/160 · ISO 640' },
  { id: 16, cat: 'portrait',title: 'Backlit',          seed: 'portrait4',meta: 'f/1.4 · 1/500 · ISO 100' },
];

function imgUrl(seed, w, h){
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

const categories = ['all', ...new Set(photos.map(p => p.cat))];
const filtersEl = document.getElementById('filters');
const galleryEl = document.getElementById('gallery');

let activeCat = 'all';
let visiblePhotos = photos;

function renderFilters(){
  filtersEl.innerHTML = categories.map(cat =>
    `<button class="filter-btn ${cat === activeCat ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
  ).join('') + `<span class="count" id="countLabel"></span>`;

  filtersEl.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      renderFilters();
      renderGallery();
    });
  });
  updateCount();
}

function updateCount(){
  const label = document.getElementById('countLabel');
  if(label) label.textContent = `${visiblePhotos.length} frame${visiblePhotos.length === 1 ? '' : 's'}`;
}

function renderGallery(){
  visiblePhotos = activeCat === 'all' ? photos : photos.filter(p => p.cat === activeCat);
  updateCount();

  galleryEl.innerHTML = visiblePhotos.map((p, i) => `
    <div class="frame" data-index="${i}" style="animation-delay:${i * 0.03}s">
      <span class="frame-tag">${p.cat}</span>
      <img src="${imgUrl(p.seed, 500, 620)}" alt="${p.title}" loading="lazy">
      <div class="frame-info">
        <div class="num">#${String(p.id).padStart(2,'0')}</div>
        <div class="title">${p.title}</div>
      </div>
    </div>
  `).join('');

  galleryEl.querySelectorAll('.frame').forEach(frame => {
    frame.addEventListener('click', () => openLightbox(parseInt(frame.dataset.index)));
  });
}

/* ===== Lightbox ===== */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbMeta = document.getElementById('lbMeta');
const lbIndex = document.getElementById('lbIndex');
let currentIndex = 0;

function openLightbox(index){
  currentIndex = index;
  showLightboxImage();
  lightbox.classList.add('open');
}

function showLightboxImage(){
  const p = visiblePhotos[currentIndex];
  lbImg.classList.remove('show');
  const newSrc = imgUrl(p.seed, 1200, 900);
  const preload = new Image();
  preload.onload = () => {
    lbImg.src = newSrc;
    requestAnimationFrame(() => lbImg.classList.add('show'));
  };
  preload.src = newSrc;
  lbTitle.textContent = p.title;
  lbMeta.textContent = p.meta;
  lbIndex.textContent = `${String(currentIndex + 1).padStart(2,'0')} / ${String(visiblePhotos.length).padStart(2,'0')}`;
}

function closeLightbox(){
  lightbox.classList.remove('open');
}

function nextImage(){
  currentIndex = (currentIndex + 1) % visiblePhotos.length;
  showLightboxImage();
}
function prevImage(){
  currentIndex = (currentIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
  showLightboxImage();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbNext').addEventListener('click', nextImage);
document.getElementById('lbPrev').addEventListener('click', prevImage);
lightbox.addEventListener('click', e => {
  if(e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowRight') nextImage();
  if(e.key === 'ArrowLeft') prevImage();
});

renderFilters();
renderGallery();
