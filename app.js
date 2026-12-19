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
const rail = L.tileLayer('https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png', {subdomains:'abc', maxZoom:19, maxNativeZoom:19, opacity:.9,
  attribution:'Rail lines: <a href="https://www.openrailwaymap.org/" target="_blank" rel="noopener">OpenRailwayMap</a> (CC-BY-SA), data © OpenStreetMap contributors'});
const base = store.get('base', 'Satellite (Esri)');
const BASES = {'Satellite (Esri)':esri, 'Aerial photo (GSI Japan)':gsi, 'Street map (English)':osm};
(BASES[base] || esri).addTo(map);
if (store.get('labels', true)) labels.addTo(map);
if (store.get('rail', true)) rail.addTo(map);

let lastFit = null;
const fit = (b, o) => { lastFit = [b, o]; map.fitBounds(b, o); };
const routeLayer = L.layerGroup().addTo(map);
const hotelLayer = L.layerGroup();
const foodLayer = L.layerGroup();
const sightLayer = L.layerGroup();
const streetLayer = L.layerGroup();
const districtLayer = L.layerGroup();
const OVER = {'Train and metro lines':rail, 'Road, rail and place labels':labels, 'Tokyo wards and neighbourhoods':districtLayer, 'Hotels':hotelLayer, 'Restaurants':foodLayer, 'All 178 researched sights':sightLayer, 'Shopping streets and walks':streetLayer};
L.control.layers(BASES, OVER, {collapsed:true, position:'topright'}).addTo(map);

/* Tokyo wards (dashed outlines) and neighbourhoods (circles), loaded when the layer is switched on */
let districtsLoaded = false;
function loadDistricts() {
  if (districtsLoaded) return; districtsLoaded = true;
  fetch('tokyo-wards.json').then(r => r.json()).then(g => {
    L.geoJSON(g, {style:{color:'#ffd54a', weight:2, dashArray:'6 6', fill:true, fillOpacity:.03, fillColor:'#ffd54a'},
      onEachFeature:(f, l) => l.bindTooltip(esc(f.properties.ward) + ' ward', {sticky:true, className:'lbl'})}).addTo(districtLayer);
  }).catch(() => {});
  fetch('tokyo-neighbourhoods.json').then(r => r.json()).then(g => {
    for (const f of g.features) { const p = f.properties, ll = [f.geometry.coordinates[1], f.geometry.coordinates[0]];
      L.circle(ll, {radius:p.radius || 600, color:'#ff7ab6', weight:2, fillColor:'#ff7ab6', fillOpacity:.12})
        .bindTooltip(esc(p.name), {permanent:true, direction:'center', className:'lbl nb'})
        .bindPopup(pinPop(p.name, `<p>${esc(p.ward)} ward</p><p>${esc(p.vibe)}</p><p><b>For the family:</b> ${esc(p.family)}<br><b>Station:</b> ${esc(p.station)}</p>`, {name:p.name + ' Tokyo', lat:ll[0], lng:ll[1]}))
        .addTo(districtLayer); }
  }).catch(() => {});
}
map.on('overlayadd', e => { if (e.layer === districtLayer) { loadDistricts(); store.set('districts', true); } });
map.on('overlayremove', e => { if (e.layer === districtLayer) store.set('districts', false); });
if (store.get('districts', false)) { loadDistricts(); districtLayer.addTo(map); }
map.on('baselayerchange', e => store.set('base', e.name));
map.on('overlayadd overlayremove', e => { if (e.layer === labels) store.set('labels', e.type === 'overlayadd'); if (e.layer === rail) store.set('rail', e.type === 'overlayadd'); });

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
/* Route legs: hotel base -> stops -> hotel, following the rail lines */
const BASE = {'Ueno':'ueno', 'Tokyo Station':'tokyost', 'Kyoto':'kyotost', 'Osaka':'osakast', 'Hakone':'h_hanaori'};
const startOf = (n, steps) => { const a = baseOf(n - 1), b = baseOf(n); if (!a || !b || a === b) return a || b;
  const pa = PLACE[a], pb = PLACE[b]; if (dist([pa.lat, pa.lng], [pb.lat, pb.lng]) < 60000) return a;
  const t = (steps.find(s => s[0] === '>') || ['', ''])[1]; return CORR.some(([re]) => re.test(t)) ? a : b; };
