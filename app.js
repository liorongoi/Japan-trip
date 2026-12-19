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
const shopLayer = L.layerGroup();
const streetLayer = L.layerGroup();
const districtLayer = L.layerGroup();
const OVER = {'Train and metro lines':rail, 'Road, rail and place labels':labels, 'Tokyo wards and neighbourhoods':districtLayer, 'Hotels':hotelLayer, 'Restaurants':foodLayer, 'Shopping':shopLayer, 'All 178 researched sights':sightLayer, 'Shopping streets and walks':streetLayer};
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
const MODE = {rail:{c:'#d7372a', d:null, w:5, e:'🚆'}, road:{c:'#e07b00', d:'10 8', w:4, e:'🚌'}, walk:{c:'#1f6fd1', d:'2 7', w:5, e:'🚶'},
  boat:{c:'#0aa1c2', d:'12 8', w:4, e:'⛴'}, cable:{c:'#7b3fbf', d:'6 6', w:4, e:'🚡'}, home:{c:'#6b7280', d:'4 8', w:3, e:'🏨'}};
const modeOf = t => /^Walk/i.test(t) ? 'walk' : /ferry|boat|water bus/i.test(t) && !/JR|train/.test(t) ? 'boat' : /ropeway|cable car/i.test(t) && !/bus/i.test(t) ? 'cable'
  : /JR|Line|line|train|Shinkansen|Nozomi|Kintetsu|Keihan|Hankyu|Odakyu|Keio|Tobu|Skyliner|Keisei|Express|Excursion|Yurikamome|Enoden|Eizan|Subway|Nankai|Fujikyu|stop/.test(t) ? 'rail'
  : /bus|taxi|van/i.test(t) ? 'road' : /walk/i.test(t) ? 'walk' : '';
const dur = t => { const all = t.match(/\d+ h(?: \d+ min)?|\d+(?: to \d+)? min/g) || []; const m = x => { const h = x.match(/(\d+) h/), n = x.match(/(\d+) min/); return (h ? +h[1] * 60 : 0) + (n ? +n[1] : 0); };
  return all.sort((a, b) => m(b) - m(a))[0] || ''; };
