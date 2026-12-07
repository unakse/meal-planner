(()=>{'use strict';
const meals=Array.isArray(window.MEALS)?window.MEALS:[];
const days=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
const STORE={favorites:'mealPlanner2.favorites',plan:'mealPlanner2.plan',checks:'mealPlanner2.checks',theme:'mealPlanner2.theme',household:'mealPlanner2.household'};
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const state={category:'Tümü',time:'all',sort:'featured',query:'',collection:'',favoritesOnly:false,visible:16,favorites:new Set(read(STORE.favorites,[])),plan:read(STORE.plan,{}),checks:new Set(read(STORE.checks,[])),household:Number(read(STORE.household,4))||4,pendingMeal:null,modalMeal:null,modalServings:4};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const byId=id=>meals.find(m=>m.id===Number(id));
const trLower=s=>(s||'').toLocaleLowerCase('tr-TR');
const esc=s=>String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
function imageVariants(path){const slash=path.lastIndexOf('/');const dir=path.slice(0,slash);const file=path.slice(slash+1).replace(/\.webp$/i,'');return{small:`${dir}/avif/800/${file}.avif`,large:`${dir}/avif/1920/${file}.avif`}}
function mealPicture(m,{className='',alt=`${m.name} ve yanında ${m.side.name}`,sizes='(max-width: 540px) calc(100vw - 40px), (max-width: 1180px) 50vw, 340px',loading='lazy',priority='low'}={}){const v=imageVariants(m.image);return `<picture class="meal-picture"><source type="image/avif" srcset="${esc(v.small)} 800w, ${esc(v.large)} 1920w" sizes="${esc(sizes)}"><img class="${esc(className)}" src="${esc(m.image)}" alt="${esc(alt)}" loading="${loading}" decoding="async" fetchpriority="${priority}" width="1200" height="675"></picture>`}
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}

function init(){
  $('#householdSize').value=String(state.household);
  const theme=read(STORE.theme,'light'); if(theme==='dark') document.body.classList.add('dark'); updateThemeButton();
  renderCategories(); renderMeals(); renderWeek(); renderShopping(); bind();
  if('serviceWorker'in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
}
function bind(){
  $('#searchInput').addEventListener('input',e=>{state.query=e.target.value;state.visible=16;renderMeals()});
  $('#timeFilter').addEventListener('change',e=>{state.time=e.target.value;state.visible=16;renderMeals()});
  $('#sortSelect').addEventListener('change',e=>{state.sort=e.target.value;renderMeals()});
  $('#clearFilters').addEventListener('click',clearFilters); $('#loadMore').addEventListener('click',()=>{state.visible+=16;renderMeals()});
  $('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');save(STORE.theme,document.body.classList.contains('dark')?'dark':'light');updateThemeButton()});
  $$('#autoPlan,#autoPlanHero').forEach(el=>el.addEventListener('click',autoPlan)); $('#clearPlan').addEventListener('click',clearPlan);
  $('#planCta').addEventListener('click',()=>$('#planner').scrollIntoView({behavior:'smooth'}));
  $('#householdSize').addEventListener('change',e=>{state.household=Number(e.target.value);save(STORE.household,state.household);renderWeek();renderShopping();toast(`Miktarlar ${state.household} kişiye göre güncellendi`)});
  $('#includeSides').addEventListener('change',renderShopping); $('#copyShopping').addEventListener('click',copyShopping);
  $$('#favoritesNav,#mobileFavorites').forEach(el=>el.addEventListener('click',()=>{state.favoritesOnly=!state.favoritesOnly;state.visible=16;renderMeals();$('#recipes').scrollIntoView({behavior:'smooth'});toast(state.favoritesOnly?'Yalnızca favoriler gösteriliyor':'Tüm tarifler gösteriliyor')}));
  $$('.collection-card').forEach(el=>el.addEventListener('click',()=>{state.collection=el.dataset.collection;state.category='Tümü';state.favoritesOnly=false;state.visible=16;renderCategories();renderMeals();$('#recipes').scrollIntoView({behavior:'smooth'})}));
  document.addEventListener('click',handleDocumentClick);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeDayPicker()}});
}
function updateThemeButton(){$('#themeToggle').textContent=document.body.classList.contains('dark')?'☀':'☾'}
function clearFilters(){Object.assign(state,{category:'Tümü',time:'all',sort:'featured',query:'',collection:'',favoritesOnly:false,visible:16});$('#searchInput').value='';$('#timeFilter').value='all';$('#sortSelect').value='featured';renderCategories();renderMeals()}
function renderCategories(){
  const cats=['Tümü',...new Set(meals.map(m=>m.category))];
  $('#categoryFilters').innerHTML=cats.map(c=>`<button class="chip ${state.category===c?'active':''}" data-category="${esc(c)}">${esc(c)}</button>`).join('');
  $$('#categoryFilters .chip').forEach(el=>el.addEventListener('click',()=>{state.category=el.dataset.category;state.collection='';state.favoritesOnly=false;state.visible=16;renderCategories();renderMeals()}));
}
function filteredMeals(){
  let list=meals.filter(m=>{
    if(state.category!=='Tümü'&&m.category!==state.category)return false;
    if(state.time!=='all'&&m.time>Number(state.time))return false;
    if(state.favoritesOnly&&!state.favorites.has(m.id))return false;
    if(state.collection&&!(m.tags||[]).includes(state.collection))return false;
    if(state.query){const hay=trLower([m.name,m.category,m.description,...m.ingredients.map(i=>i.name),m.side.name].join(' '));if(!hay.includes(trLower(state.query)))return false}
    return true;
  });
  if(state.sort==='time')list.sort((a,b)=>a.time-b.time); else if(state.sort==='calories')list.sort((a,b)=>a.nutrition.calories-b.nutrition.calories); else if(state.sort==='protein')list.sort((a,b)=>b.nutrition.protein-a.nutrition.protein); else if(state.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'tr')); else list.sort((a,b)=>(state.favorites.has(b.id)-state.favorites.has(a.id))||a.id-b.id);
  return list;
}
function mealCard(m){const fav=state.favorites.has(m.id);return `<article class="meal-card">
  <div class="meal-image-wrap">${mealPicture(m,{className:'meal-image'})}<span class="meal-badge">${esc(m.category)}</span><button class="favorite-btn ${fav?'active':''}" data-favorite="${m.id}" aria-label="${fav?'Favoriden çıkar':'Favoriye ekle'}">${fav?'♥':'♡'}</button></div>
  <div class="meal-body"><div class="meal-meta"><span>◷ ${m.time} dk</span><span>● ${esc(m.difficulty)}</span><span>4 kişilik</span></div><h3>${esc(m.name)}</h3><p>${esc(m.description)}</p><div class="side-note"><span>✦</span><span><b>Yanına yakışır:</b> ${esc(m.side.name)}</span></div>
  <div class="nutrition-mini"><div><strong>${m.nutrition.calories}</strong><span>kcal / kişi</span></div><div><strong>${fmt(m.nutrition.protein)} g</strong><span>protein / kişi</span></div><div><strong>${fmt(m.nutrition.carbs)} g</strong><span>karbonhidrat / kişi</span></div></div>
  <div class="meal-actions"><button class="card-detail" data-open-meal="${m.id}">Tarifi görüntüle</button><button class="card-add" data-add-plan="${m.id}" aria-label="Haftalık plana ekle">＋</button></div></div></article>`}