const baseOf = n => { if (n < 1) return 'nrt'; const d = T.DAYS.find(x => x.n === n); return d && BASE[d.hotel] ? BASE[d.hotel] : null; };
const WAY = [
  [/Shinjuku/, [35.6896,139.7006]], [/Shimbashi/, [35.6663,139.7583]], [/Nippori/, [35.7278,139.7710]], [/Mitaka/, [35.7027,139.5607]],
  [/Shin-Toyosu/, [35.6489,139.7895]], [/Daiba/, [35.6250,139.7714]], [/Ryogoku/, [35.6967,139.7932]], [/Asakusabashi/, [35.6973,139.7863]],
  [/Toji Station/, [34.9810,135.7600]], [/Yamato-Saidaiji/, [34.6940,135.7840]], [/Chushojima/, [34.9331,135.7618]], [/Demachiyanagi/, [35.0300,135.7730]],
  [/Shin-Osaka/, [34.7334,135.5002]], [/Nishikujo/, [34.6826,135.4664]], [/Osakako/, [34.6550,135.4410]], [/Ebisucho/, [34.6520,135.5060]],
  [/Sannomiya/, [34.6946,135.1955]], [/Miyajimaguchi/, [34.3110,132.3030]], [/Namba/, [34.6665,135.5007]], [/Ikeda/, [34.8180,135.4290]],
  [/Kameido/, [35.6973,139.8263]], [/Toshimaen/, [35.7420,139.6480]], [/Gotemba/, [35.3020,138.9350]], [/Narita town/, [35.7764,140.3150]],
  [/Umekoji/, [34.9871,135.7436]], [/Kiyomizu-Gojo/, [34.9960,135.7690]], [/Hanazono/, [35.0170,135.7190]]];