/* City rail: stations, lines, and which ride each step uses (board -> stops -> alight) */
const STN = {
 ueno:[35.7138,139.7773,'JR Ueno'], ueno_g:[35.7114,139.7768,'Ueno (Ginza/Hibiya Line)'], asakusa_g:[35.7108,139.7977,'Asakusa (Ginza Line)'],
 oshiage:[35.7104,139.8132,'Oshiage (Skytree)'], asakusabashi:[35.6973,139.7863,'Asakusabashi'], akihabara:[35.6984,139.7731,'Akihabara'],
 okachimachi:[35.7075,139.7748,'Okachimachi'], kanda:[35.6918,139.7709,'Kanda'], tokyo:[35.6812,139.7671,'Tokyo'], yurakucho:[35.6750,139.7630,'Yurakucho'],
 shimbashi:[35.6663,139.7583,'Shimbashi'], ginza:[35.6717,139.7640,'Ginza'], kyobashi:[35.6765,139.7700,'Kyobashi'], nihombashi:[35.6820,139.7740,'Nihombashi'],
 mitsukoshimae:[35.6863,139.7730,'Mitsukoshimae'], suehirocho:[35.7027,139.7718,'Suehirocho'], nippori:[35.7278,139.7710,'Nippori'],
 sugamo:[35.7334,139.7393,'Sugamo'], ikebukuro:[35.7295,139.7109,'Ikebukuro'], takadanobaba:[35.7128,139.7038,'Takadanobaba'], shinjuku:[35.6896,139.7006,'Shinjuku'],
 yoyogi:[35.6830,139.7020,'Yoyogi'], harajuku:[35.6702,139.7027,'Harajuku'], gotokuji:[35.6532,139.6470,'Gotokuji (Odakyu)'], umegaoka:[35.6560,139.6540,'Umegaoka'],
 shimokita:[35.6616,139.6680,'Shimokitazawa'], komaba:[35.6580,139.6840,'Komaba-todaimae'], shibuya_i:[35.6590,139.6990,'Shibuya (Inokashira Line)'],
 ochanomizu:[35.6995,139.7650,'Ochanomizu'], yotsuya:[35.6860,139.7300,'Yotsuya'], nakano:[35.7059,139.6659,'Nakano'], koenji:[35.7053,139.6496,'Koenji'],
 kichijoji:[35.7031,139.5798,'Kichijoji'], mitaka:[35.7027,139.5607,'Mitaka'], takebashi:[35.6904,139.7568,'Takebashi'], kudanshita:[35.6955,139.7512,'Kudanshita'],
 tokyo_k:[35.6790,139.7690,'Tokyo (Keiyo Line platforms)'], hatchobori:[35.6745,139.7775,'Hatchobori'], shiomi:[35.6590,139.8170,'Shiomi'], shinkiba:[35.6460,139.8270,'Shin-Kiba'],
 kasai:[35.6440,139.8610,'Kasai-Rinkai-Koen'], maihama:[35.6365,139.8838,'Maihama'], shiodome:[35.6620,139.7610,'Shiodome'], takeshiba:[35.6540,139.7620,'Takeshiba'],
 shibaura:[35.6413,139.7609,'Shibaura-futo'], kaihin:[35.6298,139.7782,'Odaiba-kaihinkoen'], daiba:[35.6250,139.7714,'Daiba'], bigsight:[35.6300,139.7920,'Tokyo Big Sight'],
 shijomae:[35.6460,139.7850,'Shijo-mae (Toyosu Market)'], shintoyosu:[35.6489,139.7895,'Shin-Toyosu'], teleport:[35.6273,139.7790,'Tokyo Teleport (Rinkai Line)'],
 ueno_h:[35.7120,139.7770,'Ueno (Hibiya Line)'], akihabara_h:[35.6980,139.7740,'Akihabara (Hibiya)'], kodenmacho:[35.6912,139.7783,'Kodenmacho'],
 ningyocho:[35.6863,139.7825,'Ningyocho'], tsukiji_h:[35.6680,139.7720,'Tsukiji (Hibiya Line)'], ryogoku:[35.6967,139.7932,'Ryogoku'], kinshicho:[35.6969,139.8146,'Kinshicho'],
 kameido:[35.6973,139.8263,'Kameido'], tokyo_m:[35.6812,139.7650,'Tokyo (Marunouchi Line)'], otemachi:[35.6860,139.7660,'Otemachi'], korakuen:[35.7076,139.7518,'Korakuen'],
 myogadani:[35.7172,139.7367,'Myogadani'], shinotsuka:[35.7258,139.7298,'Shin-Otsuka'],
 hase:[35.3112,139.5354,'Hase (Enoden)'], inamura:[35.3040,139.5200,'Inamuragasaki'], shichiri:[35.3060,139.5080,'Shichirigahama'], koshigoe:[35.3080,139.4900,'Koshigoe'], enoshima_e:[35.3070,139.4880,'Enoshima (Enoden)'],
 kyoto:[34.9858,135.7588,'JR Kyoto'], umekoji:[34.9871,135.7436,'Umekoji-Kyotonishi'], tambaguchi:[34.9950,135.7400,'Tambaguchi'], nijo:[35.0110,135.7420,'Nijo'],
 enmachi:[35.0170,135.7280,'Emmachi'], hanazono:[35.0170,135.7190,'Hanazono'], uzumasa:[35.0180,135.7040,'Uzumasa'], saga:[35.0180,135.6810,'Saga-Arashiyama'],
 tofukuji:[34.9800,135.7700,'Tofukuji'], inari:[34.9670,135.7700,'JR Inari'], fushimiinari:[34.9675,135.7720,'Fushimi-Inari (Keihan)'], shichijo:[34.9890,135.7690,'Shichijo'],
 kiyomizugojo:[34.9960,135.7690,'Kiyomizu-Gojo'], gionshijo:[35.0040,135.7720,'Gion-Shijo'], sanjo:[35.0090,135.7720,'Sanjo'], demachi:[35.0300,135.7730,'Demachiyanagi'],
 fukakusa:[34.9560,135.7700,'Fukakusa'], sumizome:[34.9410,135.7700,'Sumizome'], chushojima:[34.9331,135.7618,'Chushojima'],
 osaka:[34.7025,135.4959,'JR Osaka'], fukushima:[34.6970,135.4870,'Fukushima'], noda:[34.6910,135.4720,'Noda'], nishikujo:[34.6826,135.4664,'Nishikujo'],
 sakurajima:[34.6750,135.4530,'Ajikawaguchi area'], ucity:[34.6680,135.4370,'Universal City'], temma:[34.7040,135.5120,'Temma'], sakuranomiya:[34.7050,135.5240,'Sakuranomiya'],
 kyobashi_o:[34.6970,135.5340,'Kyobashi'], osakajokoen:[34.6882,135.5340,'Osakajokoen'], morinomiya:[34.6810,135.5330,'Morinomiya'], tanimachi4:[34.6820,135.5170,'Tanimachi 4-chome'],
 sakaisuji:[34.6820,135.5060,'Sakaisuji-Hommachi'], nagahoribashi:[34.6740,135.5070,'Nagahoribashi'], nippombashi:[34.6660,135.5060,'Nippombashi'], ebisucho:[34.6520,135.5060,'Ebisucho'],
 namba:[34.6665,135.5007,'Namba'], umeda:[34.7027,135.4975,'Umeda (Midosuji Line)'], yodoyabashi:[34.6930,135.5010,'Yodoyabashi'], hommachi:[34.6830,135.5000,'Hommachi'],
 shinsaibashi:[34.6750,135.5010,'Shinsaibashi'], bentencho:[34.6690,135.4620,'Bentencho'], asashiobashi:[34.6670,135.4500,'Asashiobashi'], osakako:[34.6550,135.4410,'Osakako'],
 minoo_s:[34.8360,135.4710,'Minoo (Hankyu)'], makiochi:[34.8260,135.4640,'Makiochi'], ishibashi:[34.8040,135.4470,'Ishibashi-handai-mae'], ikeda:[34.8180,135.4290,'Ikeda (Hankyu)']};
