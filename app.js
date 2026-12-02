{
const T = window.TRIP;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const panel = $('panel');
const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt = iso => { const d = new Date(iso + 'T12:00:00'); return `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`; };
const store = { get(k, d){ try{ const v = localStorage.getItem('jp27:' + k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
                set(k, v){ try{ localStorage.setItem('jp27:' + k, JSON.stringify(v)); }catch(e){} } };

/* Places: plan places, hotels, restaurants */
const PLACE = {};
for (const [k, v] of Object.entries(T.P)) PLACE[k] = {name:v[0], lat:v[1], lng:v[2], kind:v[3]};
const HOTEL = [];
for (const s of T.HOTELS) for (const h of s.list) { PLACE[h.k] = {name:h.name, lat:h.lat, lng:h.lng, kind:'h'}; HOTEL.push({...h, stay:s.stay}); }
const FOOD = [];
for (const a of T.FOOD) for (const r of a.list) FOOD.push({name:r[0], where:r[1], lat:r[2], lng:r[3], what:r[4], why:r[5], area:a.area});
const gmap = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name)}&center=${p.lat},${p.lng}`;
const gdir = p => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=transit`;

/* Map */
const map = L.map('map', {zoomControl:true, attributionControl:true, maxZoom:19}).setView([35.68, 139.76], 12);
const esri = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, maxNativeZoom:18, attribution:'Imagery © Esri, Maxar, Earthstar Geographics'});
const gsi = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg', {maxZoom:19, maxNativeZoom:18, attribution:'Aerial photos: GSI Japan (地理院タイル)'});
const osm = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, maxNativeZoom:18, attribution:'Map © Esri, HERE, Garmin, OpenStreetMap contributors'});
const labels = L.layerGroup([
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, maxNativeZoom:18, opacity:.85}),
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, maxNativeZoom:18})
]);
const base = store.get('base', 'Satellite (Esri)');
const BASES = {'Satellite (Esri)':esri, 'Aerial photo (GSI Japan)':gsi, 'Street map (English)':osm};
(BASES[base] || esri).addTo(map);
if (store.get('labels', true)) labels.addTo(map);

const routeLayer = L.layerGroup().addTo(map);
const hotelLayer = L.layerGroup();
const foodLayer = L.layerGroup();
const sightLayer = L.layerGroup();
const streetLayer = L.layerGroup();
const OVER = {'Road, rail and place labels':labels, 'Hotels':hotelLayer, 'Restaurants':foodLayer, 'All 178 researched sights':sightLayer, 'Shopping streets and walks':streetLayer};
L.control.layers(BASES, OVER, {collapsed:true, position:'topright'}).addTo(map);
map.on('baselayerchange', e => store.set('base', e.name));
map.on('overlayadd overlayremove', e => { if (e.layer === labels) store.set('labels', e.type === 'overlayadd'); });

const icon = (html, cls, size) => L.divIcon({html, className:'', iconSize:[size, size], iconAnchor:[size/2, size/2]});
const pinPop = (name, body, p) => `<div class="pop"><h3>${esc(name)}</h3>${body}<p><a href="${gdir(p)}" target="_blank" rel="noopener">Directions (transit)</a> · <a href="${gmap(p)}" target="_blank" rel="noopener">Google Maps</a></p></div>`;

for (const h of HOTEL) L.marker([h.lat, h.lng], {icon:icon(`<div class="sq" style="background:var(--hotel)">H</div>`, '', 20), title:h.name})
  .bindPopup(pinPop(h.name, `<p>${esc(h.type)} · ${esc(h.walk)}</p><p>${esc(h.rooms)}</p>`, h)).addTo(hotelLayer);
for (const r of FOOD) L.marker([r.lat, r.lng], {icon:icon(`<div class="sq" style="background:var(--food)">F</div>`, '', 20), title:r.name})
  .bindPopup(pinPop(r.name, `<p>${esc(r.what)} · ${esc(r.where)}</p><p>${esc(r.why)}</p>`, r)).addTo(foodLayer);