function renderMeals(){const list=filteredMeals();$('#resultCount').textContent=list.length;$('#mealGrid').innerHTML=list.slice(0,state.visible).map(mealCard).join('')||'<div class="empty-state"><strong>Bu ölçütlere uygun tarif bulunamadı.</strong><br>Filtreleri temizleyerek yeniden deneyin.</div>';$('#loadMore').hidden=list.length<=state.visible}
function fmt(n){return Number.isInteger(Number(n))?String(n):Number(n).toFixed(1).replace('.',',')}
function handleDocumentClick(e){
  const open=e.target.closest('[data-open-meal]');if(open){openMeal(open.dataset.openMeal);return}
  const fav=e.target.closest('[data-favorite]');if(fav){toggleFavorite(Number(fav.dataset.favorite));return}
  const add=e.target.closest('[data-add-plan]');if(add){openDayPicker(Number(add.dataset.addPlan));return}
  const remove=e.target.closest('[data-remove-day]');if(remove){delete state.plan[remove.dataset.removeDay];persistPlan();return}
  const change=e.target.closest('[data-change-day]');if(change){openDayPicker(Number(state.plan[change.dataset.changeDay]),change.dataset.changeDay);return}
  if(e.target.closest('[data-close-modal]'))closeModal(); if(e.target.closest('[data-close-day]'))closeDayPicker();
}
function toggleFavorite(id){state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);save(STORE.favorites,[...state.favorites]);renderMeals();if(state.modalMeal===id)renderModal();toast(state.favorites.has(id)?'Favorilere eklendi':'Favorilerden çıkarıldı')}
function openMeal(id){state.modalMeal=Number(id);state.modalServings=4;renderModal();$('#mealModal').hidden=false;document.body.style.overflow='hidden'}
function closeModal(){$('#mealModal').hidden=true;if($('#dayPicker').hidden)document.body.style.overflow=''}
function renderModal(){const m=byId(state.modalMeal);if(!m)return;const scale=state.modalServings/4;const ingredientRows=m.ingredients.map(i=>`<li><span>${esc(i.name)}</span><b>${scaledAmount(i,scale)}</b></li>`).join('');const sideRows=m.side.ingredients.map(i=>`<li><span>${esc(i.name)}</span><b>${scaledAmount(i,scale)}</b></li>`).join('');$('#modalContent').innerHTML=`<div class="modal-hero">${mealPicture(m,{alt:m.name,sizes:'(max-width: 860px) 94vw, 1040px',loading:'eager',priority:'high'})}<div class="modal-title"><span class="kicker">${esc(m.category)} • ${m.time} dakika</span><h2 id="modalTitle">${esc(m.name)}</h2><p>Yanında ${esc(m.side.name.toLocaleLowerCase('tr-TR'))} ile • Besin değerleri kişi başı</p></div></div><div class="modal-body"><div class="modal-toolbar"><div class="servings-control"><b>Porsiyon:</b><button data-servings="-1">−</button><strong>${state.modalServings} kişi</strong><button data-servings="1">＋</button></div><div><button class="modal-add" data-add-plan="${m.id}">Haftalık plana ekle</button> <button class="favorite-btn ${state.favorites.has(m.id)?'active':''}" data-favorite="${m.id}">${state.favorites.has(m.id)?'♥':'♡'}</button></div></div><div class="nutrition-grid"><div><strong>${m.nutrition.calories}</strong><span>kcal / kişi</span></div><div><strong>${fmt(m.nutrition.protein)} g</strong><span>protein / kişi</span></div><div><strong>${fmt(m.nutrition.carbs)} g</strong><span>karbonhidrat / kişi</span></div><div><strong>${fmt(m.nutrition.fat)} g</strong><span>yağ / kişi</span></div><div><strong>${fmt(m.nutrition.fiber)} g</strong><span>lif / kişi</span></div></div><div class="modal-columns"><section><h3>${state.modalServings} kişilik malzemeler</h3><ul class="ingredient-list">${ingredientRows}</ul><div class="side-box"><h4>✦ Yan lezzet: ${esc(m.side.name)}</h4><ul class="ingredient-list">${sideRows}</ul></div></section><section><h3>Hazırlama adımları</h3><ol class="steps">${m.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p class="side-note"><span>ℹ</span><span>Besin değerleri ana yemek ve önerilen yan lezzet birlikte düşünülerek, <b>kişi başına</b> hesaplanmıştır.</span></p></section></div></div>`;
  $$('[data-servings]').forEach(b=>b.addEventListener('click',()=>{state.modalServings=Math.min(8,Math.max(2,state.modalServings+Number(b.dataset.servings)*2));renderModal()}));
}
function scaledAmount(i,scale){let v=i.amount*scale;if(i.unit==='g'&&v>=1000)return `${fmt(v/1000)} kg`;if(i.unit==='ml'&&v>=1000)return `${fmt(v/1000)} L`;return `${fmt(v)} ${i.unit}`}
function openDayPicker(mealId,replaceDay=''){state.pendingMeal=mealId;$('#dayPickerButtons').innerHTML=days.map(d=>`<button data-pick-day="${d}"><strong>${d}</strong><br><small>${state.plan[d]?(replaceDay===d?'Bu tarif değiştirilecek':esc(byId(state.plan[d])?.name||'Dolu')):'Boş'}</small></button>`).join('');$$('[data-pick-day]').forEach(b=>b.addEventListener('click',()=>{if(replaceDay&&replaceDay!==b.dataset.pickDay)delete state.plan[replaceDay];state.plan[b.dataset.pickDay]=state.pendingMeal;persistPlan();closeDayPicker();toast(`${b.dataset.pickDay} planına eklendi`)}));$('#dayPicker').hidden=false;document.body.style.overflow='hidden'}
function closeDayPicker(){$('#dayPicker').hidden=true;if($('#mealModal').hidden)document.body.style.overflow=''}
function persistPlan(){save(STORE.plan,state.plan);renderWeek();renderShopping()}
function renderWeek(){const scale=state.household/4;$('#weekGrid').innerHTML=days.map((day,i)=>{const m=byId(state.plan[day]);return `<article class="day-card ${i===new Date().getDay()-1?'today':''}"><header><strong>${day}</strong><span>${i<5?'HAFTA İÇİ':'HAFTA SONU'}</span></header>${m?`<div class="day-meal">${mealPicture(m,{alt:'',sizes:'(max-width: 540px) 43vw, 190px'})}<h3>${esc(m.name)}</h3><p>${m.time} dk • ${Math.round(m.nutrition.calories)} kcal/kişi • ${state.household} kişilik</p></div><div class="day-actions"><button data-open-meal="${m.id}">Tarif</button><button data-change-day="${day}">Değiştir</button><button data-remove-day="${day}">×</button></div>`:`<button class="day-empty" data-add-plan="${suggestMealForDay(i).id}">＋<br>Tarif ekle</button>`}</article>`}).join('');$('#plannedCount').textContent=`${Object.keys(state.plan).filter(k=>byId(state.plan[k])).length} / 7`;$('#shoppingScale').textContent=`${state.household} kişilik`}
function suggestMealForDay(i){const pools=[['Türk Ev Yemekleri'],['Tavuk'],['Sebze & Zeytinyağlı'],['Makarna'],['Balık'],['Kebap & Köfte','Et'],['Çorba','Mantı & Yöresel']];return meals.find(m=>pools[i].includes(m.category))||meals[0]}
function autoPlan(){const categories=['Türk Ev Yemekleri','Tavuk','Sebze & Zeytinyağlı','Makarna','Balık','Kebap & Köfte','Çorba'];const used=new Set();const plan={};days.forEach((d,i)=>{const pool=meals.filter(m=>m.category===categories[i]&&!used.has(m.id));const m=pool[Math.floor(Math.random()*pool.length)]||meals[i];plan[d]=m.id;used.add(m.id)});state.plan=plan;persistPlan();$('#planner').scrollIntoView({behavior:'smooth'});toast('Dengeli haftalık plan hazır')}
function clearPlan(){state.plan={};state.checks.clear();save(STORE.checks,[]);persistPlan();toast('Haftalık plan temizlendi')}
function unitGroup(i){if(i.unit==='g')return'g';if(i.unit==='ml')return'ml';return i.unit}
function aggregateShopping(){const includeSides=$('#includeSides').checked;const scale=state.household/4;const map=new Map();for(const day of days){const m=byId(state.plan[day]);if(!m)continue;const all=[...m.ingredients,...(includeSides?m.side.ingredients:[])];for(const i of all){const g=unitGroup(i);const key=`${i.aisle}|${i.key}|${g}`;const current=map.get(key)||{name:i.name,amount:0,unit:g,aisle:i.aisle,key};current.amount+=Number(i.amount)*scale;map.set(key,current)}}return [...map.values()].sort((a,b)=>a.aisle.localeCompare(b.aisle,'tr')||a.name.localeCompare(b.name,'tr'))}
function displayAmount(item){const v=item.amount;if(item.unit==='g'&&v>=1000)return `${fmt(v/1000)} kg`;if(item.unit==='ml'&&v>=1000)return `${fmt(v/1000)} L`;return `${fmt(v)} ${item.unit}`}
function renderShopping(){const items=aggregateShopping();$('#shoppingCount').textContent=items.length;$('#plannedCount').textContent=`${Object.keys(state.plan).filter(k=>byId(state.plan[k])).length} / 7`;$('#shoppingScale').textContent=`${state.household} kişilik`;if(!items.length){$('#shoppingList').innerHTML='<div class="empty-state"><strong>Alışveriş listen henüz boş.</strong><br>Haftalık plana yemek eklediğinde gereken miktarlar burada birleşecek.</div>';return}const groups=Object.groupBy?Object.groupBy(items,x=>x.aisle):items.reduce((a,x)=>((a[x.aisle]??=[]).push(x),a),{});$('#shoppingList').innerHTML=Object.entries(groups).map(([aisle,arr])=>`<section class="aisle"><h3>${esc(aisle)}</h3>${arr.map(item=>`<label class="shopping-item"><input type="checkbox" data-check="${esc(item.key)}" ${state.checks.has(item.key)?'checked':''}><span>${esc(item.name)}</span><b>${displayAmount(item)}</b></label>`).join('')}</section>`).join('');$$('[data-check]').forEach(c=>c.addEventListener('change',()=>{c.checked?state.checks.add(c.dataset.check):state.checks.delete(c.dataset.check);save(STORE.checks,[...state.checks])}))}
function copyShopping(){const items=aggregateShopping();if(!items.length){toast('Önce haftalık plana yemek ekleyin');return}const lines=['MEAL PLANNER — HAFTALIK ALIŞVERİŞ',`${state.household} kişilik • ${Object.keys(state.plan).length} öğün`,'',...items.map(i=>`☐ ${i.name}: ${displayAmount(i)}`)];navigator.clipboard?.writeText(lines.join('\n')).then(()=>toast('Alışveriş listesi kopyalandı')).catch(()=>toast('Liste kopyalanamadı'))}
init();
})();