const LC = {yamanote:['JR Yamanote Line','#80c241'], chuo:['JR Chuo Line','#f15a22'], sobu:['JR Sobu Line','#ffd400'], keiyo:['JR Keiyo Line','#c9242f'],
 ginza:['Ginza Line','#ff9500'], hibiya:['Hibiya Line','#9caeb7'], maru:['Marunouchi Line','#f62e36'], toeiasa:['Toei Asakusa Line','#e85298'], tozai:['Tozai Line','#009bbf'],
 yuri:['Yurikamome','#1e5bab'], odakyu:['Odakyu Line','#2288cc'], inok:['Keio Inokashira Line','#a0559a'], enoden:['Enoden','#0e8f4f'],
 sagano:['JR Sagano Line','#c9252f'], jrnara:['JR Nara Line','#a8632c'], keihan:['Keihan Line','#0d4f8b'], loop:['JR Osaka Loop Line','#ee6b2f'],
 yume:['JR Yumesaki Line','#0f4a8e'], chuo_o:['Chuo Line (Osaka Metro)','#019a66'], nagahori:['Nagahori Tsurumi-ryokuchi Line','#a9cc51'], sakaisuji:['Sakaisuji Line','#814721'],
 mido:['Midosuji Line','#e5171f'], hankyu:['Hankyu Minoo Line','#8a1e2b']};
const RIDES = [
 [/^Ginza Line Ueno to Asakusa/, [['ginza',['ueno_g','asakusa_g']]]],
 [/^Toei Asakusa Line to Asakusabashi/, [['toeiasa',['oshiage','asakusabashi']], ['sobu',['asakusabashi','akihabara']]]],
 [/^Ginza Line Ginza to Ueno/, [['ginza',['ginza','kyobashi','nihombashi','mitsukoshimae','kanda','suehirocho','ueno_g']]]],
 [/^JR Yamanote Ueno to Nippori/, [['yamanote',['ueno','nippori']]]],
 [/^JR 2 stops to Akihabara/, [['yamanote',['ueno','okachimachi','akihabara']]]],
 [/^JR Yamanote Ueno to Harajuku/, [['yamanote',['ueno','nippori','sugamo','ikebukuro','takadanobaba','shinjuku','yoyogi','harajuku']]]],
 [/^JR to Shinjuku, Odakyu to Gotokuji/, [['yamanote',['ueno','nippori','sugamo','ikebukuro','takadanobaba','shinjuku']], ['odakyu',['shinjuku','shimokita','umegaoka','gotokuji']]]],
 [/^Odakyu 3 stops/, [['odakyu',['gotokuji','umegaoka','shimokita']]]],
 [/^Keio Inokashira Line to Shibuya/, [['inok',['shimokita','komaba','shibuya_i']]]],
 [/^JR Chuo Line to Mitaka/, [['yamanote',['ueno','okachimachi','akihabara','kanda']], ['chuo',['kanda','ochanomizu','yotsuya','shinjuku','nakano','koenji','kichijoji','mitaka']]]],
 [/Tozai Line 1 stop to Kudanshita/, [['tozai',['takebashi','kudanshita']]]],
 [/^JR Ueno to Tokyo \(7 min\)/, [['yamanote',['ueno','okachimachi','akihabara','kanda','tokyo']], ['keiyo',['tokyo_k','hatchobori','shiomi','shinkiba','kasai','maihama']]]],
 [/^JR to Shimbashi, Yurikamome to Shin-Toyosu/, [['yamanote',['ueno','okachimachi','akihabara','kanda','tokyo','yurakucho','shimbashi']], ['yuri',['shimbashi','shiodome','takeshiba','shibaura','kaihin','daiba','bigsight','shijomae','shintoyosu']]]],
 [/^Yurikamome to Daiba/, [['yuri',['shijomae','bigsight','daiba']]]],
 [/^Hibiya Line Ueno to Tsukiji/, [['hibiya',['ueno_h','akihabara_h','kodenmacho','ningyocho','hatchobori','tsukiji_h']]]],
 [/^Yurikamome to Shimbashi, walk to Ginza/, [['yuri',['shintoyosu','shijomae','bigsight','daiba','kaihin','shibaura','takeshiba','shiodome','shimbashi']]]],
 [/^Enoden to Enoshima/, [['enoden',['hase','inamura','shichiri','koshigoe','enoshima_e']]]],
 [/^JR Sobu Line to Ryogoku/, [['yamanote',['tokyo','kanda','akihabara']], ['sobu',['akihabara','asakusabashi','ryogoku']]]],
 [/^JR 2 stops to Kameido/, [['sobu',['ryogoku','kinshicho','kameido']]]],
 [/^JR Chuo Line Tokyo to Shinjuku/, [['chuo',['tokyo','kanda','ochanomizu','yotsuya','shinjuku']]]],
 [/^Marunouchi Line Tokyo to Ikebukuro/, [['maru',['tokyo_m','otemachi','ochanomizu','korakuen','myogadani','shinotsuka','ikebukuro']]]],
 [/^JR Chuo Line to Nakano/, [['chuo',['tokyo','kanda','ochanomizu','yotsuya','shinjuku','nakano']]]],
 [/^JR 1 stop\./, [['chuo',['nakano','koenji']]]],
 [/^JR Sagano Line 1 stop/, [['sagano',['kyoto','umekoji']]]],
 [/^JR Nara Line Kyoto to Inari/, [['jrnara',['kyoto','tofukuji','inari']]]],
 [/^Keihan Fushimi-Inari to Kiyomizu-Gojo/, [['keihan',['fushimiinari','tofukuji','shichijo','kiyomizugojo']]]],
 [/^Keihan to Chushojima/, [['keihan',['fushimiinari','fukakusa','sumizome','chushojima']]]],
 [/^JR Sagano Line Kyoto to Saga-Arashiyama/, [['sagano',['kyoto','umekoji','tambaguchi','nijo','enmachi','hanazono','uzumasa','saga']]]],
 [/^JR Sagano Line to Hanazono/, [['sagano',['kyoto','umekoji','tambaguchi','nijo','enmachi','hanazono']]]],
 [/^JR to Nijo/, [['sagano',['hanazono','enmachi','nijo']]]],
 [/^JR Loop Line to Nishikujo/, [['loop',['osaka','fukushima','noda','nishikujo']], ['yume',['nishikujo','sakurajima','ucity']]]],
 [/^JR Loop Line (Osaka )?to Osakajokoen/, [['loop',['osaka','temma','sakuranomiya','kyobashi_o','osakajokoen']]]],
 [/^Subway to Namba/, [['nagahori',['morinomiya','tanimachi4','nagahoribashi']], ['sakaisuji',['nagahoribashi','nippombashi']]]],
 [/^Subway to Ebisucho/, [['chuo_o',['morinomiya','tanimachi4','sakaisuji']], ['sakaisuji',['sakaisuji','nagahoribashi','nippombashi','ebisucho']]]],
 [/^JR and Chuo Line to Osakako/, [['loop',['osaka','fukushima','noda','nishikujo','bentencho']], ['chuo_o',['bentencho','asashiobashi','osakako']]]],
 [/^Midosuji Line to Namba/, [['mido',['umeda','yodoyabashi','hommachi','shinsaibashi','namba']]]],
 [/^Hankyu 2 stops to Ikeda/, [['hankyu',['minoo_s','makiochi','ishibashi','ikeda']]]]];