const walkUrl = st => `https://www.google.com/maps/dir/?api=1&origin=${st.path[0][0]},${st.path[0][1]}&destination=${st.path[st.path.length-1][0]},${st.path[st.path.length-1][1]}&travelmode=walking`;
const streetLine = (st, layer, label) => {
  L.polyline(st.path, {color:'#fff', weight:9, opacity:.75}).addTo(layer);
  const ln = L.polyline(st.path, {color:'#2a7f62', weight:5}).addTo(layer);
  ln.bindPopup(`<div class="pop"><h3>${esc(st.name)}</h3><p>${esc(st.city)}</p><p>${esc(st.what)}</p><p><a href="${walkUrl(st)}" target="_blank" rel="noopener">Walk it in Google Maps</a></p></div>`);
  if (label) ln.bindTooltip((st.market ? '🏮 ' : '🛍 ') + esc(st.name), {permanent:true, direction:'center', className:'lbl st'});
};
for (const st of T.STREETS) streetLine(st, streetLayer, false);
const dist = (a, b) => Math.hypot((a[0]-b[0]) * 111000, (a[1]-b[1]) * 91000);
function connectors(st, layer) {
  for (const k of st.links || []) { const p = PLACE[k]; if (!p) continue; const q = [p.lat, p.lng];
    const ends = [st.path[0], st.path[st.path.length - 1]]; const e = dist(ends[0], q) < dist(ends[1], q) ? ends[0] : ends[1];
    if (dist(e, q) > 60 && dist(e, q) < 3000) L.polyline([e, q], {color:'#2a7f62', weight:3, dashArray:'2 6', opacity:.95}).addTo(layer); }
}
fetch('places.json').then(r => r.json()).then(list => {
  for (const p of list) { if (typeof p.lat !== 'number') continue;
    L.circleMarker([p.lat, p.lng], {radius:p.top_pick ? 7 : 5, color:'#fff', weight:1.5, fillColor:p.top_pick ? '#d7372a' : '#f2b705', fillOpacity:.95})
      .bindPopup(pinPop(p.name, `<p>${esc(p.city)} · ${esc(p.type)}${p.top_pick ? ' · Top pick' : ''}${p.hidden_gem ? ' · Hidden gem' : ''}</p><p>${esc(p.why)}</p><p><b>Best time:</b> ${esc(p.best_time)}<br><b>Cost:</b> ${esc(p.cost)}<br><b>Getting there:</b> ${esc(p.access)}</p>`, {name:p.name, lat:p.lat, lng:p.lng}))
      .addTo(sightLayer);
  }
}).catch(() => {});

let me = null;
$('locate').addEventListener('click', () => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(pos => {
    const ll = [pos.coords.latitude, pos.coords.longitude];
    if (me) me.setLatLng(ll); else me = L.circleMarker(ll, {radius:9, color:'#fff', weight:3, fillColor:'#1f6fd1', fillOpacity:1}).addTo(map);
    map.setView(ll, 16);
  }, () => {}, {enableHighAccuracy:true, timeout:10000});
});

function drawRoute(steps, streets) {
  routeLayer.clearLayers();
  for (const st of streets || []) { streetLine(st, routeLayer, true); connectors(st, routeLayer); }
  const pts = []; let n = 0;
  for (const s of steps) {
    if (s[0] === '>') continue;
    const p = PLACE[s[1]]; if (!p) continue;
    n++;
    const ll = [p.lat, p.lng];
    const last = pts.length && pts[pts.length - 1];
    if (!last || last[0] !== ll[0] || last[1] !== ll[1]) pts.push(ll);
    const col = p.kind === 'h' ? 'var(--hotel)' : 'var(--accent)';
    L.marker(ll, {icon:icon(`<div class="pin" style="background:${col}">${n}</div>`, '', 26), zIndexOffset:1000 + n})
      .bindTooltip(`${s[0] === '00:00' ? '' : s[0] + ' '}${esc(p.name.length > 26 ? p.name.slice(0, 25) + '…' : p.name)}`, {permanent:true, direction:'right', className:'lbl', offset:[14, 0]})
      .bindPopup(pinPop(p.name, `<p><b>${esc(s[0] === '00:00' ? '' : s[0])}</b> ${esc(s[2])}</p>`, p)).addTo(routeLayer);
  }
  if (pts.length > 1) {
    L.polyline(pts, {color:'#fff', weight:7, opacity:.8}).addTo(routeLayer);
    L.polyline(pts, {color:'#d7372a', weight:4, dashArray:'8 7'}).addTo(routeLayer);
  }
  for (const st of streets || []) for (const q of st.path) pts.push(q);
  if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(.2), {maxZoom:15});
}