const CORR = [
  [/Hida limited express from Nagoya/, [[35.1709,136.8815],[35.4095,136.7565],[35.4380,137.0170],[35.6390,137.1830],[35.8070,137.2440],[35.9800,137.2300],[36.1410,137.2510]]],
  [/Hida limited express from Toyama/, [[36.7013,137.2133],[36.5500,137.2500],[36.4520,137.2310],[36.2370,137.1880],[36.1410,137.2510]]],
  [/Azusa/, [[35.6896,139.7006],[35.6556,139.3389],[35.6108,138.9406],[35.6670,138.5690],[35.8630,138.3170],[36.1150,137.9540],[36.2310,137.9640]]],
  [/Oito/, [[36.2310,137.9640],[36.3390,137.8830],[36.5020,137.8600]]],
  [/Shinano-Omachi to Ogizawa/, [[36.5020,137.8600],[36.5300,137.7900],[36.5650,137.7250]]],
  [/Kurobe Cable Car/, [[36.5660,137.6620],[36.5800,137.6440],[36.5800,137.6230],[36.5770,137.5960]]],
  [/Highland bus/, [[36.5770,137.5960],[36.5720,137.5380],[36.5780,137.4560]]],
  [/Toyama Chiho/, [[36.5823,137.4416],[36.6200,137.3500],[36.6700,137.2700],[36.7013,137.2133]]],
  [/Takayama to Shirakawa-go/, [[36.1410,137.2510],[36.1600,137.1300],[36.1900,136.9500],[36.2570,136.9060]]],
  [/Shirakawa-go to Kanazawa/, [[36.2570,136.9060],[36.4000,136.8800],[36.5000,136.7800],[36.5780,136.6480]]],
  [/Hokuriku Shinkansen/, [[36.5780,136.6480],[36.4030,136.4530],[36.0620,136.2230],[35.6450,136.0760],[35.4100,136.0300],[35.1200,135.9200],[34.9930,135.8160],[34.9858,135.7588]]],
  [/Shinkansen|Nozomi/, [[35.6812,139.7671],[35.6285,139.7387],[35.5076,139.6176],[35.2564,139.1553],[35.1036,139.0779],[34.9718,138.3890],[34.7038,137.7350],[34.7629,137.3820],[35.1709,136.8815],[35.3155,136.6857],[35.3147,136.2900],[35.0030,135.9600],[34.9858,135.7588],[34.7334,135.5002],[34.7066,135.1955],[34.8268,134.6907],[34.6664,133.9180],[34.4892,133.3626],[34.3976,132.4754]]],
  [/Ueno-Tokyo Line direct/, [[35.7138,139.7773],[35.6812,139.7671],[35.6285,139.7387],[35.5076,139.6176],[35.3387,139.4874],[35.3277,139.3497],[35.2564,139.1553]]],
  [/Yokosuka/, [[35.7138,139.7773],[35.6812,139.7671],[35.6285,139.7387],[35.5076,139.6176],[35.3540,139.5310],[35.3190,139.5505]]],
  [/Fuji Excursion/, [[35.6896,139.7006],[35.6556,139.3389],[35.6420,139.2826],[35.6108,138.9406],[35.5520,138.8510],[35.4986,138.7686]]],
  [/Tobu Spacia/, [[35.7115,139.7982],[35.9790,139.7520],[36.3830,139.7330],[36.7230,139.6830],[36.7480,139.6190]]],
  [/Tokiwa/, [[35.7138,139.7773],[35.8623,139.9710],[36.0784,140.2059],[36.3707,140.4763],[36.3943,140.5246]]],
  [/Utsunomiya Line/, [[35.7138,139.7773],[35.9064,139.6237],[36.3147,139.8010],[36.3830,139.7330],[36.3140,139.5780],[36.3142,139.5198]]],
  [/Highway bus/, [[35.6896,139.7006],[35.6265,139.6375],[35.4430,139.4110],[35.3790,139.2240],[35.3070,138.9670]]],
  [/Kintetsu/, [[34.9810,135.7600],[34.9580,135.7580],[34.8160,135.7710],[34.6940,135.7840],[34.6844,135.8270]]],
  [/JR Nara Line Nara/, [[34.6810,135.8190],[34.7370,135.8200],[34.8899,135.8001]]],
  [/Special Rapid|JR to Sannomiya/, [[34.9858,135.7588],[34.9260,135.6960],[34.8516,135.6178],[34.7334,135.5002],[34.7025,135.4959],[34.7210,135.4190],[34.6946,135.1955],[34.6490,134.9930],[34.7570,134.8410],[34.8268,134.6907]]],
  [/Nankai/, [[34.6665,135.5007],[34.6500,135.5010],[34.5800,135.4670],[34.4630,135.3720],[34.4080,135.3020]]],
  [/JR to Koka/, [[34.9858,135.7588],[34.9930,135.8160],[35.0230,135.9600],[34.9690,136.1670]]],
  [/Eizan/, [[35.0300,135.7730],[35.0600,135.7910],[35.0960,135.7680],[35.1170,135.7710]]],
  [/Sagano/, [[34.9858,135.7588],[35.0110,135.7420],[35.0170,135.7190],[35.0180,135.6810]]],
  [/Hankyu to Minoo/, [[34.7050,135.4980],[34.8000,135.4450],[34.8360,135.4710]]],
  [/Narita Express/, [[35.6812,139.7671],[35.6969,139.8146],[35.6130,140.1135],[35.7203,140.2270],[35.7720,140.3929]]],
  [/Skyliner/, [[35.7720,140.3929],[35.7920,140.2060],[35.7750,140.0040],[35.7278,139.7710],[35.7113,139.7737]]],
  [/Bus and Tozan train to Odawara|Tozan train to Hakone-Yumoto/, [[35.2550,139.0040],[35.2326,139.1069],[35.2564,139.1553]]],
  [/Odakyu to Gotokuji/, [[35.6896,139.7006],[35.6616,139.6680],[35.6530,139.6470]]]];
const MODE = {rail:{c:'#d7372a', d:null, w:5, e:'🚆'}, road:{c:'#e07b00', d:'10 8', w:4, e:'🚌'}, walk:{c:'#1f6fd1', d:'1 8', w:4, e:'🚶'},
  boat:{c:'#0aa1c2', d:'12 8', w:4, e:'⛴'}, cable:{c:'#7b3fbf', d:'6 6', w:4, e:'🚡'}, home:{c:'#6b7280', d:'4 8', w:3, e:'🏨'}};