const ridesOf = t => { if (/^Walk/i.test(t)) return null; for (const [re, r] of RIDES) if (re.test(t)) return r; return null; };
/* Walking routes along real streets (OSRM foot profile, cached on the phone) */
const footKey = (a, b) => 'w:' + [a[0], a[1], b[0], b[1]].map(v => v.toFixed(4)).join(',');
function footRoute(a, b) {
  const k = footKey(a, b), c = store.get(k, null);
  if (c) return Promise.resolve(c);
  return fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`)
    .then(r => r.json()).then(j => { const r = j.routes && j.routes[0]; if (!r) throw 0;
      const v = {pts:r.geometry.coordinates.map(p => [+p[1].toFixed(5), +p[0].toFixed(5)]), m:Math.round(r.distance)}; store.set(k, v); return v; });
}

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
  const first = cur; let firstRides = null;
  for (const s of steps) {
    if (s[0] === '>') { txt.push(s[1]); continue; }
    const p = PLACE[s[1]]; if (!p) continue;
    const node = {ll:[p.lat, p.lng], name:p.name};
    stops.push(node);
    if (cur && dist(cur.ll, node.ll) > 80) { const t = txt.join(' '); const d = dist(cur.ll, node.ll);
      const rides = ridesOf(t);
      if (rides) { firstRides = firstRides || rides; expandRides(legs, cur, node, rides, t); } else { const m = modeOf(t) || (d < 1500 ? 'walk' : 'rail');
        legs.push({mode:m, text:t, pts:viaPoints(cur.ll, node.ll, t || (d > 50000 ? 'Shinkansen' : '')), from:cur.name, to:node.name, foot:m === 'walk' && d < 4000}); } }
    cur = node; txt = [];
  }
  const e = endKey && PLACE[endKey];
  if (cur && e && dist(cur.ll, [e.lat, e.lng]) > 1500) { let t = txt.join(' ');
    const far = dist(cur.ll, [e.lat, e.lng]) > 50000; const back = far && !t && legs[0] && legs[0].text && CORR.some(([re]) => re.test(legs[0].text));
    if (back) t = 'Same way back: ' + legs[0].text;
    const rides = ridesOf(t) || (!t && firstRides ? firstRides.slice().reverse().map(([lk, ss]) => [lk, ss.slice().reverse()]) : null);
    if (rides) { const lastSt = STN[rides[0][1][0]]; const goal = {ll:[e.lat, e.lng], name:e.name};
      if (ridesOf(t) || dist(cur.ll, lastSt) < 3000) { expandRides(legs, cur, goal, rides, t || 'Back to the hotel the way you came.'); return {legs, stops, first, far:farOf(stops, first, e)}; } }
    const m = modeOf(t);
    legs.push({mode:m || (far ? 'rail' : 'home'), text:t || (far ? 'Train back to the hotel' : 'Back to the hotel'), pts:viaPoints(cur.ll, [e.lat, e.lng], t || (far ? 'Shinkansen' : '')), from:cur.name, to:e.name, home:!m, back}); }
  return {legs, stops, first, far:farOf(stops, first, e)};
}
const farOf = (stops, first, e) => Math.max(0, ...stops.map(s => first ? dist(first.ll, s.ll) : 0), ...stops.map(s => e ? dist([e.lat, e.lng], s.ll) : 0));
function expandRides(legs, cur, node, rides, t) {
  let at = cur;
  for (const [lk, ss] of rides) { const a = STN[ss[0]], b = STN[ss[ss.length - 1]];
    if (dist(at.ll, a) > 60) legs.push({mode:'walk', text:`Walk to ${a[2]} station`, pts:[at.ll, [a[0], a[1]]], from:at.name, to:a[2] + ' station', foot:dist(at.ll, a) < 4000});
    legs.push({mode:'ride', line:lk, text:t, pts:ss.map(k => [STN[k][0], STN[k][1]]), stations:ss, from:a[2], to:b[2]});
    at = {ll:[b[0], b[1]], name:b[2] + ' station'}; }
  if (dist(at.ll, node.ll) > 60) legs.push({mode:'walk', text:`Walk from ${at.name} to ${node.name}`, pts:[at.ll, node.ll], from:at.name, to:node.name, foot:dist(at.ll, node.ll) < 4000});
}
function drawLegs(legs, layer, color, labelMin) {
  const out = [];
  for (const g of legs) {
    if (g.mode === 'ride') { const [nm, lc] = LC[g.line] || ['Train', '#d7372a'];
      L.polyline(g.pts, {color:'#fff', weight:9, opacity:.85}).addTo(layer);
      L.polyline(g.pts, {color:color || lc, weight:6, opacity:1}).bindPopup(`<div class="pop"><h3>🚇 ${esc(nm)}</h3><p>Board at <b>${esc(g.from)}</b>, ride ${g.stations.length - 1} stop${g.stations.length > 2 ? 's' : ''}, get off at <b>${esc(g.to)}</b>.</p><p>${esc(g.text)}</p></div>`)
        .bindTooltip(`🚇 ${esc(nm)}`, {permanent:!color, direction:'center', className:'lbl leg'}).addTo(layer);
      g.stations.forEach((k, i) => { const st = STN[k], end = i === 0 || i === g.stations.length - 1;
        const mk = L.circleMarker([st[0], st[1]], {radius:end ? 7 : 3.5, color:end ? '#1b1b1b' : '#fff', weight:end ? 3 : 1.5, fillColor:end ? '#fff' : lc, fillOpacity:1}).addTo(layer);
        if (end && !color) mk.bindTooltip(`${i === 0 ? 'Board' : 'Get off'}: ${esc(st[2])}`, {permanent:true, direction:'top', className:'lbl stn', offset:[0, -6]}); });
      out.push(...g.pts); continue; }
    const M = MODE[g.mode] || MODE.rail;
    const casing = L.polyline(g.pts, {color:'#fff', weight:M.w + 4, opacity:.8, dashArray:M.d}).addTo(layer);
    const ln = L.polyline(g.pts, {color:color || M.c, weight:M.w, dashArray:M.d, opacity:.95}).addTo(layer);
    if (g.foot) footRoute(g.pts[0], g.pts[g.pts.length - 1]).then(r => { casing.setLatLngs(r.pts); ln.setLatLngs(r.pts);
      ln.setTooltipContent(`🚶 ${Math.max(1, Math.round(r.m / 75))} min`); }).catch(() => {});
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


/* Food on the way: restaurants and street-food stops near the day's stops and stations */
function eatsNear(R) {
  const spots = [...R.stops.map(s => s.ll), ...R.legs.flatMap(g => g.pts)];
  const near = ll => Math.min(...spots.map(p => dist(p, ll)));
  const nearName = ll => { let best = null, bd = 1e9; for (const s of R.stops) { const d = dist(s.ll, ll); if (d < bd) { bd = d; best = s.name; } } return best; };
  const out = [];
  for (const r of FOOD) { const ll = [r.lat, r.lng], d = near(ll); if (d < 700) out.push({name:r.name, ll, what:r.what + '. ' + r.why, d, by:nearName(ll), kind:'Restaurant'}); }
  for (const sn of T.SNACKS || []) { const ll = [sn[1], sn[2]], d = near(ll); if (d < 600) out.push({name:sn[0], ll, what:sn[3], d, by:nearName(ll), kind:sn[4] || 'Street food'}); }
  return out.sort((a, b) => (a.kind === 'Station market') - (b.kind === 'Station market') || a.d - b.d).slice(0, 10);
}
function drawEats(eats, layer) {
  for (const e of eats) L.marker(e.ll, {icon:icon(`<div class="eat">${e.kind === 'Restaurant' ? '🍱' : e.kind === 'Station market' ? '🏮' : '🍡'}</div>`, '', 26), zIndexOffset:500})
    .bindTooltip(esc(e.name.length > 24 ? e.name.slice(0, 23) + '…' : e.name), {direction:'right', className:'lbl eatl', offset:[12, 0]})
    .bindPopup(pinPop(e.name, `<p><b>${e.kind}</b> · ${Math.round(e.d / 75) || 1} min walk from ${esc(e.by || 'the route')}</p><p>${esc(e.what)}</p>`, {name:e.name, lat:e.ll[0], lng:e.ll[1]})).addTo(layer);
}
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
  R.eats = eatsNear(R); drawEats(R.eats, routeLayer);
  for (const st of streets || []) for (const q of st.path) pts.push(q);
  if (pts.length) fit(L.latLngBounds(pts).pad(.15), {maxZoom:15});
  return R;
}

/* Views */
function strip(cur) {
  return `<div class="strip" id="strip">${T.DAYS.map(d => `<a href="#day-${d.n}" aria-current="${d.n === cur}" class="${d.fuji ? 'fj' : ''}"><b>${d.n}</b><small>${fmt(d.date).replace(' Apr','')}</small></a>`).join('')}</div>`;
}
const eatsHtml = eats => !eats || !eats.length ? '' : `<div class="sec"><h3 class="s">🍡 Eat along the way</h3><p class="lead">Restaurants and street-food stalls within a few minutes' walk of today's sights. Tap 🍱 or 🍡 on the map.</p>${eats.map(e => `<div class="card eatc"><h4>${e.kind === 'Restaurant' ? '🍱' : e.kind === 'Station market' ? '🏮' : '🍡'} ${esc(e.name)}</h4><div class="meta">${e.kind} · ${Math.round(e.d / 75) || 1} min walk from ${esc(e.by || 'the route')}</div><p>${esc(e.what)}</p><div class="links"><a href="${gdir({lat:e.ll[0], lng:e.ll[1]}).replace('transit', 'walking')}" target="_blank" rel="noopener">Walk there</a></div></div>`).join('')}</div>`;
const MOTIF = {tokyo:{k:'東京', line:'Neon towers, quiet shrines and the old lanes of Edo'}, hakone:{k:'箱根', line:'Hot springs, volcanic valleys and Fuji over the lake'},
 kyoto:{k:'京都', line:'A thousand temples, vermilion gates and lantern-lit Gion'}, osaka:{k:'大阪', line:'Kuidaore: eat until you drop, under the neon of Dotonbori'}};
function stepRows(steps) {
  let num = 0;
  return steps.map(s => {
    if (s[0] === '>') { const rd = ridesOf(s[1]);
      const det = rd ? rd.map(([lk, ss]) => { const [nm, lc] = LC[lk]; return `<span class="ride"><i style="background:${lc}"></i><b>${esc(nm)}</b>: board at ${esc(STN[ss[0]][2])}, ${ss.length - 1} stop${ss.length > 2 ? 's' : ''}, get off at ${esc(STN[ss[ss.length - 1]][2])}</span>`; }).join('') : '';
      return `<li class="move"><span></span><span class="rail"></span><p>${/^Walk/i.test(s[1]) ? '🚶' : '🚆'} ${esc(s[1])}${det}</p></li>`; }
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
  <div class="hero c-${d.city}" data-k="${(MOTIF[d.city] || {}).k || '旅'}"><small>Day ${d.n} · ${fmt(d.date)} 2027</small><h2>${esc(d.title)}</h2>
   <p class="motto">${esc((MOTIF[d.city] || {}).line || '')}</p><p>${esc(T.CITY[d.city])}${d.hotel ? ' · sleeping in ' + esc(d.hotel) : ''}</p></div>
  <div class="sec dayhead">
   ${d.fuji ? '<span class="tag fuji">Fuji swap day</span>' : ''}
   <div class="opts" role="group" aria-label="Plan options">${opts.map(x => `<button data-opt="${x.k}" aria-pressed="${x.k === k}"><b>${x.k}</b>${esc(x.name)}</button>`).join('')}</div>
   <p class="fit">Best for: ${esc(o.fit)}${k === 'F' ? '. Check <a href="https://isfujivisible.com/" target="_blank" rel="noopener">isfujivisible.com</a> the evening before (updates about 16:00 Japan time).' : ''}</p></div>
  ${d.n >= 6 && d.n <= 9 ? `<p class="alpsnote">⛰ Prefer the Japanese Alps to Hakone? <a href="#alps-1">See the two Alps versions</a> (they replace ${d.n <= 8 ? 'these days' : 'this day in version 2'}).</p>` : ''}
  <ol class="tt">${rows}</ol>
  ${walks}
  <div id="eats"></div>
  <div class="sec"><h3 class="s">If the weather turns</h3><div class="wx">
   <div><h4>Rainy</h4><ul>${w.rain.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Hot</h4><ul>${w.hot.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
   <div><h4>Cold</h4><ul>${w.cold.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <p class="note">Times are a plan, not a schedule: check opening hours and book timed tickets ahead (see Info).</p></div>`;
  panel.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => { store.set('opt' + d.n, b.dataset.opt); dayView(d.n); panel.scrollTo({top:0}); }));
  panel.querySelectorAll('[data-fly]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.fly]; if (p) map.setView([p.lat, p.lng], 16); }));
  const R = drawRoute(o.steps, streets, startOf(d.n, o.steps), baseOf(d.n));
  $('eats').innerHTML = eatsHtml(R.eats);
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
  panel.innerHTML = `<div class="hero c-trips" data-k="旅"><small>Out of the city</small><h2>Day trips and excursions</h2><p class="motto">Temples in the mountains, islands, castles and flower fields</p></div><div class="sec">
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
    if (sel) { const R = drawRoute(x.steps, streets, x.from, x.base); setTimeout(() => { const el = $('eats-' + x.n); if (el) el.innerHTML = eatsHtml(R.eats); }); return; }
    const R = buildLegs(x.steps, x.from, x.base); pts.push(...drawLegs(R.legs, routeLayer, TRIPC[i], 9999));
    const last = R.stops[R.stops.length - 1], mid = R.stops[Math.floor(R.stops.length / 2)] || last;
    L.marker(mid.ll, {icon:icon(`<div class="pin" style="background:${TRIPC[i]}">${x.n}</div>`, '', 28), zIndexOffset:900})
      .bindTooltip(`Day ${x.n}: ${esc(x.title)}`, {permanent:true, direction:'right', className:'lbl', offset:[15, 0]})
      .on('click', () => { location.hash = `alps-${A.id}-${x.n}`; }).addTo(routeLayer); });
  if (!sel && pts.length) fit(L.latLngBounds(pts).pad(.08));
  panel.innerHTML = `<div class="hero c-alps" data-k="山"><small>Instead of Hakone</small><h2>Japanese Alps</h2><p class="motto">Snow walls, thatched villages and the morning markets of Takayama</p></div><div class="sec">
   <p class="lead">Two ways to swap Hakone for the Alps. Your main plan does not change unless you choose one.</p>
   <div class="opts" role="group">${T.ALPS.map(a => `<a class="optlink" href="#alps-${a.id}" aria-pressed="${a === A}"><b>${a.id}</b>${esc(a.name)}</a>`).join('')}</div>
   <p class="fit"><b>What it replaces:</b> ${esc(A.swaps)}</p>
   <ul class="tips">${A.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
   <p class="lead">Tap a day to see its route and times on the map.${sel ? ` <a href="#alps-${A.id}">Show all days</a>` : ''}</p></div>
   ${A.days.map((x, i) => { const streets = T.STREETS.filter(st => st.on.includes('alps' + A.id + '-' + x.n));
     return `<div class="sec"><h3 class="s"><a href="#alps-${A.id}-${x.n}" style="color:${TRIPC[i]}">Day ${x.n} · ${fmt(x.date)}: ${esc(x.title)}</a></h3><p class="lead">Sleeping in ${esc(x.hotel)}</p>
     ${sel === x || !sel ? `<ol class="tt">${stepRows(x.steps)}</ol>` : ''}${sel === x ? `<div id="eats-${x.n}"></div>` : ''}
     ${streets.length && (sel === x || !sel) ? streets.map(st => `<div class="card walk"><h4>${st.market ? '🏮 Market: ' : '🛍 '}${esc(st.name)}</h4><p>${esc(st.what)}</p><div class="links"><a href="${walkUrl(st)}" target="_blank" rel="noopener">Walk it in Google Maps</a></div></div>`).join('') : ''}</div>`; }).join('')}`;
  panel.querySelectorAll('[data-fly]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.fly]; if (p) map.setView([p.lat, p.lng], 16); }));
}
function hotelsView() {
  routeLayer.clearLayers(); hotelLayer.addTo(map);
  panel.innerHTML = `<div class="sec"><h2 class="t">Hotels near the trains</h2>
   <p class="lead">Roomy options only, each a short walk from the station you use most. For 7 people, book two apartments (4 + 3) or three larger rooms. <span class="ok">Checked</span> means the room size comes from the hotel's or a guide's page.</p>
   ${T.HOTELS.map(s => `<h3 class="s">${esc(s.stay)}</h3><p class="lead">Base: <b>${esc(s.base)}</b>. ${esc(s.why)}</p>
   ${s.list.map((h, i) => `${h.more && !(s.list[i - 1] || {}).more ? '<p class="lead"><b>More options, up to 15 min walk from a station</b></p>' : ''}<div class="card"><h4><button data-h="${h.k}">${esc(h.name)}</button></h4><div class="meta">${esc(h.type)} · ${esc(h.walk)}</div>
     <p>${esc(h.rooms)} ${h.checked ? '<span class="ok">Checked</span>' : '<span class="todo">Size to confirm</span>'}</p>
     ${h.reviews ? `<div class="revs"><span class="revtot">★ ${h.reviews.reduce((a, r) => a + (r.count || 0), 0).toLocaleString('en')} reviews</span>${h.reviews.map(r => `<a class="rev" href="${esc(r.url)}" target="_blank" rel="noopener"><b>${esc(r.site)}</b> ${esc(r.score)}${r.count ? ` · ${r.count.toLocaleString('en')}` : ''}</a>`).join('')}<a class="rev" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name)}" target="_blank" rel="noopener"><b>Google</b> reviews ↗</a></div>` : ''}
     <div class="links"><a href="${esc(h.url)}" target="_blank" rel="noopener">Hotel info</a><a href="${gmap(h)}" target="_blank" rel="noopener">Google Maps</a></div></div>`).join('')}`).join('')}
   <p class="note">Review scores and counts from Hotels.com, Trip.com, Tripadvisor, Agoda and live booking-site listings (Dec 2026); walk times for the extra options are approximate; tap a site to read the reviews. Nothing is booked yet.</p></div>`;
  panel.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => { const p = PLACE[b.dataset.h]; map.setView([p.lat, p.lng], 16); }));
  const pts = HOTEL.map(h => [h.lat, h.lng]); fit(L.latLngBounds(pts).pad(.1));
}
const SHOP_DAY = o => { const m = o.match(/^(\d+)([A-Z])$/); if (!m) return null; const d = T.DAYS.find(x => x.n === +m[1]); const p = d && d.opts.find(x => x.k === m[2]); return d && p ? {n:d.n, k:p.k, label:`Day ${d.n} ${p.k} · ${d.date.slice(8)} Apr`} : null; };
for (const r of T.SHOPS) L.circleMarker([r[2], r[3]], {radius:8, color:'#fff', weight:2, fillColor:'#8e44ad', fillOpacity:1})
  .bindPopup(pinPop(r[0], `<p>${esc(r[4])} · ${esc(r[1])}</p><p>${esc(r[5])}</p>`, {name:r[0], lat:r[2], lng:r[3]})).addTo(shopLayer);
function shopView() {
  routeLayer.clearLayers(); shopLayer.addTo(map); streetLayer.addTo(map);
  const days = on => on.map(SHOP_DAY).filter(Boolean).map(d => `<a class="rev" href="#day-${d.n}" data-opt="${d.n}|${d.k}"><b>${esc(d.label)}</b></a>`).join('');
  const groups = {}; for (const r of T.SHOPS) { const c = r[1].split(':')[0].replace(/ \(.*/, ''); (groups[c] = groups[c] || []).push(r); }
  panel.innerHTML = `<div class="sec"><h2 class="t">Shopping</h2>
   <p class="lead">Outlets, malls and shopping streets, with the day and option they belong to. Tap a day to open it. Bring passports: purchases over ¥5,000 in one shop are tax-free, refunded at the airport.</p>
   ${Object.entries(groups).sort((x, y) => ['Tokyo','Hakone','Kyoto','Osaka'].indexOf(x[0]) - ['Tokyo','Hakone','Kyoto','Osaka'].indexOf(y[0])).map(([c, l]) => `<h3 class="s">${esc(c)}</h3>${l.map((r, i) => `<div class="card"><h4><button data-s="${esc(r[0])}">${esc(r[0])}</button></h4><div class="meta">${esc(r[4])} · ${esc(r[1])}</div><p>${esc(r[5])}</p>
     <div class="revs">${days(r[6])}</div>
     <div class="links"><a href="${gdir({lat:r[2], lng:r[3]})}" target="_blank" rel="noopener">Navigate</a><a href="${gmap({name:r[0], lat:r[2], lng:r[3]})}" target="_blank" rel="noopener">Google Maps</a></div></div>`).join('')}`).join('')}
   <h3 class="s">Shopping streets on the daily routes</h3>
   ${T.STREETS.filter(x => !x.market && x.on.some(SHOP_DAY)).map(x => `<div class="card"><h4>${esc(x.name)}</h4><div class="meta">${esc(x.city)}</div><p>${esc(x.what)}</p><div class="revs">${days(x.on)}</div></div>`).join('')}
   <p class="note">Shop opening hours: most open 10:00 to 20:00 or 21:00. Don Quijote stays open late or all night.</p></div>`;
  panel.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { const r = T.SHOPS.find(x => x[0] === b.dataset.s); map.setView([r[2], r[3]], 16); }));
  panel.querySelectorAll('[data-opt]').forEach(a => a.addEventListener('click', () => { const [n, k] = a.dataset.opt.split('|'); store.set('opt' + n, k); }));
  fit(L.latLngBounds(T.SHOPS.map(r => [r[2], r[3]])).pad(.1));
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
   <p class="lead">The Fuji day floats onto any day with a green dot (days 2, 3, 5, 7, 15, 16, 17). Check <a href="https://isfujivisible.com/" target="_blank" rel="noopener">isfujivisible.com</a> (1 to 10 score, 10 days ahead, Kawaguchiko and Hakone sides) or <a href="http://fuji-san.info" target="_blank" rel="noopener">fuji-san.info</a> (hourly). Mornings are clearest.</p>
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
   <p>All outlets, malls and shopping streets are on the <a href="#shop">Shopping</a> page. Bring passports. Since 1 Nov 2026 the tax is refunded at the airport after customs checks the goods, so keep them unused in carry-on and leave extra time at Narita.</p>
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
  if (h === 'hotels' || h === 'food' || h === 'info' || h === 'trips' || h === 'shop') v = h;
  for (const a of NAV.children) a.setAttribute('aria-current', a.dataset.n === v ? 'page' : 'false');
  for (const l of [hotelLayer, foodLayer, shopLayer]) if (v === 'day' || v !== 'shop' && l === shopLayer) map.removeLayer(l);
  if (v === 'alps') alpsView(am[1], +am[2] || 0); else if (v === 'trips') tripsView(); else if (v === 'hotels') hotelsView(); else if (v === 'food') foodView(); else if (v === 'shop') shopView(); else if (v === 'info') infoView();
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
