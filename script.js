// Fast hardcoded anime gallery — update file names here to match your downloaded images.

const gallery = document.getElementById('gallery');
const catButtons = document.querySelectorAll('.cat');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCaption = document.getElementById('lb-caption');
const lbClose = document.querySelector('.lb-close');
const lbPrev = document.querySelector('.lb-prev');
const lbNext = document.querySelector('.lb-next');

const DATA = {
  naruto: [
    {file: 'naruto.jpg', name: 'Naruto Uzumaki'},
    {file: 'sasuke.jpg', name: 'Sasuke Uchiha'},
    {file: 'sakura.jpg', name: 'Sakura Haruno'},
    {file: 'kakashi.jpg', name: 'Kakashi Hatake'},
    {file: 'itachi.jpg', name: 'Itachi Uchiha'},
    {file: 'madara.jpg', name: 'Madara Uchiha'},
    {file: 'obito.jpg', name: 'Obito Uchiha'},
    {file: 'minato.jpg', name: 'Minato Uzumaki'}
  ],
  onepiece: [
    {file: 'luffy.jpg', name: 'Monkey D. Luffy'},
    {file: 'zoro.jpg', name: 'Roronoa Zoro'},
    {file: 'nami.jpg', name: 'Nami'},
    {file: 'sanji.jpg', name: 'Sanji'},
    {file: 'robin.jpg', name: 'Nico Robin'},
    {file: 'usopp.jpg', name: 'Usopp'},
    {file: 'chopper.jpg', name: 'Tony Tony Chopper'},
    {file: 'brook.jpg', name: 'Brook'}
  ],
  attackontitan: [
    {file: 'eren.jpg', name: 'Eren Yeager'},
    {file: 'mikasa.jpg', name: 'Mikasa Ackerman'},
    {file: 'armin.jpg', name: 'Armin Arlert'},
    {file: 'levi.jpg', name: 'Levi Ackerman'},
    {file: 'hange.jpg', name: 'Hange Zoe'},
    {file: 'reiner.jpg', name: 'Reiner Braun'},
    {file: 'zeke.jpg', name: 'Zeke Yeager'},
    {file: 'erwin.jpg', name: 'Erwin Smith'}
  ],
  demonslayer: [
    {file: 'tanjiro.jpg', name: 'Tanjiro Kamado'},
    {file: 'nezuko.jpg', name: 'Nezuko Kamado'},
    {file: 'zenitsu.jpg', name: 'Zenitsu Agatsuma'},
    {file: 'inosuke.jpg', name: 'Inosuke Hashibira'},
    {file: 'giyu.jpg', name: 'Giyu Tomioka'},
    {file: 'akaza.jpg', name: 'Akaza'},
    {file: 'muzan.jpg', name: 'Muzan'},
    {file: 'uzui.jpg', name: 'Tengen Uzui'}
  ],
  myheroacademia: [
    {file: 'deku.jpg', name: 'Izuku Midoriya'},
    {file: 'bakugo.jpg', name: 'Katsuki Bakugo'},
    {file: 'todoroki.jpg', name: 'Shoto Todoroki'},
    {file: 'uraraka.jpg', name: 'Ochaco Uraraka'},
    {file: 'iida.jpg', name: 'Tenya Iida'},
    {file: 'kirishima.jpg', name: 'Eijiro Kirishima'},
    {file: 'mina.jpg', name: 'Mina Ashido'},
    {file: 'allmight.jpg', name: 'All Might'}
  ]
};

// Build a flat list for "all"
const ALL = Object.keys(DATA).flatMap(key => DATA[key].map(item => ({...item, category: key})));

// state
let filtered = ALL.slice();
let currentIndex = 0; // index inside filtered (not ALL)
let activeCategory = 'all';

// safe path builder (images folder)
function imgPath(category, file){
  if(category === 'all') {
    // file is in item with category present in filtered
    return `images/${file.category || ''}/${file.file || file}`; // fallback (not used normally)
  }
  return `images/${category}/${file}`;
}

// render gallery from a list of items (items are objects with file & name & category)
function render(items){
  gallery.innerHTML = '';
  items.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'item';
    // compute src path: if item has category use it, otherwise use activeCategory
    const src = `images/${it.category || activeCategory}/${it.file}`;
    div.innerHTML = `
      <img src="${src}" alt="${escapeHtml(it.name)}" loading="lazy" data-index="${idx}">
      <div class="caption">${escapeHtml(it.name)}</div>
    `;
    gallery.appendChild(div);
  });
}

// escape helper
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

// load category
function loadCategory(cat){
  activeCategory = cat;
  if(cat === 'all'){
    filtered = ALL.slice();
  } else {
    filtered = DATA[cat].map(it => ({...it, category: cat}));
  }
  // show
  render(filtered);
}

// click handler (open lightbox)
gallery.addEventListener('click', (e) => {
  const img = e.target.closest('img');
  if(!img) return;
  currentIndex = Number(img.dataset.index);
  openLB(currentIndex);
});

// open lightbox
function openLB(index){
  if(index < 0 || index >= filtered.length) return;
  currentIndex = index;
  const item = filtered[currentIndex];
  const src = `images/${item.category}/${item.file}`;
  lbImg.style.opacity = 0;
  // fade-in trick
  lbImg.onload = ()=> lbImg.style.opacity = 1;
  lbImg.src = src;
  lbCaption.textContent = item.name;
  lightbox.setAttribute('aria-hidden','false');
}

// close
function closeLB(){ lightbox.setAttribute('aria-hidden','true'); }

// prev/next within filtered
function showPrev(){
  if(!filtered.length) return;
  currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
  openLB(currentIndex);
}
function showNext(){
  if(!filtered.length) return;
  currentIndex = (currentIndex + 1) % filtered.length;
  openLB(currentIndex);
}

// wire category buttons
catButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    catButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const c = btn.dataset.cat;
    loadCategory(c);
  });
});

// lightbox controls
document.querySelector('.lb-close').addEventListener('click', closeLB);
document.querySelector('.lb-prev').addEventListener('click', showPrev);
document.querySelector('.lb-next').addEventListener('click', showNext);

// click outside to close
lightbox.addEventListener('click', (e)=>{
  if(e.target === lightbox) closeLB();
});

// keyboard
document.addEventListener('keydown', (e)=>{
  if(lightbox.getAttribute('aria-hidden') === 'false'){
    if(e.key === 'ArrowLeft') showPrev();
    if(e.key === 'ArrowRight') showNext();
    if(e.key === 'Escape') closeLB();
  }
});

// initial
loadCategory('all');
