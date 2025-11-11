/* =========================================================
   Volaille Express — JS Complet Luxe Doré (v3)
   - 15 produits, catégories, carrousel auto + flèches
   - Panier (localStorage), checkout simulé
   - Effets: fly-to-cart, confetti, toasts, reveal
   ========================================================= */
   // -------------------- Données Produits --------------------
  
const PRODUCTS = [
    // Poulets (5)
    { id:'p1',  name:'Poulet Fermier Doré',      price:7500,  emoji:'🐔', category:'poulets', img:'poulet1.jpg', badge:'Vedette' },
    { id:'p4',  name:'Poulet Citronné',          price:8000,  emoji:'🐔', category:'poulets', img:'poulet2.jpg' },
    { id:'p5',  name:'Poulet Épicé',             price:9500,  emoji:'🐔', category:'poulets', img:'poulet3.jpg' },
    { id:'p6',  name:'Poulet Grillé',            price:10000, emoji:'🐔', category:'poulets', img:'poulet4.jpg' },
    { id:'p7',  name:'Poulet Royal',             price:12000, emoji:'🐔', category:'poulets', img:'poulet5.jpg' },
  
    // Œufs (5)
    { id:'p2',  name:'Œufs Bio Prestige (12)',   price:2000,  emoji:'🥚', category:'oeufs',   img:'oeufs1.jpg',  badge:'Vedette' },
    { id:'p8',  name:'Œufs Plein Air (12)',      price:2500,  emoji:'🥚', category:'oeufs',   img:'oeufs2.jpg' },
    { id:'p9',  name:'Œufs Fermiers (12)',       price:2800,  emoji:'🥚', category:'oeufs',   img:'oeufs3.jpg' },
    { id:'p10', name:'Œufs Dorés (12)',          price:3000,  emoji:'🥚', category:'oeufs',   img:'oeufs4.jpg' },
    { id:'p11', name:'Œufs Premium (12)',        price:3500,  emoji:'🥚', category:'oeufs',   img:'oeufs5.jpg' },
  
    // Dindes (5)
    { id:'p3',  name:'Dinde Royale',             price:10000, emoji:'🦃', category:'dindes',  img:'dinde1.jpg',  badge:'Vedette' },
    { id:'p12', name:'Dinde Gratinée',           price:12500, emoji:'🦃', category:'dindes',  img:'dinde2.jpg' },
    { id:'p13', name:'Dinde Épicée',             price:13000, emoji:'🦃', category:'dindes',  img:'dinde3.jpg' },
    { id:'p14', name:'Dinde de Noël',            price:14000, emoji:'🦃', category:'dindes',  img:'dinde4.jpg' },
    { id:'p15', name:'Dinde Prestige',           price:15000, emoji:'🦃', category:'dindes',  img:'dinde5.jpg' },
  ];
  
  // Produits vedettes pour le carrousel d’accueil (3)
  const FEATURED_IDS = ['p1', 'p2', 'p3'];
  
  // ----------------------- Utils ----------------------------
  const STORAGE_KEY = 've_cart_v3';
  const fmt = (x) => new Intl.NumberFormat('fr-FR', { style:'currency', currency:'XAF', maximumFractionDigits:0 }).format(x);
  const $  = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
  
  function getCart(){
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  }
  function saveCart(cart){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
  }
  function updateCartCount(){
    const n = getCart().reduce((s,i)=> s+i.qty, 0);
    $$('.cart-count').forEach(el => el.textContent = n);
  }
  
  // --------------------- Panier actions ---------------------
  function addToCart(id, btn=null, emoji='🐔'){
    const cart = getCart();
    const i = cart.findIndex(x=>x.id===id);
    if(i>-1) cart[i].qty += 1; else cart.push({id, qty:1});
    saveCart(cart);
  
    // Effets
    if(btn){ flyToCart(btn, emoji); confettiBurst(btn); toast(`${getP(id).name} ajouté !`); }
    renderCart();      // si on est sur cart.html
    renderCheckout();  // si on est sur checkout.html
  }
  function setQty(id, qty){
    const cart = getCart();
    const i = cart.findIndex(x=>x.id===id);
    if(i>-1){
      cart[i].qty = Math.max(0, qty);
      if(cart[i].qty===0) cart.splice(i,1);
      saveCart(cart);
      renderCart(); renderCheckout();
    }
  }
  function removeFromCart(id){
    saveCart(getCart().filter(x=>x.id!==id));
    renderCart(); renderCheckout();
  }
  function clearCart(){
    localStorage.removeItem(STORAGE_KEY);
    updateCartCount();
    renderCart(); renderCheckout();
  }
  
  // ---------------------- Effets WOW ------------------------
  function flyToCart(btn, emoji){
    const icon = $('.logo .mark'); if(!icon) return;
    const clone = document.createElement('div');
    clone.textContent = emoji;
    clone.style.position='fixed'; clone.style.fontSize='32px'; clone.style.zIndex=9999;
    const r = btn.getBoundingClientRect(); clone.style.left=r.left+'px'; clone.style.top=r.top+'px';
    document.body.appendChild(clone);
    const dest = icon.getBoundingClientRect();
    clone.animate([
      { transform:'translate(0,0) scale(1)', opacity:1 },
      { transform:`translate(${dest.left-r.left}px,${dest.top-r.top}px) scale(.3)`, opacity:0.1 }
    ], { duration:900, easing:'ease-in-out' });
    setTimeout(()=>clone.remove(), 920);
  }
  function confettiBurst(btn){
    const base = btn.getBoundingClientRect();
    for(let i=0;i<18;i++){
      const c=document.createElement('div'); c.className='confetti';
      c.style.left = (base.left + btn.offsetWidth/2) + 'px';
      c.style.top  = base.top + 'px';
      c.style.background = Math.random()>.5 ? '#d4af37' : '#f8e6a0';
      document.body.appendChild(c);
      c.animate([
        { transform:'translate(0,0) rotate(0)', opacity:1 },
        { transform:`translate(${(Math.random()*2-1)*120}px, ${-120 - Math.random()*60}px) rotate(${90+Math.random()*360}deg)`, opacity:0 }
      ], { duration:900+Math.random()*500, easing:'ease-out' });
      setTimeout(()=>c.remove(), 1500);
    }
  }
  function toast(text){
    const t = document.createElement('div');
    t.textContent = text;
    Object.assign(t.style, {
      position:'fixed', left:'50%', top:'20px', transform:'translateX(-50%)',
      background:'linear-gradient(90deg,#fff8b8,#fff1a7)',
      border:'2px solid rgba(212,175,55,.5)', padding:'10px 14px',
      borderRadius:'12px', fontWeight:'900', zIndex:1300
    });
    document.body.appendChild(t);
    t.animate([{opacity:0, transform:'translate(-50%,-8px)'},{opacity:1, transform:'translate(-50%,0)'}], {duration:200, easing:'ease-out'});
    setTimeout(()=>{ t.animate([{opacity:1},{opacity:0}], {duration:250}); setTimeout(()=>t.remove(), 260); }, 1200);
  }
  
  // ---------------------- Rendus UI -------------------------
  const getP = (id) => PRODUCTS.find(p=>p.id===id);
  
  // Accueil : carrousel des vedettes + (optionnel) grille vedettes
  function renderHome(){
    renderCarousel();   // construit le carrousel si présent
    // Grille “vedettes” auto si un conteneur existe: .grid[data-grid="shop"]
    const grid = $('.grid[data-grid="shop"]');
    if(grid){
      const featured = FEATURED_IDS.map(getP);
      grid.innerHTML = featured.map(cardHTML).join('');
      revealOnScroll(grid.querySelectorAll('.card'));
    }
  }
  
  // Carrousel auto + flèches (Accueil)
  function renderCarousel(){
    const track = $('.carousel-track');
    if(!track) return;
  
    // Construire les slides à partir des vedettes (pour éviter le décalage HTML)
    track.innerHTML = FEATURED_IDS.map(id=>{
      const p = getP(id);
      return `
        <div class="slide">
          <img src="images/${p.img}" alt="${p.name}">
          <h3>${p.name} ${p.badge?`<span class="badge">${p.badge}</span>`:''}</h3>
          <p>${fmt(p.price)}</p>
          <button class="btn" onclick="addToCart('${p.id}', this, '${p.emoji}')">Ajouter au panier</button>
        </div>`;
    }).join('');
  
    const slides = $$('.slide', track);
    slides.forEach((s, i)=> s.style.transform = `translateX(${100*i}%)`);
  
    const prevBtn = $('.carousel-btn.prev');
    const nextBtn = $('.carousel-btn.next');
    let index = 0, timer;
  
    const update = (i) => slides.forEach((s, j)=> s.style.transform = `translateX(${100*(j-i)}%)`);
    const next = () => { index = (index+1)%slides.length; update(index); };
    const prev = () => { index = (index-1+slides.length)%slides.length; update(index); };
  
    nextBtn && nextBtn.addEventListener('click', next);
    prevBtn && prevBtn.addEventListener('click', prev);
  
    const start = () => timer = setInterval(next, 3000);
    const stop  = () => clearInterval(timer);
    start();
  
    // Pause au survol (desktop) / focus
    const carousel = $('.carousel');
    if(carousel){
      carousel.addEventListener('mouseenter', stop);
      carousel.addEventListener('mouseleave', start);
      carousel.addEventListener('focusin', stop);
      carousel.addEventListener('focusout', start);
      // Swipe mobile
      let sx=null;
      carousel.addEventListener('touchstart', e=> sx = e.touches[0].clientX, {passive:true});
      carousel.addEventListener('touchend', e=>{
        if(sx==null) return;
        const dx = e.changedTouches[0].clientX - sx;
        if(Math.abs(dx)>30){ dx<0 ? next() : prev(); }
        sx=null;
      }, {passive:true});
    }
  }
  
  // Boutique : 3 catégories (rendu dynamique)
  function renderShop(){
    // Permet deux architectures:
    //  A) trois conteneurs par id (#cat-poulets, #cat-oeufs, #cat-dindes)
    //  B) conteneurs .category-grid avec data-cat="poulets|oeufs|dindes"
    const map = {
      poulets: $('#cat-poulets') || $('.category-grid[data-cat="poulets"]'),
      oeufs:   $('#cat-oeufs')   || $('.category-grid[data-cat="oeufs"]'),
      dindes:  $('#cat-dindes')  || $('.category-grid[data-cat="dindes"]'),
    };
    const exists = Object.values(map).some(Boolean);
    if(!exists) return;
  
    ['poulets','oeufs','dindes'].forEach(cat=>{
      const host = map[cat];
      if(!host) return;
      const subset = PRODUCTS.filter(p=>p.category===cat);
      host.innerHTML = subset.map(p=> cardHTML(p, true)).join('');
      revealOnScroll(host.querySelectorAll('.card'));
    });
  }
  
  // Panier : liste + total
  function renderCart(){
    const list = $('#cart-list'); const totalEl = $('#cart-total');
    if(!list || !totalEl) return;
  
    const cart = getCart();
    if(cart.length===0){
      list.innerHTML = `<div class="frame">Ton panier est vide — <a href="shop.html" class="btn" style="margin-left:8px">Aller à la boutique</a></div>`;
      totalEl.textContent = fmt(0);
      return;
    }
  
    let total = 0;
    list.innerHTML = cart.map(item=>{
      const p = getP(item.id); const line = p.price * item.qty; total += line;
      return `
        <div class="line">
          <div style="display:flex; align-items:center; gap:12px">
            <div class="card-head" style="width:60px;height:60px;font-size:30px;border-radius:12px">${p.emoji}</div>
            <div>
              <div style="font-weight:900">${p.name}</div>
              <div style="color:var(--muted)">${fmt(p.price)}</div>
            </div>
          </div>
          <div class="qty">
            <button class="btn ghost" onclick="setQty('${p.id}', ${item.qty-1})">−</button>
            <strong>${item.qty}</strong>
            <button class="btn" onclick="setQty('${p.id}', ${item.qty+1})">＋</button>
          </div>
          <div style="min-width:120px; text-align:right; font-weight:900">${fmt(line)}</div>
          <button class="btn ghost" onclick="removeFromCart('${p.id}')">Supprimer</button>
        </div>`;
    }).join('');
    totalEl.textContent = fmt(total);
  }
  
  // Checkout : résumé + total
  function renderCheckout(){
    const sum = $('#checkout-summary'); const totalNode = $('#checkout-total');
    if(!sum || !totalNode) return;
  
    const cart = getCart();
    if(cart.length===0){
      sum.innerHTML = `<div class="frame">Panier vide — <a href="shop.html" class="btn" style="margin-left:8px">Ajouter des produits</a></div>`;
      totalNode.textContent = fmt(0);
      return;
    }
  
    let total = 0;
    sum.innerHTML = cart.map(item=>{
      const p = getP(item.id); const line = p.price * item.qty; total += line;
      return `<div class="line"><div>${p.name} × <strong>${item.qty}</strong></div><div style="font-weight:900">${fmt(line)}</div></div>`;
    }).join('');
    totalNode.textContent = fmt(total);
  }
  
  // Paiement simulé
  function simulatePay(method){
    const name = $('#c_name')?.value || '';
    const phone= $('#c_phone')?.value || '';
    const addr = $('#c_addr')?.value || '';
    if(!name || !phone || !addr){ toast("Renseigne nom, téléphone et adresse"); return; }
  
    const total = getCart().reduce((s,i)=> s + (getP(i.id)?.price||0)*i.qty, 0);
    if(total<=0){ toast("Panier vide"); return; }
  
    const tx = 'VE' + Date.now().toString(36).toUpperCase();
    const label = method==='orange'?'Orange Money':method==='momo'?'MTN MoMo':method==='paypal'?'PayPal':'Carte (Stripe)';
  
    alert(`💳 paiement ${label}\n\nMontant: ${fmt(total)}\nClient: ${name}\nTéléphone: ${phone}\nRéférence: ${tx}\n\nTransaction validée.`);
    clearCart();
    location.href = 'index.html';
  }
  
  // ---------------------- Templates -------------------------
  function cardHTML(p, withImage=false){
    const imgHTML = withImage ? `<img src="images/${p.img}" alt="${p.name}" style="width:100%;height:180px;object-fit:cover;border-radius:12px;border:2px solid var(--frame-soft)">` : '';
    return `
      <div class="card">
        ${withImage ? '' : `<div class="card-head" aria-hidden="true" style="font-size:74px">${p.emoji}</div>`}
        <div class="card-body">
          ${withImage ? '' : ''}
          ${withImage ? imgHTML : ''}
          <h3 style="margin-top:${withImage? '12px':'0'}">${p.name} ${p.badge?`<span class="badge">${p.badge}</span>`:''}</h3>
          <p>${fmt(p.price)}</p>
          <div style="margin-top:10px; display:flex; gap:8px; justify-content:center">
            <button class="btn" onclick="addToCart('${p.id}', this, '${p.emoji}')">🛒 Ajouter</button>
            <a class="btn ghost" href="cart.html">Voir panier</a>
          </div>
        </div>
      </div>`;
  }
  
  // ----------------- Effet reveal au scroll -----------------
  function revealOnScroll(nodes){
    const els = nodes ? Array.from(nodes) : $$('.card, .frame');
    els.forEach(el => { el.style.opacity=0; el.style.transform='translateY(16px)'; });
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.style.transition='all .6s ease';
          e.target.style.opacity=1;
          e.target.style.transform='translateY(0)';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }
  
  // --------------- Contact (simulation envoi) ---------------
  function initContact(){
    const form = $('#contact-form');
    if(!form) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Message envoyé  ✅');
      form.reset();
    });
  }
  
  // -------------------------- Init --------------------------
  document.addEventListener('DOMContentLoaded', ()=>{
    updateCartCount();
  
    // Rendus conditionnels selon la page
    renderHome();       // index.html (carrousel + vedettes si conteneur)
    renderShop();       // shop.html (3 catégories)
    renderCart();       // cart.html
    renderCheckout();   // checkout.html
    initContact();      // contact.html
  
    // Révélations au scroll global
    revealOnScroll();
  });

  
  let currentSlide = 0;
  const slides = document.querySelectorAll('.carousel-item');

  function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  setInterval(nextSlide,3000);

