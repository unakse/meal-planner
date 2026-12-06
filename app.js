(() => {
  'use strict';
  const meals = Array.isArray(window.MEALS) ? window.MEALS : [];
  const days = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
  const categories = ['Tümü', ...new Set(meals.map(m => m.category))];
  const STORAGE = { favorites:'mealPlanner.favorites', plan:'mealPlanner.weekPlan', checks:'mealPlanner.shoppingChecks', theme:'mealPlanner.theme' };
  const fallbackImage = 'assets/photos/home.webp';
  const safeParse = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const state = {
    category:'Tümü', time:'all', sort:'featured', query:'', collection:'', visible:16,
    favorites:new Set(safeParse(STORAGE.favorites, [])), plan:safeParse(STORAGE.plan, {}),
    checks:safeParse(STORAGE.checks, {}), pendingMeal:null
  };
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const byId = id => meals.find(m => m.id === Number(id));
  const esc = value => String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const persist = () => {
    localStorage.setItem(STORAGE.favorites, JSON.stringify([...state.favorites]));
    localStorage.setItem(STORAGE.plan, JSON.stringify(state.plan));
    localStorage.setItem(STORAGE.checks, JSON.stringify(state.checks));
  };
  let toastTimer;
  function toast(message){ const t=$('#toast'); t.textContent=message; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2400); }

  function card(meal){
    const fav=state.favorites.has(meal.id), isNew=meal.tags?.includes('yeni');
    return `<article class="meal-card" data-id="${meal.id}">
      <div class="meal-image-wrap">
        <img class="meal-image" src="${esc(meal.image)}" alt="${esc(meal.name)}" loading="lazy" width="1200" height="800">
        <span class="image-shade"></span>${isNew?'<span class="new-badge">Yeni</span>':''}
        <span class="card-time">⏱ ${meal.time} dk</span>
        <button class="favorite-btn ${fav?'active':''}" data-action="favorite" aria-label="${fav?'Favorilerden çıkar':'Favorilere ekle'}" aria-pressed="${fav}">${fav?'♥':'♡'}</button>
      </div>
      <div class="meal-body"><span class="meal-category">${esc(meal.category)}</span><h3>${esc(meal.name)}</h3><p>${esc(meal.description)}</p>
        <div class="meal-meta"><span>🔥 ${meal.calories} kcal</span><span>● ${meal.protein} g protein</span></div>
        <div class="meal-actions"><button class="details-btn" data-action="details">Tarifi gör</button><button class="add-plan-btn" data-action="plan">＋ Plana ekle</button></div>
      </div></article>`;
  }

  function matchesCollection(m){
    if(state.collection==='turkish') return m.tags?.includes('Türk mutfağı');
    if(state.collection==='fast') return m.time<=30;
    if(state.collection==='light') return ['Zeytinyağlı & Sebze','Sebze & Bakliyat','Çorba','Çorba & Hafif'].includes(m.category) || m.calories<=400;
    return true;
  }
  function getFilteredMeals(){
    const q=state.query.trim().toLocaleLowerCase('tr-TR');
    let out=meals.filter(m => (state.category==='Tümü'||m.category===state.category) && (state.time==='all'||m.time<=Number(state.time)) && matchesCollection(m) && (!q||[m.name,m.category,m.mainIngredient,...(m.tags||[]),...(m.ingredients||[])].join(' ').toLocaleLowerCase('tr-TR').includes(q)));
    if(state.sort==='time') out.sort((a,b)=>a.time-b.time||a.name.localeCompare(b.name,'tr'));
    if(state.sort==='calories') out.sort((a,b)=>a.calories-b.calories);
    if(state.sort==='name') out.sort((a,b)=>a.name.localeCompare(b.name,'tr'));
    if(state.sort==='featured') out.sort((a,b)=>(b.tags?.includes('yeni')?1:0)-(a.tags?.includes('yeni')?1:0)||a.id-b.id);
    return out;
  }
  function renderFilters(){
    $('#categoryFilters').innerHTML=categories.map(c=>`<button class="filter-chip ${state.category===c?'active':''}" data-category="${esc(c)}">${c==='Tümü'?'✦ ':''}${esc(c)}</button>`).join('');
  }
  function renderActiveFilter(){
    const labels={turkish:'Türk Mutfağı koleksiyonu',fast:'30 dakikada hazır',light:'Hafif sofralar'};
    const has=state.collection||state.query||state.category!=='Tümü'||state.time!=='all';
    const activeLabel=labels[state.collection] || (state.category!=='Tümü' ? state.category : state.query ? `“${state.query}”` : `${state.time} dk ve altı`);
    $('#activeFilter').hidden=!has;
    if(has) $('#activeFilter').innerHTML=`<span>Aktif seçim: <strong>${esc(activeLabel)}</strong></span><button id="resetActiveFilter">Tümünü temizle ×</button>`;
    $('#resetActiveFilter')?.addEventListener('click',resetFilters);
  }
  function bindImageFallbacks(root=document){ root.querySelectorAll('img').forEach(img=>{img.onerror=()=>{img.onerror=null;img.src=fallbackImage;};}); }
  function renderMeals(){
    const filtered=getFilteredMeals();
    $('#mealGrid').innerHTML=filtered.slice(0,state.visible).map(card).join('');
    $('#resultSummary').textContent=`${filtered.length} pratik öğün bulundu${state.query?` • “${state.query}” araması`:'.'}`;
    $('#emptyState').hidden=filtered.length!==0;
    $('#loadMoreBtn').hidden=state.visible>=filtered.length||filtered.length===0;
    renderActiveFilter(); bindImageFallbacks($('#mealGrid'));
  }
  function renderFavorites(){
    const favs=meals.filter(m=>state.favorites.has(m.id));
    $('#favoritesGrid').innerHTML=favs.map(card).join('');
    $('#favoritesEmpty').hidden=favs.length>0; bindImageFallbacks($('#favoritesGrid'));
  }
  function updateCounts(){
    $('#favoriteCount').textContent=state.favorites.size;
    $('#planCount').textContent=Object.keys(state.plan).filter(d=>byId(state.plan[d])).length;
  }
  function toggleFavorite(id){
    if(state.favorites.has(id)){state.favorites.delete(id);toast('Favorilerden çıkarıldı.');}else{state.favorites.add(id);toast('Favorilerine eklendi ♥');}
    persist(); renderMeals(); renderFavorites(); updateCounts();
  }

  function openRecipe(id){
    const m=byId(id); if(!m)return;
    $('#modalContent').innerHTML=`
      <div class="modal-hero"><img src="${esc(m.image)}" alt="${esc(m.name)}"><div class="modal-hero-copy"><span class="modal-category">${esc(m.category)}</span><h2 id="modalTitle">${esc(m.name)}</h2><span>${esc(m.description)}</span></div></div>
      <div class="modal-body"><div class="modal-stats"><div class="modal-stat"><strong>${m.time} dk</strong><small>Toplam süre</small></div><div class="modal-stat"><strong>${m.servings} kişilik</strong><small>Porsiyon</small></div><div class="modal-stat"><strong>${m.calories} kcal</strong><small>Kalori</small></div><div class="modal-stat"><strong>${m.protein} g</strong><small>Protein</small></div></div>
      <div class="recipe-columns"><div><h3>Malzemeler</h3><ul class="ingredient-list">${m.ingredients.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div><div><h3>Hazırlanışı</h3><ol class="step-list">${m.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div></div>
      <div class="modal-footer"><button class="secondary modal-favorite" data-id="${m.id}">${state.favorites.has(m.id)?'♥ Favorilerde':'♡ Favoriye ekle'}</button><button class="primary modal-plan" data-id="${m.id}">＋ Haftalık plana ekle</button></div></div>`;
    $('#modalBackdrop').hidden=false; document.body.style.overflow='hidden'; bindImageFallbacks($('#modalContent')); $('#closeModalBtn').focus();
  }
  function closeModal(which='#modalBackdrop'){ $(which).hidden=true; if($('#modalBackdrop').hidden&&$('#dayPickerBackdrop').hidden) document.body.style.overflow=''; }
  function openDayPicker(id){
    const m=byId(id); if(!m)return; state.pendingMeal=m.id; $('#dayPickerMeal').textContent=m.name;
    $('#dayButtons').innerHTML=days.map(day=>`<button data-day="${day}"><strong>${day}</strong><br><small>${state.plan[day]?'Mevcut öğünün yerine ekle':'Bu güne ekle'}</small></button>`).join('');
    $('#dayPickerBackdrop').hidden=false; document.body.style.overflow='hidden';
  }
  function assignDay(day,id=state.pendingMeal){
    if(!byId(id)) return; state.plan[day]=Number(id); state.pendingMeal=null; persist(); closeModal('#dayPickerBackdrop'); closeModal('#modalBackdrop'); renderPlanner(); renderShopping(); updateCounts(); toast(`${day} planına eklendi.`);
  }

  function generateWeek(){
    const selected=[], categoryUse={};
    const quick=meals.filter(m=>m.time<=40).map(m=>({m,r:Math.random()})).sort((a,b)=>a.r-b.r).map(x=>x.m);
    for(const m of quick){ if(selected.length===7)break; const used=categoryUse[m.category]||0; if(used<2){selected.push(m);categoryUse[m.category]=used+1;} }
    if(selected.length<7) meals.filter(m=>!selected.includes(m)).slice(0,7-selected.length).forEach(m=>selected.push(m));
    days.forEach((d,i)=>state.plan[d]=selected[i].id); persist(); renderPlanner(); renderShopping(); updateCounts(); showView('planner'); toast('Dengeli haftalık planın hazır!');
  }
  function renderPlanner(){
    const chosen=days.map(d=>byId(state.plan[d])).filter(Boolean), avg=chosen.length?Math.round(chosen.reduce((s,m)=>s+m.time,0)/chosen.length):0, total=chosen.reduce((s,m)=>s+m.calories,0);
    $('#planSummary').innerHTML=`<div class="summary-tile"><span class="summary-icon">▦</span><div><strong>${chosen.length}/7 gün</strong><small>Planlanan akşam</small></div></div><div class="summary-tile"><span class="summary-icon">⏱</span><div><strong>${avg?`${avg} dk`:'—'}</strong><small>Ortalama hazırlama</small></div></div><div class="summary-tile"><span class="summary-icon">🔥</span><div><strong>${total?`${total.toLocaleString('tr-TR')} kcal`:'—'}</strong><small>Haftalık toplam</small></div></div>`;
    const now=new Date(), today=days[(now.getDay()+6)%7];
    $('#weekGrid').innerHTML=days.map(day=>{ const m=byId(state.plan[day]); return `<article class="day-card ${day===today?'today':''}"><div class="day-heading"><strong>${day}</strong><span>${day===today?'Bugün':'Akşam'}</span></div>${m?`<div class="day-meal"><img src="${esc(m.image)}" alt="${esc(m.name)}"><h3>${esc(m.name)}</h3><p>⏱ ${m.time} dk • ${m.calories} kcal</p><div class="day-actions"><button data-plan-action="view" data-id="${m.id}">Tarif</button><button data-plan-action="change" data-day="${day}">Değiştir</button><button data-plan-action="remove" data-day="${day}" aria-label="${day} öğününü kaldır">×</button></div></div>`:`<div class="empty-day"><div><span>＋</span><p>Henüz öğün seçilmedi</p><button data-plan-action="pick" data-day="${day}">Öğün seç</button></div></div>`}</article>`}).join(''); bindImageFallbacks($('#weekGrid'));
  }
  function planAlternative(day){
    const used=new Set(Object.values(state.plan)), current=byId(state.plan[day]);
    const options=meals.filter(m=>!used.has(m.id)&&(current?m.category!==current.category:true)&&m.time<=35);
    const next=options[Math.floor(Math.random()*options.length)]||meals[Math.floor(Math.random()*meals.length)]; state.plan[day]=next.id; persist(); renderPlanner();renderShopping();toast(`${day} için yeni bir öneri seçildi.`);
  }
  function pickForEmptyDay(day){ const options=meals.filter(m=>m.time<=30), m=options[Math.floor(Math.random()*options.length)]; assignDay(day,m.id); }

  function shoppingItems(){
    const selected=days.map(d=>byId(state.plan[d])).filter(Boolean), map=new Map();
    selected.flatMap(m=>m.ingredients).forEach(item=>{ const normalized=item.toLocaleLowerCase('tr-TR').replace(/^\d+[\d\s.,/]*(g|kg|ml|l|adet|yemek kaşığı|tatlı kaşığı|çay kaşığı|su bardağı|kase)?\s*/,'').trim(), key=normalized||item.toLocaleLowerCase('tr-TR'); if(!map.has(key))map.set(key,{label:item,count:1});else map.get(key).count++; });
    return [...map.entries()].map(([key,v])=>({key,...v}));
  }
  function renderShopping(){
    const items=shoppingItems();
    if(!items.length){$('#shoppingList').innerHTML='<div class="empty-state"><span>🛒</span><h3>Listen henüz boş</h3><p>Önce haftalık planına birkaç tarif ekle.</p><button data-view="discover" class="primary view-link">Tarif seç</button></div>';$('#shoppingProgress').innerHTML='';bindViewLinks();return;}
    $('#shoppingList').innerHTML=items.map(item=>`<label class="shopping-row ${state.checks[item.key]?'checked':''}"><input type="checkbox" data-key="${esc(item.key)}" ${state.checks[item.key]?'checked':''}><span>${esc(item.label)}</span>${item.count>1?`<small>${item.count} tarifte</small>`:''}</label>`).join('');
    const done=items.filter(i=>state.checks[i.key]).length, pct=Math.round(done/items.length*100);
    $('#shoppingProgress').innerHTML=`<div class="progress-bar"><span style="width:${pct}%"></span></div><small>${done}/${items.length} malzeme tamamlandı</small>`;
  }
  function copyShopping(){
    const items=shoppingItems(); if(!items.length){toast('Önce haftalık plan oluştur.');return;}
    const text=['MEAL PLANNER — ALIŞVERİŞ LİSTESİ','',...items.map(i=>`${state.checks[i.key]?'✓':'□'} ${i.label}${i.count>1?` (${i.count} tarif)`:''}`)].join('\n');
    navigator.clipboard?.writeText(text).then(()=>toast('Alışveriş listesi kopyalandı.')).catch(()=>toast('Kopyalama izni verilemedi.'));
  }

  function showView(view){
    const map={discover:'#discoverView',planner:'#plannerView',shopping:'#shoppingView',favorites:'#favoritesView'}, target=map[view]||map.discover;
    $$('.view').forEach(v=>v.classList.remove('active')); $(target).classList.add('active');
    $$('.nav-item,.bottom-nav button').forEach(n=>n.classList.toggle('active',n.dataset.view===view));
    const titles={discover:['Bugün ne pişiriyoruz?','Keşfet'],planner:['Haftanı düzenle','Haftalık Planım'],shopping:['Eksiksiz alışveriş','Alışveriş Listesi'],favorites:['Sana özel seçkiler','Favoriler']};
    $('#eyebrow').textContent=titles[view]?.[0]||titles.discover[0]; $('#topTitle').textContent=titles[view]?.[1]||titles.discover[1];
    history.replaceState(null,'',`#${view}`); window.scrollTo({top:0,behavior:'smooth'}); closeSidebar();
    if(view==='planner')renderPlanner(); if(view==='shopping')renderShopping(); if(view==='favorites')renderFavorites();
  }
  function bindViewLinks(){ $$('.view-link').forEach(b=>b.onclick=()=>showView(b.dataset.view)); }
  function surprise(){ const fast=meals.filter(m=>m.time<=30); openRecipe(fast[Math.floor(Math.random()*fast.length)].id); }
  function resetFilters(){ state.category='Tümü';state.time='all';state.query='';state.collection='';state.visible=16;$('#searchInput').value='';$('#timeFilter').value='all';renderFilters();renderMeals(); }
  function applyCollection(name){
    state.collection=name;state.category='Tümü';state.query='';state.time=name==='fast'?'30':'all';state.visible=16;$('#searchInput').value='';$('#timeFilter').value=state.time;renderFilters();renderMeals();document.querySelector('.catalog').scrollIntoView({behavior:'smooth',block:'start'});closeSidebar();
  }
  function closeSidebar(){ $('#sidebar').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');$('#mobileOverlay').hidden=true; }

  function bind(){
    $$('.nav-item,.bottom-nav button').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view))); bindViewLinks();
    $$('[data-collection]').forEach(b=>b.addEventListener('click',()=>applyCollection(b.dataset.collection)));
    $('#categoryFilters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;state.category=b.dataset.category;state.collection='';state.visible=16;renderFilters();renderMeals();});
    $('#searchInput').addEventListener('input',e=>{state.query=e.target.value;state.collection='';state.visible=16;renderMeals();});
    $('#timeFilter').addEventListener('change',e=>{state.time=e.target.value;state.collection='';state.visible=16;renderMeals();});
    $('#sortSelect').addEventListener('change',e=>{state.sort=e.target.value;renderMeals();});
    $('#loadMoreBtn').addEventListener('click',()=>{state.visible+=16;renderMeals();});
    $('#clearFiltersBtn').addEventListener('click',resetFilters);
    $('#showFastBtn').addEventListener('click',()=>applyCollection('fast'));
    $('#mealGrid').addEventListener('click',cardAction);$('#favoritesGrid').addEventListener('click',cardAction);
    function cardAction(e){const c=e.target.closest('.meal-card'),a=e.target.closest('[data-action]');if(!c||!a)return;const id=Number(c.dataset.id);if(a.dataset.action==='favorite')toggleFavorite(id);if(a.dataset.action==='details')openRecipe(id);if(a.dataset.action==='plan')openDayPicker(id);}
    $('#closeModalBtn').onclick=()=>closeModal();$('#closeDayPickerBtn').onclick=()=>closeModal('#dayPickerBackdrop');
    $('#modalBackdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();const f=e.target.closest('.modal-favorite');if(f){toggleFavorite(Number(f.dataset.id));openRecipe(Number(f.dataset.id));}const p=e.target.closest('.modal-plan');if(p)openDayPicker(Number(p.dataset.id));});
    $('#dayPickerBackdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal('#dayPickerBackdrop');const b=e.target.closest('[data-day]');if(b)assignDay(b.dataset.day);});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeModal('#dayPickerBackdrop');closeSidebar();}});
    $('#generateWeekBtn').onclick=generateWeek;$('#generateWeekBtn2').onclick=generateWeek;$('#randomQuickBtn').onclick=surprise;
    $('#clearPlanBtn').onclick=()=>{if(!Object.keys(state.plan).length)return toast('Plan zaten boş.');if(confirm('Haftalık plan tamamen temizlensin mi?')){state.plan={};state.checks={};persist();renderPlanner();renderShopping();updateCounts();toast('Haftalık plan temizlendi.');}};
    $('#weekGrid').addEventListener('click',e=>{const b=e.target.closest('[data-plan-action]');if(!b)return;const a=b.dataset.planAction;if(a==='view')openRecipe(b.dataset.id);if(a==='change')planAlternative(b.dataset.day);if(a==='remove'){delete state.plan[b.dataset.day];persist();renderPlanner();renderShopping();updateCounts();}if(a==='pick')pickForEmptyDay(b.dataset.day);});
    $('#shoppingList').addEventListener('change',e=>{if(!e.target.matches('input[data-key]'))return;state.checks[e.target.dataset.key]=e.target.checked;persist();renderShopping();});
    $('#copyListBtn').onclick=copyShopping;$('#resetChecksBtn').onclick=()=>{state.checks={};persist();renderShopping();toast('İşaretler temizlendi.');};
    $('#menuBtn').onclick=()=>{const s=$('#sidebar'),open=!s.classList.contains('open');s.classList.toggle('open',open);$('#menuBtn').setAttribute('aria-expanded',String(open));$('#mobileOverlay').hidden=!open;};$('#mobileOverlay').onclick=closeSidebar;
    $('#themeBtn').onclick=()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');localStorage.setItem(STORAGE.theme,dark?'dark':'light');$('#themeBtn').textContent=dark?'☀':'☾';$('#themeBtn').setAttribute('aria-label',dark?'Açık temayı aç':'Koyu temayı aç');};
  }

  let deferredPrompt;
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').hidden=false;});
  $('#installBtn').addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('#installBtn').hidden=true;});
  if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
  if(localStorage.getItem(STORAGE.theme)==='dark'){document.body.classList.add('dark');$('#themeBtn').textContent='☀';}

  const turkishCount=meals.filter(m=>m.tags?.includes('Türk mutfağı')).length;
  $('#heroMealCount').textContent=meals.length;$('#heroTurkishCount').textContent=turkishCount;$('#footerSummary').textContent=`${meals.length} tarif • Haftalık plan • Akıllı liste`;
  $('#todayDate').textContent=new Intl.DateTimeFormat('tr-TR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
  renderFilters();renderMeals();renderFavorites();renderPlanner();renderShopping();updateCounts();bind();bindImageFallbacks();
  const initial=location.hash.replace('#',''); if(['planner','shopping','favorites'].includes(initial))showView(initial);
})();