const modeOf = t => /ferry|boat|water bus/i.test(t) && !/JR|train/.test(t) ? 'boat' : /ropeway|cable car/i.test(t) && !/bus/i.test(t) ? 'cable'
  : /JR|Line|line|train|Shinkansen|Nozomi|Kintetsu|Keihan|Hankyu|Odakyu|Keio|Tobu|Skyliner|Keisei|Express|Excursion|Yurikamome|Enoden|Eizan|Subway|Nankai|Fujikyu|stop/.test(t) ? 'rail'
  : /bus|taxi|van/i.test(t) ? 'road' : /walk/i.test(t) ? 'walk' : '';
const dur = t => { const all = t.match(/\d+ h(?: \d+ min)?|\d+(?: to \d+)? min/g) || []; const m = x => { const h = x.match(/(\d+) h/), n = x.match(/(\d+) min/); return (h ? +h[1] * 60 : 0) + (n ? +n[1] : 0); };
  return all.sort((a, b) => m(b) - m(a))[0] || ''; };
function viaPoints(a, b, t) {
  const hits = [];
  for (const [re, line] of CORR) { const m = t.match(re); if (!m) continue;
    const near = q => line.reduce((bi, p, i) => dist(p, q) < dist(line[bi], q) ? i : bi, 0);
    const i = near(a), j = near(b); if (i === j) continue;
    const seg = i < j ? line.slice(i, j + 1) : line.slice(j, i + 1).reverse();
    hits.push([m.index, seg]); }
  for (const [re, p] of WAY) { const m = t.match(re); if (m) hits.push([m.index, [p]]); }
  hits.sort((x, y) => x[0] - y[0]);
  let pts = [a];
  for (const [, seg] of hits) for (const p of seg) {
    const prev = pts[pts.length - 1];
    if (dist(prev, p) < 150) continue;
    if (dist(prev, p) + dist(p, b) > 1.5 * dist(prev, b) + 4000) continue;
    pts.push(p); }
  pts.push(b);
  return pts;
}
function buildLegs(steps, startKey, endKey) {
  const legs = [], stops = [];
  let cur = null, txt = [];
  if (!(steps[0] && steps[0][0] === '>')) startKey = null;
  if (startKey && PLACE[startKey]) cur = {ll:[PLACE[startKey].lat, PLACE[startKey].lng], name:PLACE[startKey].name, base:true};
  const first = cur;
  for (const s of steps) {
    if (s[0] === '>') { txt.push(s[1]); continue; }
    const p = PLACE[s[1]]; if (!p) continue;
    const node = {ll:[p.lat, p.lng], name:p.name};
    stops.push(node);
    if (cur && dist(cur.ll, node.ll) > 80) { const t = txt.join(' '); const d = dist(cur.ll, node.ll);
      legs.push({mode:modeOf(t) || (d < 1500 ? 'walk' : 'rail'), text:t, pts:viaPoints(cur.ll, node.ll, t || (d > 50000 ? 'Shinkansen' : '')), from:cur.name, to:node.name}); }
    cur = node; txt = [];
  }
  const e = endKey && PLACE[endKey];
  if (cur && e && dist(cur.ll, [e.lat, e.lng]) > 1500) { let t = txt.join(' ');
    const far = dist(cur.ll, [e.lat, e.lng]) > 50000; const back = far && !t && legs[0] && legs[0].text && CORR.some(([re]) => re.test(legs[0].text));
    if (back) t = 'Same way back: ' + legs[0].text; const m = modeOf(t);
    legs.push({mode:m || (far ? 'rail' : 'home'), text:t || (far ? 'Train back to the hotel' : 'Back to the hotel'), pts:viaPoints(cur.ll, [e.lat, e.lng], t || (far ? 'Shinkansen' : '')), from:cur.name, to:e.name, home:!m, back}); }
  return {legs, stops, first, far:Math.max(0, ...stops.map(s => first ? dist(first.ll, s.ll) : 0), ...stops.map(s => e ? dist([e.lat, e.lng], s.ll) : 0))};
}
function drawLegs(legs, layer, color, labelMin) {
  const out = [];
  for (const g of legs) { const M = MODE[g.mode] || MODE.rail;
    L.polyline(g.pts, {color:'#fff', weight:M.w + 4, opacity:.8, dashArray:M.d}).addTo(layer);
    const ln = L.polyline(g.pts, {color:color || M.c, weight:M.w, dashArray:M.d, opacity:.95}).addTo(layer);
    const km = g.pts.reduce((s, p, i) => i ? s + dist(g.pts[i - 1], p) : 0, 0) / 1000;
    const tip = `${M.e} ${esc(dur(g.text) || (km < 1.5 ? Math.max(1, Math.round(km * 13)) + ' min' : Math.round(km) + ' km'))}`;
    ln.bindPopup(`<div class="pop"><h3>${M.e} ${esc(g.from)} → ${esc(g.to)}</h3><p>${esc(g.text || (g.mode === 'walk' ? 'Short walk.' : ''))}</p><p>About ${km < 10 ? km.toFixed(1) : Math.round(km)} km on the map.</p><p><a href="https://www.google.com/maps/dir/?api=1&origin=${g.pts[0][0]},${g.pts[0][1]}&destination=${g.pts[g.pts.length-1][0]},${g.pts[g.pts.length-1][1]}&travelmode=${g.mode === 'walk' ? 'walking' : 'transit'}" target="_blank" rel="noopener">Live directions</a></p></div>`);
    ln.bindTooltip(tip, {permanent:!g.back && km >= (labelMin ?? 6), direction:'center', className:'lbl leg'});
    out.push(...g.pts); }
  return out;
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

function drawRoute(steps, streets, startKey, endKey) {
  routeLayer.clearLayers();
  for (const st of streets || []) { streetLine(st, routeLayer, true); connectors(st, routeLayer); }
  const R = buildLegs(steps, startKey, endKey);
  const pts = drawLegs(R.legs, routeLayer);
  if (R.first) { L.circleMarker(R.first.ll, {radius:7, color:'#fff', weight:2, fillColor:'var(--hotel)', fillOpacity:1}).bindTooltip('Start: ' + esc(R.first.name), {direction:'right', className:'lbl', offset:[8, 0]}).addTo(routeLayer); pts.push(R.first.ll); }
  let n = 0;
  for (const s of steps) {
    if (s[0] === '>') continue;
    const p = PLACE[s[1]]; if (!p) continue;
    n++;
    const ll = [p.lat, p.lng]; pts.push(ll);
    const col = p.kind === 'h' ? 'var(--hotel)' : 'var(--accent)';
    L.marker(ll, {icon:icon(`<div class="pin" style="background:${col}">${n}</div>`, '', 26), zIndexOffset:1000 + n})
      .bindTooltip(`${s[0] === '00:00' ? '' : s[0] + ' '}${esc(p.name.length > 26 ? p.name.slice(0, 25) + '…' : p.name)}`, {permanent:true, direction:'right', className:'lbl', offset:[14, 0]})
      .bindPopup(pinPop(p.name, `<p><b>${esc(s[0] === '00:00' ? '' : s[0])}</b> ${esc(s[2])}</p>`, p)).addTo(routeLayer);
  }
  for (const st of streets || []) for (const q of st.path) pts.push(q);
  if (pts.length) fit(L.latLngBounds(pts).pad(.15), {maxZoom:15});
  return R;
}

/* Views */
function strip(cur) {
  return `<div class="strip" id="strip">${T.DAYS.map(d => `<a href="#day-${d.n}" aria-current="${d.n === cur}" class="${d.fuji ? 'fj' : ''}"><b>${d.n}</b><small>${fmt(d.date).replace(' Apr','')}</small></a>`).join('')}</div>`;
}
function stepRows(steps) {
  let num = 0;
  return steps.map(s => {
    if (s[0] === '>') return `<li class="move"><span></span><span class="rail"></span><p>🚆 ${esc(s[1])}</p></li>`;
    const p = PLACE[s[1]] || {name:s[1], lat:0, lng:0, kind:'s'}; num++;
    return `<li class="stop"><span class="time">${s[0] === '00:00' ? '' : esc(s[0])}</span><span class="num${p.kind === 'h' ? ' h' : ''}">${num}</span>
      <div><h3><button data-fly="${esc(s[1])}">${esc(p.name)}</button></h3><p>${esc(s[2])}</p>
      <div class="links"><a href="${gdir(p)}" target="_blank" rel="noopener">Navigate</a><a href="${gmap(p)}" target="_blank" rel="noopener">Google Maps</a></div></div></li>`;
  }).join('');
}
function dayView(n) {
  const d = T.DAYS.find(x => x.n === n) || T.DAYS[0];
  const opts = d.fuji ? [...d.opts, T.FUJI] : d.opts;
  let k = store.get('opt' + d.n, 'A'); if (!opts.find(o => o.k === k)) k = 'A';
  const o = opts.find(x => x.k === k);
  let num = 0;
  const rows = stepRows(o.steps);
  const w = T.WEATHER[d.city];
  const streets = T.STREETS.filter(st => st.on.includes(d.n + k));
  const walks = streets.length ? `<div class="sec"><h3 class="s">Streets and markets to stroll on this route</h3><p class="lead">Each one leads to or links the day's sights. On the map: green line = the street, dotted green = the short walk to the sight.</p>${streets.map(st => `<div class="card walk"><h4>${st.market ? '🏮 Market: ' : '🛍 '}${esc(st.name)}</h4><div class="meta">${esc(st.city)}${(st.links || []).length ? ' · links ' + st.links.map(k => PLACE[k] ? esc(PLACE[k].name) : '').filter(Boolean).join(' and ') : ''}</div><p>${esc(st.what)}</p><div class="links"><a href="${walkUrl(st)}" target="_blank" rel="noopener">Walk it in Google Maps</a></div></div>`).join('')}</div>` : '';
  panel.innerHTML = strip(d.n) + `
  <div class="sec dayhead"><h2>Day ${d.n}: ${esc(d.title)}</h2>
   <p>${fmt(d.date)} 2027 · ${esc(T.CITY[d.city])}${d.hotel ? ' · sleeping in ' + esc(d.hotel) : ''}</p>
   ${d.fuji ? '<span class="tag fuji">Fuji swap day</span>' : ''}
   <div class="opts" role="group" aria-label="Plan options">${opts.map(x => `<button data-opt="${x.k}" aria-pressed="${x.k === k}"><b>${x.k}</b>${esc(x.name)}</button>`).join('')}</div>
   <p class="fit">Best for: ${esc(o.fit)}${k === 'F' ? '. Check <a href="https://isfujivisible.com/" target="_blank" rel="noopener">isfujivisible.com</a> the evening before (updates about 16:00 Japan time).' : ''}</p></div>
  ${d.n >= 6 && d.n <= 9 ? `<p class="alpsnote">⛰ Prefer the Japanese Alps to Hakone? <a href="#alps-1">See the two Alps versions</a> (they replace ${d.n <= 8 ? 'these days' : 'this day in version 2'}).</p>` : ''}
  <ol class="tt">${rows}</ol>
  ${walks}
  <div class="sec"><h3 class="s">If the weather turns</h3><div class="wx">
   <div><h4>Rainy</h4><ul>${w.rain.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Hot</h4><ul>${w.hot.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Cold</h4><ul>${w.cold.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <p class="note">Times are a plan, not a schedule: check opening hours and book timed tickets ahead (see Info).</p></div>`;
  panel.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => { store.set('opt' + d.n, b.dataset.opt); dayView(d.n); panel.scrollTo({top:0}); }));
  panel.querySelectorAll('[data-fly]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.fly]; if (p) map.setView([p.lat, p.lng], 16); }));
  drawRoute(o.steps, streets, startOf(d.n, o.steps), baseOf(d.n));
  const cur = $('strip').querySelector('[aria-current=true]'); if (cur) cur.scrollIntoView({inline:'center', block:'nearest'});
}
const TRIPC = ['#d7372a','#1f6fd1','#e07b00','#2a7f62','#7b3fbf','#c2185b','#0aa1c2','#8d6e00','#455a64','#ef6c00','#5e35b1','#00897b','#ad1457','#3949ab'];
function dayTrips() {
  const list = []; let fuji = false;
  for (const d of T.DAYS) { const a = baseOf(d.n - 1), b = baseOf(d.n); if (!a || a !== b) continue;
    for (const o of (d.fuji ? [...d.opts, T.FUJI] : d.opts)) {
      if (o.k === 'F') { if (fuji) continue; }
      const R = buildLegs(o.steps, a, b); if (R.far < 30000) continue;
      if (o.k === 'F') fuji = true;
      R.org = [PLACE[a].lat, PLACE[a].lng]; list.push({d, o, R}); } }
  return list;
}
function tripsView() {
  routeLayer.clearLayers();
  const list = dayTrips(), pts = [];
  list.forEach((t, i) => { const c = TRIPC[i % TRIPC.length];
    pts.push(...drawLegs(t.R.legs, routeLayer, c, 9999));
    const far = t.R.stops.reduce((m, s) => dist(t.R.org, s.ll) > dist(t.R.org, m.ll) ? s : m, t.R.stops[0]);
    L.marker(far.ll, {icon:icon(`<div class="pin" style="background:${c}">${t.d.n}${t.o.k}</div>`, '', 30), zIndexOffset:900})
      .bindTooltip(esc(t.o.name), {direction:'right', className:'lbl', offset:[16, 0]})
      .on('click', () => { store.set('opt' + t.d.n, t.o.k); location.hash = 'day-' + t.d.n; }).addTo(routeLayer); });
  if (pts.length) fit(L.latLngBounds(pts).pad(.08));
  panel.innerHTML = `<div class="sec"><h2 class="t">Day trips and excursions</h2>
   <p class="lead">Every option that goes more than 30 km from the hotel, with its route on the map: solid = train, orange dashes = bus or taxi, purple = ropeway, blue dots = walking. Tap a card or a pin to open that day with the route and times.</p>
   ${list.map((t, i) => { const km = Math.round(t.R.legs.reduce((s, g) => s + g.pts.reduce((a, p, j) => j ? a + dist(g.pts[j - 1], p) : 0, 0), 0) / 1000);
     const rail = t.R.legs.filter(g => g.text).map(g => dur(g.text)).filter(Boolean);
     return `<a class="card trip" href="#day-${t.d.n}" data-d="${t.d.n}" data-k="${t.o.k}" style="border-left:5px solid ${TRIPC[i % TRIPC.length]}"><h4>Day ${t.d.n}${t.o.k === 'F' ? ' (or any Fuji day)' : ''} · ${t.o.k}: ${esc(t.o.name)}</h4><div class="meta">${fmt(t.d.date)} · from ${esc(t.d.hotel)} · about ${km} km round trip${rail.length ? ' · legs ' + rail.map(esc).join(', ') : ''}</div><p>${esc(t.o.fit)}</p></a>`; }).join('')}
  </div>`;
  panel.querySelectorAll('[data-d]').forEach(a => a.addEventListener('click', () => store.set('opt' + a.dataset.d, a.dataset.k)));
}
function alpsView(id, dn) {
  const A = T.ALPS.find(a => a.id === id) || T.ALPS[0];
  routeLayer.clearLayers();
  const pts = [];
  const sel = A.days.find(x => x.n === dn);
  A.days.forEach((x, i) => { if (sel && x !== sel) return;
    const streets = T.STREETS.filter(st => st.on.includes('alps' + A.id + '-' + x.n));
    if (sel) { const R = drawRoute(x.steps, streets, x.from, x.base); return; }
    const R = buildLegs(x.steps, x.from, x.base); pts.push(...drawLegs(R.legs, routeLayer, TRIPC[i], 9999));
    const last = R.stops[R.stops.length - 1], mid = R.stops[Math.floor(R.stops.length / 2)] || last;
    L.marker(mid.ll, {icon:icon(`<div class="pin" style="background:${TRIPC[i]}">${x.n}</div>`, '', 28), zIndexOffset:900})
      .bindTooltip(`Day ${x.n}: ${esc(x.title)}`, {permanent:true, direction:'right', className:'lbl', offset:[15, 0]})
      .on('click', () => { location.hash = `alps-${A.id}-${x.n}`; }).addTo(routeLayer); });
  if (!sel && pts.length) fit(L.latLngBounds(pts).pad(.08));
  panel.innerHTML = `<div class="sec"><h2 class="t">⛰ Japanese Alps versions</h2>
   <p class="lead">Two ways to swap Hakone for the Alps. Your main plan does not change unless you choose one.</p>
   <div class="opts" role="group">${T.ALPS.map(a => `<a class="optlink" href="#alps-${a.id}" aria-pressed="${a === A}"><b>${a.id}</b>${esc(a.name)}</a>`).join('')}</div>
   <p class="fit"><b>What it replaces:</b> ${esc(A.swaps)}</p>
   <ul class="tips">${A.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
   <p class="lead">Tap a day to see its route and times on the map.${sel ? ` <a href="#alps-${A.id}">Show all days</a>` : ''}</p></div>
   ${A.days.map((x, i) => { const streets = T.STREETS.filter(st => st.on.includes('alps' + A.id + '-' + x.n));
     return `<div class="sec"><h3 class="s"><a href="#alps-${A.id}-${x.n}" style="color:${TRIPC[i]}">Day ${x.n} · ${fmt(x.date)}: ${esc(x.title)}</a></h3><p class="lead">Sleeping in ${esc(x.hotel)}</p>
     ${sel === x || !sel ? `<ol class="tt">${stepRows(x.steps)}</ol>` : ''}
     ${streets.length && (sel === x || !sel) ? streets.map(st => `<div class="card walk"><h4>${st.market ? '🏮 Market: ' : '🛍 '}${esc(st.name)}</h4><p>${esc(st.what)}</p><div class="links"><a href="${walkUrl(st)}" target="_blank" rel="noopener">Walk it in Google Maps</a></div></div>`).join('') : ''}</div>`; }).join('')}`;
  panel.querySelectorAll('[data-fly]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.fly]; if (p) map.setView([p.lat, p.lng], 16); }));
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
  const pts = HOTEL.map(h => [h.lat, h.lng]); fit(L.latLngBounds(pts).pad(.1));
}
function foodView() {
  routeLayer.clearLayers(); foodLayer.addTo(map);
  panel.innerHTML = `<div class="sec"><h2 class="t">Where to eat</h2>
   <p class="lead">Picked for a family of 7: big tables, private rooms, or quick counters near the day's route. Sources noted where a guide recommends it; book the sukiyaki and shabu-shabu places for groups.</p>
   ${T.FOOD.map(a => `<h3 class="s">${esc(a.area)}</h3>${a.list.map((r, i) => `<div class="card"><h4><button data-f="${esc(a.area)}|${i}">${esc(r[0])}</button></h4><div class="meta">${esc(r[4])} · ${esc(r[1])}</div><p>${esc(r[5])}</p>
   <div class="links"><a href="${gdir({lat:r[2], lng:r[3]})}" target="_blank" rel="noopener">Navigate</a><a href="${gmap({name:r[0] + ' ' + r[1], lat:r[2], lng:r[3]})}" target="_blank" rel="noopener">Google Maps</a></div></div>`).join('')}`).join('')}
   <p class="note">Sources: <a href="https://japan-food.guide/en/articles/Family-Friendly-Restaurants-in-Tokyo-for-Groups-of-6-or-More" target="_blank" rel="noopener">japan-food.guide</a>, <a href="https://www.insidekyoto.com/best-child-friendly-restaurants-in-kyoto" target="_blank" rel="noopener">Inside Kyoto</a>, <a href="https://insideosaka.com/best-osaka-restaurants/" target="_blank" rel="noopener">Inside Osaka</a>. Pin positions are approximate; the Google Maps button finds the exact place.</p></div>`;
  panel.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { const [a, i] = b.dataset.f.split('|'); const r = T.FOOD.find(x => x.area === a).list[+i]; map.setView([r[2], r[3]], 17); }));
  fit(L.latLngBounds(FOOD.map(r => [r.lat, r.lng])).pad(.1));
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
  const am = h.match(/^alps-(\d)(?:-(\d+))?$/); if (am) v = 'alps';
  if (h === 'hotels' || h === 'food' || h === 'info' || h === 'trips') v = h;
  for (const a of NAV.children) a.setAttribute('aria-current', a.dataset.n === v ? 'page' : 'false');
  for (const l of [hotelLayer, foodLayer]) if (v === 'day') map.removeLayer(l);
  if (v === 'alps') alpsView(am[1], +am[2] || 0); else if (v === 'trips') tripsView(); else if (v === 'hotels') hotelsView(); else if (v === 'food') foodView(); else if (v === 'info') infoView();
  else {
    let n = +(h.match(/^day-(\d+)$/) || [])[1];
    if (!n) { const today = new Date().toISOString().slice(0, 10); const d = T.DAYS.find(x => x.date === today); n = d ? d.n : store.get('lastday', 1); }
    store.set('lastday', n);
    NAV.children[0].setAttribute('href', '#day-' + n);
    dayView(n);
  }
  if (v !== 'day') panel.scrollTo({top:0});
}
window.__dbg = {buildLegs, baseOf, startOf};
addEventListener('hashchange', route);
route();
setTimeout(() => { map.invalidateSize(); if (lastFit) map.fitBounds(...lastFit); }, 300);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