/* Views */
function strip(cur) {
  return `<div class="strip" id="strip">${T.DAYS.map(d => `<a href="#day-${d.n}" aria-current="${d.n === cur}" class="${d.fuji ? 'fj' : ''}"><b>${d.n}</b><small>${fmt(d.date).replace(' Apr','')}</small></a>`).join('')}</div>`;
}
function dayView(n) {
  const d = T.DAYS.find(x => x.n === n) || T.DAYS[0];
  const opts = d.fuji ? [...d.opts, T.FUJI] : d.opts;
  let k = store.get('opt' + d.n, 'A'); if (!opts.find(o => o.k === k)) k = 'A';
  const o = opts.find(x => x.k === k);
  let num = 0;
  const rows = o.steps.map(s => {
    if (s[0] === '>') return `<li class="move"><span></span><span class="rail"></span><p>🚆 ${esc(s[1])}</p></li>`;
    const p = PLACE[s[1]] || {name:s[1], lat:0, lng:0, kind:'s'}; num++;
    return `<li class="stop"><span class="time">${s[0] === '00:00' ? '' : esc(s[0])}</span><span class="num${p.kind === 'h' ? ' h' : ''}">${num}</span>
      <div><h3><button data-fly="${esc(s[1])}">${esc(p.name)}</button></h3><p>${esc(s[2])}</p>
      <div class="links"><a href="${gdir(p)}" target="_blank" rel="noopener">Navigate</a><a href="${gmap(p)}" target="_blank" rel="noopener">Google Maps</a></div></div></li>`;
  }).join('');
  const w = T.WEATHER[d.city];
  const streets = T.STREETS.filter(st => st.on.includes(d.n + k));
  const walks = streets.length ? `<div class="sec"><h3 class="s">Streets and markets to stroll on this route</h3><p class="lead">Each one leads to or links the day's sights. On the map: green line = the street, dotted green = the short walk to the sight.</p>${streets.map(st => `<div class="card walk"><h4>${st.market ? '🏮 Market: ' : '🛍 '}${esc(st.name)}</h4><div class="meta">${esc(st.city)}${(st.links || []).length ? ' · links ' + st.links.map(k => PLACE[k] ? esc(PLACE[k].name) : '').filter(Boolean).join(' and ') : ''}</div><p>${esc(st.what)}</p><div class="links"><a href="${walkUrl(st)}" target="_blank" rel="noopener">Walk it in Google Maps</a></div></div>`).join('')}</div>` : '';
  panel.innerHTML = strip(d.n) + `
  <div class="sec dayhead"><h2>Day ${d.n}: ${esc(d.title)}</h2>
   <p>${fmt(d.date)} 2027 · ${esc(T.CITY[d.city])}${d.hotel ? ' · sleeping in ' + esc(d.hotel) : ''}</p>
   ${d.fuji ? '<span class="tag fuji">Fuji swap day</span>' : ''}
   <div class="opts" role="group" aria-label="Plan options">${opts.map(x => `<button data-opt="${x.k}" aria-pressed="${x.k === k}"><b>${x.k}</b>${esc(x.name)}</button>`).join('')}</div>
   <p class="fit">Best for: ${esc(o.fit)}${k === 'F' ? '. Check <a href="https://isfujivisible.com/" target="_blank" rel="noopener">isfujivisible.com</a> the evening before (updates about 16:00 Japan time).' : ''}</p></div>
  <ol class="tt">${rows}</ol>
  ${walks}
  <div class="sec"><h3 class="s">If the weather turns</h3><div class="wx">
   <div><h4>Rainy</h4><ul>${w.rain.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Hot</h4><ul>${w.hot.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Cold</h4><ul>${w.cold.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <p class="note">Times are a plan, not a schedule: check opening hours and book timed tickets ahead (see Info).</p></div>`;
  panel.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => { store.set('opt' + d.n, b.dataset.opt); dayView(d.n); panel.scrollTo({top:0}); }));
  panel.querySelectorAll('[data-fly]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.fly]; if (p) map.setView([p.lat, p.lng], 16); }));
  drawRoute(o.steps, streets);
  const cur = $('strip').querySelector('[aria-current=true]'); if (cur) cur.scrollIntoView({inline:'center', block:'nearest'});
}
function hotelsView() {
  routeLayer.clearLayers(); hotelLayer.addTo(map);
  panel.innerHTML = `<div class="sec"><h2 class="t">Hotels near the trains</h2>
   <p class="lead">Roomy options only, each a short walk from the station you use most. For 7 people, book two apartments (4 + 3) or three larger rooms. <span class="ok">Checked</span> means the room size comes from the hotel's or a guide's page.</p>
   ${T.HOTELS.map(s => `<h3 class="s">${esc(s.stay)}</h3><p class="lead">Base: <b>${esc(s.base)}</b>. ${esc(s.why)}</p>
   ${s.list.map(h => `<div class="card"><h4><button data-h="${h.k}">${esc(h.name)}</button></h4><div class="meta">${esc(h.type)} · ${esc(h.walk)}</div>
     <p>${esc(h.rooms)} ${h.checked ? '<span class="ok">Checked</span>' : '<span class="todo">Size to confirm</span>'}</p>
     <div class="links"><a href="${esc(h.url)}" target="_blank" rel="noopener">Hotel info</a><a href="${gmap(h)}" target="_blank" rel="noopener">Google Maps</a></div></div>`).join('')}`).join('')}
   <p class="note">Live prices: search the dates on Booking.com, Agoda or the hotel's own site. Nothing is booked yet.</p></div>`;
  panel.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.h]; map.setView([p.lat, p.lng], 16); }));
  const pts = HOTEL.map(h => [h.lat, h.lng]); map.fitBounds(L.latLngBounds(pts).pad(.1));
}
function foodView() {
  routeLayer.clearLayers(); foodLayer.addTo(map);
  panel.innerHTML = `<div class="sec"><h2 class="t">Where to eat</h2>
   <p class="lead">Picked for a family of 7: big tables, private rooms, or quick counters near the day's route. Sources noted where a guide recommends it; book the sukiyaki and shabu-shabu places for groups.</p>
   ${T.FOOD.map(a => `<h3 class="s">${esc(a.area)}</h3>${a.list.map((r, i) => `<div class="card"><h4><button data-f="${esc(a.area)}|${i}">${esc(r[0])}</button></h4><div class="meta">${esc(r[4])} · ${esc(r[1])}</div><p>${esc(r[5])}</p>
   <div class="links"><a href="${gdir({lat:r[2], lng:r[3]})}" target="_blank" rel="noopener">Navigate</a><a href="${gmap({name:r[0] + ' ' + r[1], lat:r[2], lng:r[3]})}" target="_blank" rel="noopener">Google Maps</a></div></div>`).join('')}`).join('')}
   <p class="note">Sources: <a href="https://japan-food.guide/en/articles/Family-Friendly-Restaurants-in-Tokyo-for-Groups-of-6-or-More" target="_blank" rel="noopener">japan-food.guide</a>, <a href="https://www.insidekyoto.com/best-child-friendly-restaurants-in-kyoto" target="_blank" rel="noopener">Inside Kyoto</a>, <a href="https://insideosaka.com/best-osaka-restaurants/" target="_blank" rel="noopener">Inside Osaka</a>. Pin positions are approximate; the Google Maps button finds the exact place.</p></div>`;
  panel.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { const [a, i] = b.dataset.f.split('|'); const r = T.FOOD.find(x => x.area === a).list[+i]; map.setView([r[2], r[3]], 17); }));
  map.fitBounds(L.latLngBounds(FOOD.map(r => [r.lat, r.lng])).pad(.1));
}
function infoView() {
  routeLayer.clearLayers(); sightLayer.addTo(map);
  panel.innerHTML = `<div class="sec"><h2 class="t">Trip info</h2>
   <p class="lead">7 travellers · Lufthansa Tel Aviv to Narita, landing Sun 11 Apr at 09:00 · home Wed 28 Apr · Golden Week starts the day after.</p>
   <h3 class="s">Mt Fuji forecast</h3>
   <p class="lead">The Fuji day floats onto any day with a green dot (days 2, 3, 5, 7, 16, 17). Check <a href="https://isfujivisible.com/" target="_blank" rel="noopener">isfujivisible.com</a> (1 to 10 score, 10 days ahead, Kawaguchiko and Hakone sides) or <a href="http://fuji-san.info" target="_blank" rel="noopener">fuji-san.info</a> (hourly). Mornings are clearest.</p>
   <h3 class="s">Booking dates (Japan time)</h3>
   <table><tr><th>When</th><th>What</th></tr>
    <tr><td class="nw">Now</td><td>Hotels and the Hakone ryokan; Harry Potter Studio Tour</td></tr>
    <tr><td class="nw">6 Jan, 10:00</td><td>Miyako Odori (Kyoto) seats for all 7</td></tr>
    <tr><td class="nw">~Jan</td><td>Nintendo Museum lottery (Uji)</td></tr>
    <tr><td class="nw">Mid-Jan to Feb</td><td>teamLab Planets</td></tr>
    <tr><td class="nw">14 Feb, 14:00</td><td>Tokyo DisneySea for 14 Apr (2 months ahead to the day)</td></tr>
    <tr><td class="nw">~22 Feb</td><td>Universal Studios Japan and Express Pass (about 60 days ahead)</td></tr>
    <tr><td class="nw">10 Mar, 10:00</td><td>Ghibli Museum (sells out in minutes)</td></tr>
    <tr><td class="nw">~13 Mar, 18:00</td><td>Pokemon Cafe (31 days ahead)</td></tr>
    <tr><td class="nw">1 month ahead</td><td>Fuji Excursion train, Shinkansen seats, Sagano train (midnight), Jikkokubune boat (22:00)</td></tr>
    <tr><td class="nw">14 days ahead</td><td>Shibuya Sky sunset slot</td></tr></table>
   <p class="note">Release dates are estimated from 2026 rules in the attractions research; confirm each in early 2027.</p>
   <h3 class="s">Getting around</h3>
   <p>• <b>Suica:</b> iPhone: add Suica in Apple Wallet. Android phones bought outside Japan can't add Suica, so buy a Welcome Suica card at Narita.<br>
   • <b>Big suitcases:</b> on the Shinkansen, bags over 160 cm (length + width + height) need an oversized-baggage seat. Easier: send them ahead with takkyubin from the hotel front desk (next-day delivery, about ¥2,000 to ¥3,000 a bag).<br>
   • <b>Rail pass:</b> the national JR Pass (¥50,000 for 7 days) doesn't pay off on this route; buy single tickets. Get the Hakone Freepass at Odawara.<br>
   • <b>Taxis:</b> 7 people need two taxis; in Kyoto two taxis often cost about the same as 7 bus fares.</p>
   <h3 class="s">Shopping and tax-free</h3>
   <p>Outlets: Gotemba (Hakone day), Rinku (Osaka, Day 15), Shisui (next to Narita, Day 18). Bring passports. Since 1 Nov 2026 the tax is refunded at the airport after customs checks the goods, so keep them unused in carry-on and leave extra time at Narita.</p>
   <h3 class="s">Emergency</h3>
   <p>Police <b>110</b> · Ambulance and fire <b>119</b> · Japan Visitor Hotline (24 h, English) <b>050-3816-2787</b></p>
   <h3 class="s">The map</h3>
   <p class="lead">Use the layer button (top right of the map) to switch between the satellite photo, Japan's GSI aerial photo and a street map, and to show all 178 researched sights, hotels and restaurants. Tap any pin for directions.</p>
   <p class="note">Add this page to your home screen: iPhone Safari, Share, Add to Home Screen. Android Chrome, menu, Add to Home screen.</p></div>`;
  map.setView([35.3, 137.3], 6);
}

const NAV = $('nav');
function route() {
  const h = location.hash.slice(1);
  let v = 'day';
  if (h === 'hotels' || h === 'food' || h === 'info') v = h;
  for (const a of NAV.children) a.setAttribute('aria-current', a.dataset.n === v ? 'page' : 'false');
  for (const l of [hotelLayer, foodLayer]) if (v === 'day') map.removeLayer(l);
  if (v === 'hotels') hotelsView(); else if (v === 'food') foodView(); else if (v === 'info') infoView();
  else {
    let n = +(h.match(/^day-(\d+)$/) || [])[1];
    if (!n) { const today = new Date().toISOString().slice(0, 10); const d = T.DAYS.find(x => x.date === today); n = d ? d.n : store.get('lastday', 1); }
    store.set('lastday', n);
    NAV.children[0].setAttribute('href', '#day-' + n);
    dayView(n);
  }
  if (v !== 'day') panel.scrollTo({top:0});
}
addEventListener('hashchange', route);
route();
setTimeout(() => map.invalidateSize(), 300);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