// ===================================================
// 🧾 FORMULAIRES LOGIN / REGISTER + CONNEXION SÉCURISÉE
// ===================================================

// Clés du localStorage
const LS_USER   = "ve_user";
const LS_LOGGED = "ve_logged";

// Vérifie si l’utilisateur est connecté
function isLogged() {
  return localStorage.getItem(LS_LOGGED) === "true";
}

// Récupère les infos utilisateur
function getUser() {
  try {
    return JSON.parse(localStorage.getItem(LS_USER) || "{}");
  } catch {
    return {};
  }
}

// Enregistre l’état connecté
function login() {
  localStorage.setItem(LS_LOGGED, "true");
}

// Déconnexion globale
function logout() {
  localStorage.removeItem(LS_LOGGED);
  alert("Déconnexion réussie !");
  location.href = "login.html";
}

// ===================================================
// 🧠 INITIALISATION DES FORMULAIRES
// ===================================================
document.addEventListener("DOMContentLoaded", () => {
  initForms();
  protectCheckoutAccess();
});

// ---------------------------------------------------
// FORMULAIRES INSCRIPTION ET CONNEXION
// ---------------------------------------------------
function initForms() {
  const regForm = document.getElementById("registerForm");
  const logForm = document.getElementById("loginForm");

  // --- INSCRIPTION ---
 // --- INSCRIPTION ---
if (regForm) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName")?.value.trim();
    const email = document.getElementById("regEmail")?.value.trim();
    const pass = document.getElementById("regPass")?.value.trim();

    if (!name || !email || !pass)
      return alert("Veuillez remplir tous les champs.");

    // Vérifie si un compte existe déjà
    const existingUser = JSON.parse(localStorage.getItem(LS_USER) || "{}");
    if (existingUser.email && existingUser.email === email) {
      alert("⚠ Un compte avec cette adresse e-mail existe déjà !");
      return;
    }

    // Si tout est bon, crée le nouveau compte
    localStorage.setItem(LS_USER, JSON.stringify({ name, email, pass }));
    alert("✅ Compte créé avec succès !");
    location.href = "login.html";
  });
}



  // --- CONNEXION ---
  if (logForm) {
    logForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("logEmail")?.value.trim();
      const pass = document.getElementById("logPass")?.value.trim();
      const user = getUser();

      if (!user.email)
        return alert("Aucun compte trouvé. Créez-en un d'abord.");

      // Vérifie les identifiants
      if (email === user.email && pass === user.pass) {
        login();
        alert('Bienvenue, ${user.name || "Client"} 👋');

        // Vérifie s’il y a une redirection prévue (commande)
        const next = localStorage.getItem("ve_redirect_after_login");
        if (next) {
          localStorage.removeItem("ve_redirect_after_login");
          location.href = next.includes("checkout") ? "checkout.html" : next;
        } else {
          location.href = "account.html";
        }
      } else {
        alert("❌ Identifiants incorrects.");
      }
    });
  }
}

// ===================================================
// 🧱 PROTECTION : commande uniquement pour utilisateurs connectés
// ===================================================
function protectCheckoutAccess() {
  // Cible les boutons “Commander” ou “Valider la commande”
  document.querySelectorAll(".btn-order, .btn-commander").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      // Si l’utilisateur n’est pas connecté :
      if (!isLogged()) {
        alert("⚠ Vous devez vous connecter pour passer une commande.");
        localStorage.setItem("ve_redirect_after_login", "checkout.html");
        location.href = "login.html";
        return;
      }
      // Si connecté → autorise
      location.href = "checkout.html";
    });
  });
}

