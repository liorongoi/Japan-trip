/* Japan family trip, 11 to 28 April 2027. All plan data for the app.
   P: places used in the daily plans. kind: s = sight, t = station, h = hotel, f = food, o = shopping */
window.TRIP = (() => {
const P = {
 // Tokyo stations and base
 nrt:['Narita Airport Terminal 1',35.7720,140.3929,'t'],
 keiseiueno:['Keisei Ueno Station (Skyliner)',35.7113,139.7737,'t'],
 ueno:['JR Ueno Station',35.7138,139.7773,'t'],
 tokyost:['JR Tokyo Station',35.6812,139.7671,'t'],
 shinjukust:['JR Shinjuku Station',35.6896,139.7006,'t'],
 // Tokyo sights
 sensoji:['Senso-ji Temple and Nakamise',35.7148,139.7967,'s'],
 kappabashi:['Kappabashi Kitchen Street',35.7130,139.7891,'o'],
 skytree:['Tokyo Skytree',35.7101,139.8107,'s'],
 akiba:['Akihabara arcades and electronics',35.6984,139.7731,'o'],
 ameyoko:['Ameyoko market street',35.7100,139.7745,'o'],
 uenopark:['Ueno Park (late cherries)',35.7156,139.7745,'s'],
 kahaku:['National Museum of Nature and Science',35.7163,139.7764,'s'],
 yanaka:['Yanaka Ginza old town',35.7277,139.7660,'s'],
 nezu:['Nezu Shrine azalea festival',35.7202,139.7608,'s'],
 asakusapier:['Asakusa water-bus pier',35.7110,139.7980,'t'],
 hamarikyu:['Hama-rikyu Gardens',35.6597,139.7634,'s'],
 ginza:['Ginza shopping (Uniqlo, Itoya, Ginza Six)',35.6717,139.7650,'o'],
 meiji:['Meiji Jingu Shrine',35.6764,139.6993,'s'],
 takeshita:['Takeshita Street, Harajuku',35.6716,139.7031,'o'],
 omotesando:['Omotesando',35.6654,139.7120,'o'],
 parco:['Shibuya Parco (Nintendo, Pokemon Center)',35.6620,139.6987,'o'],
 shibuyasky:['Shibuya Sky and Scramble Crossing',35.6585,139.7023,'s'],
 gotokuji:['Gotokuji (lucky-cat temple)',35.6489,139.6474,'s'],
 shimokita:['Shimokitazawa vintage shops',35.6616,139.6680,'o'],
 ghibli:['Ghibli Museum, Mitaka',35.6962,139.5704,'s'],
 inokashira:['Inokashira Park swan boats',35.6997,139.5737,'s'],
 harmonica:['Harmonica Yokocho, Kichijoji',35.7032,139.5797,'f'],
 imperial:['Imperial Palace East Gardens',35.6852,139.7528,'s'],
 yasukuni:['Yasukuni Shrine (spring sumo)',35.6941,139.7436,'s'],
 tokyodome:['Tokyo Dome (Giants baseball)',35.7056,139.7519,'s'],
 disneysea:['Tokyo DisneySea',35.6267,139.8851,'s'],
 disneyland:['Tokyo Disneyland',35.6329,139.8804,'s'],
 maihama:['JR Maihama Station',35.6365,139.8838,'t'],
 teamlab:['teamLab Planets',35.6491,139.7898,'s'],
 toyosu:['Toyosu Market',35.6455,139.7850,'s'],
 gundam:['Odaiba Gundam (DiverCity)',35.6251,139.7756,'s'],
 tsukiji:['Tsukiji Outer Market',35.6654,139.7707,'f'],
 kamakura:['Kamakura Great Buddha',35.3167,139.5358,'s'],
 hasedera:['Hase-dera Temple',35.3125,139.5332,'s'],
 enoshima:['Enoshima Island',35.2995,139.4800,'s'],
 nikko:['Nikko Toshogu',36.7580,139.5988,'s'],
 kegon:['Kegon Falls',36.7383,139.5022,'s'],
 hitachi:['Hitachi Seaside Park (nemophila)',36.4046,140.5935,'s'],
 // Fuji
 kawaguchiko:['Kawaguchiko Station',35.4986,138.7686,'t'],
 kachikachi:['Kachi Kachi Ropeway',35.5013,138.7718,'s'],
 oishi:['Oishi Park (Fuji reflection)',35.5222,138.7419,'s'],
 chureito:['Chureito Pagoda',35.5011,138.8019,'s'],
 fujiq:['Fuji-Q Highland',35.4872,138.7797,'s'],
 gotemba:['Gotemba Premium Outlets',35.3070,138.9670,'o'],
 // Hakone
 odawara:['Odawara Station',35.2564,139.1553,'t'],
 odawaracastle:['Odawara Castle',35.2508,139.1535,'s'],
 yumoto:['Hakone-Yumoto Station',35.2326,139.1069,'t'],
 hakoneshrine:['Hakone Shrine lake torii',35.2048,139.0254,'s'],
 motohakone:['Moto-Hakone pier',35.2003,139.0262,'t'],
 togendai:['Togendai pier and ropeway',35.2550,139.0040,'t'],
 owakudani:['Owakudani volcanic valley',35.2441,139.0197,'s'],
 gora:['Gora (cable car)',35.2501,139.0475,'t'],
 openair:['Hakone Open-Air Museum',35.2446,139.0508,'s'],
 yunessun:['Yunessun swimsuit onsen park',35.2397,139.0437,'s'],
 littleprince:['Little Prince Museum, Sengokuhara',35.2730,139.0200,'s'],
 pola:['Pola Museum of Art',35.2667,139.0381,'s'],
 // Kyoto
 kyotost:['JR Kyoto Station',34.9858,135.7588,'t'],
 toji:['To-ji Temple (Kobo-ichi market on the 21st)',34.9806,135.7478,'s'],
 gion:['Gion and Yasaka Shrine',35.0037,135.7785,'s'],
 pontocho:['Pontocho alley',35.0055,135.7710,'f'],
 kaburenjo:['Miyako Odori (Gion Kobu Kaburenjo)',35.0018,135.7760,'s'],
 railmuseum:['Kyoto Railway Museum',34.9873,135.7426,'s'],
 kyotoaq:['Kyoto Aquarium',34.9877,135.7468,'s'],
 inari:['Fushimi Inari Taisha',34.9671,135.7727,'s'],
 kiyomizu:['Kiyomizu-dera',34.9949,135.7850,'s'],
 sannenzaka:['Sannenzaka and Ninenzaka lanes',34.9965,135.7810,'o'],
 kodaiji:['Kodai-ji',35.0006,135.7811,'s'],
 jikkoku:['Fushimi Jikkokubune boat and Gekkeikan',34.9318,135.7615,'s'],
 bamboo:['Arashiyama bamboo grove',35.0170,135.6713,'s'],
 tenryuji:['Tenryu-ji',35.0158,135.6738,'s'],
 monkey:['Iwatayama Monkey Park',35.0094,135.6772,'s'],
 otagi:['Otagi Nenbutsu-ji (1,200 statues)',35.0287,135.6587,'s'],
 torokko:['Torokko Saga (Sagano Romantic Train)',35.0182,135.6802,'t'],
 kameoka:['Hozugawa river boat (Kameoka)',35.0170,135.5880,'s'],
 ginkakuji:['Ginkaku-ji and Philosopher\'s Path',35.0270,135.7982,'s'],
 nanzenji:['Nanzen-ji aqueduct',35.0110,135.7944,'s'],
 kurama:['Kurama-dera',35.1185,135.7708,'s'],
 kifune:['Kifune Shrine',35.1215,135.7629,'s'],
 kinkakuji:['Kinkaku-ji (Golden Pavilion)',35.0394,135.7292,'s'],
 ryoanji:['Ryoan-ji rock garden',35.0345,135.7183,'s'],
 nishiki:['Nishiki Market',35.0050,135.7649,'f'],
 samurai:['Samurai and Ninja Museum',35.0057,135.7656,'s'],
 teramachi:['Teramachi and Shinkyogoku arcades',35.0060,135.7680,'o'],
 toei:['Toei Kyoto Studio Park',35.0167,135.7096,'s'],
 nijo:['Nijo Castle',35.0142,135.7481,'s'],
 koka:['Koka Ninja Village',34.9389,136.1517,'s'],
 // Nara, Uji, Himeji
 kintetsunara:['Kintetsu-Nara Station',34.6844,135.8270,'t'],
 narapark:['Nara Park deer',34.6851,135.8430,'s'],
 todaiji:['Todai-ji Great Buddha',34.6890,135.8398,'s'],
 kasuga:['Kasuga Taisha',34.6812,135.8484,'s'],
 byodoin:['Byodo-in (wisteria)',34.8893,135.8077,'s'],
 himeji:['Himeji Castle',34.8394,134.6939,'s'],
 kokoen:['Kokoen Garden',34.8375,134.6905,'s'],
 // Osaka
 osakast:['JR Osaka Station',34.7025,135.4959,'t'],
 usj:['Universal Studios Japan',34.6654,135.4323,'s'],
 citywalk:['Universal CityWalk',34.6672,135.4350,'f'],
 osakajo:['Osaka Castle',34.6873,135.5262,'s'],
 shinsekai:['Shinsekai and Tsutenkaku (Tower Slider)',34.6525,135.5063,'s'],
 dotonbori:['Dotonbori',34.6687,135.5013,'s'],
 hozenji:['Hozenji Yokocho',34.6680,135.5026,'s'],
 kaiyukan:['Osaka Aquarium Kaiyukan',34.6545,135.4290,'s'],
 tempozan:['Tempozan Ferris wheel and Legoland',34.6566,135.4310,'s'],
 umedasky:['Umeda Sky Building',34.7053,135.4896,'s'],
 hepfive:['HEP Five Ferris wheel',34.7039,135.5004,'s'],
 pokeumeda:['Pokemon Center Osaka (Daimaru Umeda)',34.7019,135.4970,'o'],
 nambayasaka:['Namba Yasaka Shrine (lion head)',34.6614,135.4973,'s'],
 kuromon:['Kuromon Market',34.6652,135.5065,'f'],
 denden:['Den Den Town',34.6585,135.5055,'o'],
 shinsaibashi:['Shinsaibashi-suji and Amerikamura',34.6720,135.5010,'o'],
 shinosaka:['Shin-Osaka Station',34.7334,135.5002,'t'],
 hiroshima:['Hiroshima Peace Memorial Park',34.3955,132.4536,'s'],
 miyajima:['Miyajima Itsukushima Shrine',34.2959,132.3199,'s'],
 kitano:['Kobe Kitano old houses',34.7010,135.1905,'s'],
 harborland:['Kobe Harborland',34.6795,135.1860,'s'],
 minoo:['Minoo Park waterfall',34.8530,135.4720,'s'],
 cupnoodle:['Cup Noodles Museum Ikeda',34.8190,135.4300,'s'],
 rinku:['Rinku Premium Outlets',34.4080,135.2950,'o'],
 // Tokyo second stay
 edotokyo:['Edo-Tokyo Museum',35.6966,139.7956,'s'],
 kameido:['Kameido Tenjin wisteria',35.7029,139.8212,'s'],
 charstreet:['Tokyo Character Street and Ramen Street',35.6800,139.7680,'f'],
 kitte:['KITTE rooftop garden, Marunouchi',35.6796,139.7645,'s'],
 tmg:['Tokyo Metropolitan Government observatory',35.6896,139.6917,'s'],
 omoide:['Omoide Yokocho and Godzilla head',35.6929,139.6996,'f'],
 sunshine:['Sunshine City and Pokemon Center Mega',35.7289,139.7193,'o'],
 nakano:['Nakano Broadway',35.7087,139.6655,'o'],
 koenji:['Koenji vintage shops',35.7053,139.6496,'o'],
 ashikaga:['Ashikaga Flower Park (wisteria)',36.3142,139.5198,'s'],
 hpstudio:['Harry Potter Studio Tour Tokyo',35.7438,139.6464,'s'],
 naritasan:['Naritasan temple and Omotesando',35.7860,140.3180,'s'],
 shisui:['Shisui Premium Outlets',35.7230,140.2690,'o']
};

/* Hotels: roomy options close to train stations. size = largest suitable room, from the hotel's own page where checked. */
const HOTELS = [
 {stay:'Tokyo, 11 to 16 Apr (5 nights)', base:'Ueno', why:'Skyliner straight from Narita (41 min), 5 min to Asakusa, direct JR to Disney, Hakone (Odawara) and Hitachi.', list:[
  {k:'h_mimaru_ueno_n',name:'MIMARU Tokyo Ueno North',lat:35.7165,lng:139.7790,type:'Apartment hotel',walk:'4 min to JR Ueno',rooms:'Premium Family Apartment 50 m² for up to 6, or two 37 m² apartments for 4 + 3. Kitchen and washer.',checked:true,reviews:[{"site": "Hotels.com", "score": "9.2/10", "count": 538, "url": "https://uk.hotels.com/ho641935584/mimaru-tokyo-ueno-north-tokyo-japan"}, {"site": "Trip.com", "score": "9.1/10", "count": 68, "url": "https://uk.trip.com/hotels/tokyo-hotel-detail-13671810/mimaru-tokyo-ueno-north"}],url:'https://mimaruhotels.com/hotel/ueno-north/'},
  {k:'h_mimaru_ueno_e',name:'MIMARU Tokyo Ueno East',lat:35.7120,lng:139.7810,type:'Apartment hotel',walk:'3 min to JR Ueno',rooms:'Family apartments for 4 to 6 (MIMARU rooms sleep 4 to 10).',checked:false,reviews:[{"site": "Hotels.com", "score": "9.4/10", "count": 642, "url": "https://uk.hotels.com/ho773190240/mimaru-tokyo-ueno-east-tokyo-japan"}, {"site": "Trip.com", "score": "9.1/10", "count": 47, "url": "https://ae.trip.com/hotels/tokyo-hotel-detail-21864150/mimaru-tokyo-ueno-east"}],url:'https://mimaruhotels.com/en/destination/tokyo/'},
  {k:'h_mitsui_ueno',name:'Mitsui Garden Hotel Ueno',lat:35.7117,lng:139.7766,type:'Business hotel, upper tier',walk:'1 to 2 min to JR Ueno',rooms:'Book the larger twin or triple rooms, not the standard doubles. 3 rooms for 7.',checked:false,reviews:[{"site": "Hotels.com", "score": "8.8/10", "count": 1000, "url": "https://ph.hotels.com/ho354582/mitsui-garden-hotel-ueno-tokyo-japan"}, {"site": "Trip.com", "score": "9.0/10", "count": 1837, "url": "https://ca.trip.com/hotels/tokyo-hotel-detail-688243/mitsui-garden-hotel-ueno/"}],url:'https://www.google.com/search?q=Mitsui+Garden+Hotel+Ueno'}]},
 {stay:'Hakone, 16 to 18 Apr (2 nights)', base:'Lake Ashi or Hakone-Yumoto', why:'A ryokan night with onsen. Japanese-style rooms are large and sleep 4 to 6 on futons.', list:[
  {k:'h_hanaori',name:'Hakone Ashinoko Hanaori',lat:35.2537,lng:139.0058,type:'Lakeside onsen resort',walk:'Next to Togendai pier and ropeway (bus from Hakone-Yumoto)',rooms:'Family rooms, terrace-bath rooms, bookable private baths. Request through OlaChill or direct.',checked:true,reviews:[{"site": "Agoda", "score": "9.4/10", "count": 11050, "url": "https://www.agoda.com/search?q=Hakone%20Ashinoko%20Hanaori"}, {"site": "Hotels.com", "score": "9.2/10", "count": 1349, "url": "https://uk.hotels.com/ho678318/hakone-ashinoko-hanaori-hakone-japan"}, {"site": "Trip.com", "score": "9.2/10", "count": 486, "url": "https://www.trip.com/hotels/hakone-hotel-detail-7599186/hakone-ashinoko-hanaori/"}],url:'https://olachill.com/en/japan-ryokan/hakone-hanaori'},
  {k:'h_matsuzakaya',name:'Matsuzakaya Honten',lat:35.2130,lng:139.0390,type:'Historic ryokan (1662)',walk:'Ashinoyu bus stop',rooms:'Rooms with open-air baths, own hot spring.',checked:true,reviews:[{"site": "Hotels.com", "score": "9.8/10", "count": 190, "url": "https://www.hotels.com/ho931781600/matsuzakaya-honten-hakone-japan/"}, {"site": "Trip.com", "score": "9.0/10", "count": 99, "url": "https://ph.trip.com/hotels/hakone-hotel-detail-3798596/matsuzakaya-honten"}],url:'https://olachill.com/en/japan-ryokan/matsuzakaya-honten'},
  {k:'h_yumoto',name:'Hotels by Hakone-Yumoto Station',lat:35.2322,lng:139.1050,type:'Onsen hotels',walk:'2 to 10 min to Hakone-Yumoto Station',rooms:'Best if you want the train at the door. Ask for Japanese-style rooms for 4 + 3.',checked:false,url:'https://www.google.com/maps/search/?api=1&query=hotel+near+Hakone-Yumoto+Station'}]},
 {stay:'Kyoto, 18 to 23 Apr (5 nights)', base:'Kyoto Station', why:'Every day trip leaves from here: JR to Inari, Arashiyama, Uji, Nara, Himeji; Kintetsu to Nara; buses to Gion.', list:[
  {k:'h_granvia_k',name:'Hotel Granvia Kyoto',lat:34.9858,lng:135.7588,type:'Station hotel',walk:'Inside Kyoto Station',rooms:'Granvia Family room 62 m², four beds plus an extra bed for a fifth guest. Add one twin for the other 2.',checked:true,reviews:[{"site": "Tripadvisor", "score": "4.4/5", "count": 3838, "url": "https://www.tripadvisor.com/Hotel_Review-d1071189"}, {"site": "Hotels.com", "score": "9.4/10", "count": 1831, "url": "https://au.hotels.com/ho160944/hotel-granvia-kyoto-kyoto-japan"}, {"site": "Trip.com", "score": "9.3/10", "count": 607, "url": "https://uk.trip.com/hotels/kyoto-hotel-detail-993497/hotel-granvia-kyoto/review.html"}],url:'https://thejapanode.com/guides/best-family-hotels-kyoto'},
  {k:'h_mimaru_kyoto',name:'MIMARU Kyoto Station',lat:34.9836,lng:135.7603,type:'Apartment hotel',walk:'2 min to the Hachijo East Exit',rooms:'Family Apartment 40 m² (2 singles and a bunk), kitchen. Two apartments for 7.',checked:true,reviews:[{"site": "Hotels.com", "score": "9.8/10", "count": 467, "url": "https://hotels.com/ho1154910944/mimaru-kyoto-station-kyoto-japan"}, {"site": "Trip.com", "score": "9.7/10", "count": 48, "url": "https://ph.trip.com/hotels/kyoto-hotel-detail-40694354/mimaru-kyoto-station"}],url:'https://mimaruhotels.com/en/destination/kyoto/'},
  {k:'h_vischio',name:'Hotel Vischio Kyoto by Granvia',lat:34.9840,lng:135.7570,type:'Station hotel',walk:'South side of Kyoto Station',rooms:'Family Room 39.5 m² with 4 beds.',checked:true,reviews:[{"site": "Hotels.com", "score": "9.4/10", "count": 1536, "url": "https://www.hotels.com/ho992708000/hotel-vischio-kyoto-by-granvia-kyoto-japan/"}, {"site": "Trip.com", "score": "9.5/10", "count": 1039, "url": "https://au.trip.com/hotels/kyoto-hotel-detail-25098068/hotel-vischio-kyoto-by-granvia"}],url:'https://thejapanode.com/guides/best-family-hotels-kyoto'},
  {k:'h_daiwa_hachijo',name:'Daiwa Roynet Hotel Kyoto Hachijoguchi',lat:34.9832,lng:135.7612,type:'Business hotel, roomy rooms',walk:'Near the Hachijo exit (a few minutes)',rooms:'Wide Deluxe Twin 36 m² for 3, Deluxe Twin 28 m² for 3. Skip the 18 m² rooms.',checked:true,reviews:[{"site": "Hotels.com", "score": "9.0/10", "count": 1000, "url": "https://hotels.com/ho370120/daiwa-roynet-hotel-kyoto-hachijoguchi-kyoto-japan"}, {"site": "Trip.com", "score": "9.3/10", "count": 482, "url": "https://uk.trip.com/hotels/kyoto-hotel-detail-704894/daiwa-roynet-hotel-kyoto-hachijoguchi/"}],url:'https://www.daiwaroynet.jp/en/kyoto-hachi/room'}]},
 {stay:'Osaka, 23 to 26 Apr (3 nights)', base:'Osaka / Umeda Station', why:'15 min to Universal Studios, 4 min to Shin-Osaka for the Shinkansen to Tokyo, 30 min to Kyoto, subway to Namba.', list:[
  {k:'h_granvia_o',name:'Hotel Granvia Osaka',lat:34.7020,lng:135.4958,type:'Station hotel',walk:'Inside JR Osaka Station',rooms:'Ask for family or deluxe triple rooms. Sizes not checked yet.',checked:false,reviews:[{"site": "Hotels.com", "score": "8.8/10", "count": null, "url": "https://in.hotels.com/ho160945/hotel-granvia-osaka-osaka-japan"}, {"site": "Trip.com", "score": "9.1/10", "count": 4101, "url": "https://ca.trip.com/hotels/osaka-hotel-detail-480887/hotel-granvia-osaka/"}],url:'https://www.google.com/search?q=Hotel+Granvia+Osaka+family+room'},
  {k:'h_respire',name:'Hotel Hankyu RESPIRE Osaka',lat:34.7045,lng:135.4950,type:'Modern hotel',walk:'About 3 min to JR Osaka (Grand Front)',rooms:'Ask for the larger triple or quad rooms. Sizes not checked yet.',checked:false,reviews:[{"site": "Hotels.com", "score": "9.2/10", "count": 5672, "url": "https://hotels.com/ho1149210464/hotel-hankyu-respire-osaka-osaka-japan"}, {"site": "Trip.com", "score": "9.2/10", "count": 3944, "url": "https://uk.trip.com/hotels/osaka-hotel-detail-37082416/hotel-hankyu-respire-osaka"}],url:'https://www.google.com/search?q=Hotel+Hankyu+RESPIRE+Osaka+rooms'},
  {k:'h_mimaru_namba',name:'MIMARU Osaka Namba Station',lat:34.6640,lng:135.5012,type:'Apartment hotel',walk:'Near Namba Station',rooms:'Apartments for 4 to 8. Best for Dotonbori nights and Rinku outlets; one extra change for Universal.',checked:false,reviews:[{"site": "Hotels.com", "score": "9.6/10", "count": 443, "url": "https://nz.hotels.com/ho2468691392/mimaru-osaka-namba-station-osaka-japan"}, {"site": "Trip.com", "score": "9.4/10", "count": 262, "url": "https://ae.trip.com/hotels/osaka-hotel-detail-94176886/mimaru-osaka-namba-station"}],url:'https://mimaruhotels.com/en/destination/kyoto/'}]},
 {stay:'Tokyo, 26 to 28 Apr (2 nights)', base:'Tokyo Station east side', why:'Shinkansen arrives at Tokyo Station; Narita Express leaves from it on the last day.', list:[
  {k:'h_mimaru_tse',name:'MIMARU Tokyo Station East',lat:35.6760,lng:139.7790,type:'Apartment hotel',walk:'2 min to Hatchobori (JR Keiyo and Hibiya lines), one stop from Tokyo Station',rooms:'Apartments for 4 to 8.',checked:false,reviews:[{"site": "Hotels.com", "score": "9.4/10", "count": 384, "url": "https://th.hotels.com/en/ho2468637312/mimaru-tokyo-station-east-tokyo-japan"}, {"site": "Trip.com", "score": "8.8/10", "count": 45, "url": "https://uk.trip.com/hotels/tokyo-hotel-detail-92435119/mimaru-tokyo-station-east"}],url:'https://mimaruhotels.com/en/destination/tokyo/'},
  {k:'h_mimaru_hatchobori',name:'MIMARU Tokyo Hatchobori',lat:35.6745,lng:139.7770,type:'Apartment hotel',walk:'2 min to Hatchobori Station',rooms:'Apartments for 4 to 8.',checked:false,reviews:[{"site": "Hotels.com", "score": "9.6/10", "count": 685, "url": "https://www.hotels.com/ho997744256/mimaru-tokyo-hatchobori-tokyo-japan/"}, {"site": "Trip.com", "score": "9.2/10", "count": 115, "url": "https://uk.trip.com/hotels/tokyo-hotel-detail-25195209/mimaru-tokyo-hatchobori"}],url:'https://mimaruhotels.com/en/destination/tokyo/'},
  {k:'h_metropolitan',name:'Hotel Metropolitan Tokyo Marunouchi',lat:35.6820,lng:139.7690,type:'Station hotel',walk:'At Tokyo Station, Nihonbashi exit',rooms:'Ask for the larger twin rooms. Sizes not checked yet.',checked:false,reviews:[{"site": "Hotels.com", "score": "9.4/10", "count": 2176, "url": "https://au.hotels.com/ho256266/hotel-metropolitan-tokyo-marunouchi-tokyo-japan"}, {"site": "Trip.com", "score": "9.2/10", "count": 741, "url": "https://uk.trip.com/hotels/tokyo-hotel-detail-1330921/hotel-metropolitan-tokyo-marunouchi"}],url:'https://www.google.com/search?q=Hotel+Metropolitan+Tokyo+Marunouchi'}]}
];

/* Restaurants and food stops, grouped by area. */
const FOOD = [
 {area:'Tokyo: Ueno and Asakusa',list:[
  ['Ameyoko street food','Ueno',35.7100,139.7745,'Street food, skewers, fruit','Easy first lunch after landing'],
  ['Asakusa Imahan','Asakusa',35.7128,139.7953,'Sukiyaki','Classic beef sukiyaki since 1895; book a private room'],
  ['Daikokuya Tempura','Asakusa',35.7125,139.7955,'Tempura rice bowls','Famous tendon near Senso-ji; queue at lunch'],
  ['Beef professional Asakusa','Asakusa',35.7115,139.7975,'Yakiniku','Family-friendly, 1 min from Asakusa Station (japan-food.guide)']]},
 {area:'Tokyo: Akihabara, Ginza, Tokyo Station',list:[
  ['Gyukatsu Motomura Akihabara','Akihabara',35.6990,139.7710,'Beef cutlet','Grill each slice yourself on a hot stone'],
  ['Tokyo Ramen Street','Tokyo Station',35.6795,139.7690,'Ramen (8 shops)','Rokurinsha tsukemen is the famous one'],
  ['Sukiyaki Jyuniten','Near Tokyo Station',35.6805,139.7700,'All-you-can-eat sukiyaki','Welcomes children, English menu (japan-food.guide)'],
  ['Sukiyaki Shabushabu Kagawa','Ginza',35.6710,139.7640,'Sukiyaki, shabu-shabu','Private rooms, kids menu (japan-food.guide)'],
  ['Pokemon Cafe Tokyo','Nihonbashi',35.6816,139.7745,'Character cafe','Book 31 days ahead at 18:00 Japan time']]},
 {area:'Tokyo: Harajuku, Shibuya, Shinjuku',list:[
  ['Kura Sushi Harajuku','Harajuku',35.6702,139.7027,'Conveyor sushi','Global flagship with a prize game every 5 plates'],
  ['Afuri Harajuku','Harajuku',35.6703,139.7085,'Yuzu ramen','Light citrus ramen, vegan option'],
  ['Tonkatsu Maisen Aoyama','Omotesando',35.6672,139.7110,'Tonkatsu','Big hall in an old bathhouse, good for groups'],
  ['Uobei Shibuya','Shibuya',35.6590,139.6983,'Conveyor sushi','Plates arrive on mini express lanes; cheap and fun'],
  ['Shabuzen Shibuya','Shibuya',35.6585,139.6995,'Shabu-shabu','Large private rooms, all-you-can-eat (japan-food.guide)'],
  ['Tsukitei Shinjuku','Shinjuku',35.6930,139.7020,'Sukiyaki','Private rooms, kids menu (japan-food.guide)'],
  ['Omoide Yokocho','Shinjuku',35.6929,139.6996,'Yakitori alleys','Walk through at dusk; tiny bars, pick one with space']]},
 {area:'Tokyo: Toyosu, Tsukiji, Tsukishima',list:[
  ['Tsukiji Outer Market','Tsukiji',35.6654,139.7707,'Seafood street food','Tamagoyaki, tuna skewers; mid-morning'],
  ['Monja Street Tsukishima','Tsukishima',35.6634,139.7832,'Monjayaki','Cook-it-yourself griddle; fun for 7 at one table']]},
 {area:'Hakone and Fuji',list:[
  ['Gyoza Center','Gora, Hakone',35.2491,139.0494,'Gyoza','Popular lunch on the Hakone loop'],
  ['Hatsuhana Soba','Hakone-Yumoto',35.2321,139.1049,'Soba','Classic soba by the river near the station'],
  ['Hoto Fudo','Kawaguchiko',35.4990,138.7700,'Hoto noodle stew','Fuji-area specialty, warming on a cold day']]},
 {area:'Kyoto',list:[
  ['Kyoto Ramen Koji','Kyoto Station 10F',34.9855,135.7585,'Ramen (many shops)','Quick dinner at the hotel door'],
  ['The Cube and Porta food courts','Kyoto Station',34.9850,135.7590,'Mixed','Comfortable for families (Inside Kyoto)'],
  ['Ganko Sushi Sanjo','Downtown',35.0087,135.7712,'Sushi and Japanese','Big tables, kids menu (Inside Kyoto)'],
  ['Katsukura Sanjo','Downtown',35.0087,135.7676,'Tonkatsu','Grind your own sesame; reliable'],
  ['Musashi Sushi','Kawaramachi',35.0085,135.7694,'Conveyor sushi','Cheap and quick downtown'],
  ['Nishiki Market','Downtown',35.0050,135.7649,'Street food','Eat at the stall; 10:00 to 11:00 is calmest'],
  ['Omen Ginkakuji','Philosopher\'s Path',35.0249,135.7953,'Udon','Udon in a dipping broth with seasonal toppings'],
  ['Okutan Nanzenji','Nanzen-ji',35.0118,135.7908,'Yudofu (hot tofu)','Garden setting; good on a cold day'],
  ['Arashiyama Yoshimura','Arashiyama',35.0136,135.6779,'Soba','River view by the Togetsukyo bridge'],
  ['Nakamura Tokichi Honten','Uji',34.8897,135.8050,'Matcha sweets','Matcha parfaits next to Byodo-in'],
  ['Kamameshi Shizuka','Nara',34.6850,135.8350,'Kamameshi rice pots','Near Nara Park'],
  ['Nakatanidou','Nara',34.6818,135.8296,'Mochi','High-speed mochi pounding show']]},
 {area:'Osaka',list:[
  ['Mizuno','Dotonbori',34.6687,135.5026,'Okonomiyaki','Michelin Bib; worth the queue; vegetarian options (Inside Osaka)'],
  ['Chibo Dotonbori','Dotonbori',34.6688,135.5017,'Okonomiyaki','English-friendly, big tables (Inside Osaka)'],
  ['Takoya Dotonbori Kukuru','Dotonbori',34.6688,135.5018,'Takoyaki','Try the surprise version (Inside Osaka)'],
  ['Takoyaki Doraku Wanaka','Sennichimae',34.6662,135.5036,'Takoyaki','Osaka favourite (Inside Osaka)'],
  ['Kushikatsu Daruma','Shinsekai',34.6522,135.5063,'Kushikatsu','The classic; no double dipping (Inside Osaka)'],
  ['Kiji','Umeda Sky Building B1',34.7053,135.4898,'Okonomiyaki','Reliable; long queues (Inside Osaka)'],
  ['Hanshin food floor','Umeda',34.7015,135.4985,'Department store food hall','Top pick for takeaway dinners (Inside Osaka)'],
  ['Harukoma','Tenma',34.7044,135.5115,'Sushi','Big portions, cheap; lunch lines (Inside Osaka)'],
  ['TAKOPA','Universal CityWalk',34.6667,135.4357,'Takoyaki hall','Five top shops under one roof (Inside Osaka)'],
  ['Naniwa Kuishinbo Yokocho','Tempozan',34.6555,135.4302,'Osaka classics','Retro food street next to Kaiyukan (Inside Osaka)']]},
 {area:'Day trips',list:[
  ['Kakiya','Miyajima',34.2973,132.3210,'Grilled oysters','Miyajima specialty'],
  ['Steakland Kobe','Kobe Sannomiya',34.6943,135.1957,'Kobe beef teppanyaki','Good-value Kobe beef lunch sets'],
  ['Kawatoyo Honten','Narita Omotesando',35.7803,140.3170,'Unagi (eel)','Eels prepared in front of the shop; for an evening flight']]}
];

const DAYS = [
{n:1,date:'2027-04-11',city:'tokyo',title:'Arrival and Ueno',hotel:'Ueno',opts:[
 {k:'A',name:'Easy first day in Ueno',fit:'Everyone tired after the flight',steps:[
  ['09:00','nrt','Land at Narita Terminal 1. Immigration and bags take about an hour. Buy Welcome Suica cards at the station (Android phones) or add Suica to Apple Wallet (iPhone).'],
  ['>','Keisei Skyliner from Narita Terminal 1 to Keisei Ueno, 41 min, about ¥2,580 per adult (half for the 11-year-old). Reserve the seats on the Keisei site or at the counter.'],
  ['11:30','h_mimaru_ueno_n','Drop bags at the hotel (check-in usually 15:00).'],
  ['>','Walk 8 min.'],
  ['12:00','ameyoko','Lunch at Ameyoko market street: skewers, fruit, takoyaki.'],
  ['>','Walk 5 min.'],
  ['13:30','uenopark','Ueno Park: late double cherries, Shinobazu Pond, Toshogu shrine.'],
  ['15:00','h_mimaru_ueno_n','Check in and rest.'],
  ['18:00','sensoji','Optional: Senso-ji lit up after dark (Ginza Line Ueno to Asakusa, 5 min). Dinner in Asakusa.']]},
 {k:'B',name:'Straight to bed',fit:'If the flight was rough',steps:[
  ['09:00','nrt','Land at Narita Terminal 1.'],
  ['>','Skyliner to Keisei Ueno, 41 min.'],
  ['11:30','h_mimaru_ueno_n','Drop bags, nap in the lobby or nearby café.'],
  ['17:30','ameyoko','Early dinner at Ameyoko, early night.']]}]},
{n:2,date:'2027-04-12',city:'tokyo',title:'Asakusa, Skytree, Akihabara',hotel:'Ueno',fuji:true,opts:[
 {k:'A',name:'Classic east Tokyo',fit:'First full day',steps:[
  ['>','Ginza Line Ueno to Asakusa, 5 min.'],
  ['07:45','sensoji','Senso-ji before the crowds, then Nakamise snacks as shops open at 9:00.'],
  ['>','Walk 10 min.'],
  ['10:00','kappabashi','Kappabashi Kitchen Street: knives, plastic food samples.'],
  ['12:00','sensoji','Lunch in Asakusa: Imahan sukiyaki or Daikokuya tempura.'],
  ['>','Walk 20 min over the Sumida River, or Tobu line 1 stop.'],
  ['13:30','skytree','Tokyo Skytree deck and Sumida Aquarium.'],
  ['>','Toei Asakusa Line to Asakusabashi, JR Sobu Line 1 stop to Akihabara, about 20 min.'],
  ['16:30','akiba','Akihabara: GiGO and Taito arcades, gacha halls, Yodobashi Akiba.'],
  ['19:00','akiba','Dinner: Gyukatsu Motomura. JR Yamanote back to Ueno, 4 min.']]},
 {k:'B',name:'Asakusa and the river',fit:'A calmer day on the water',steps:[
  ['07:45','sensoji','Senso-ji early, Nakamise.'],
  ['>','Water bus from Asakusa pier to Hama-rikyu, about 35 min.'],
  ['10:30','hamarikyu','Hama-rikyu Gardens and the teahouse on the pond.'],
  ['>','Walk 15 min.'],
  ['12:30','ginza','Lunch and shopping in Ginza.'],
  ['>','Ginza Line Ginza to Ueno, 12 min.']]},
 {k:'C',name:'Yanaka, Nezu, Ueno',fit:'Flowers and quiet old streets',steps:[
  ['>','JR Yamanote Ueno to Nippori, 4 min.'],
  ['09:00','yanaka','Yanaka Ginza old town: croquettes, cat statues.'],
  ['>','Walk 15 min.'],
  ['10:30','nezu','Nezu Shrine azalea hill and mini torii tunnel (¥500).'],
  ['>','Walk 20 min.'],
  ['13:00','kahaku','Ueno Park and the Nature and Science Museum (dinosaurs).'],
  ['>','JR 2 stops to Akihabara.'],
  ['17:00','akiba','Akihabara at night.']]}]},
{n:3,date:'2027-04-13',city:'tokyo',title:'Harajuku and Shibuya',hotel:'Ueno',fuji:true,opts:[
 {k:'A',name:'Harajuku to Shibuya',fit:'Teens, shopping, views',steps:[
  ['>','JR Yamanote Ueno to Harajuku, about 30 min.'],
  ['09:30','meiji','Meiji Jingu forest shrine.'],
  ['>','Walk 5 min.'],
  ['11:00','takeshita','Takeshita Street: crepes, purikura photo booths.'],
  ['12:30','takeshita','Lunch: Kura Sushi Harajuku or Afuri ramen.'],
  ['>','Walk down Omotesando to Shibuya, about 20 min.'],
  ['14:30','parco','Shibuya Parco 6F: Nintendo Tokyo and Pokemon Center.'],
  ['>','Walk 5 min.'],
  ['17:15','shibuyasky','Shibuya Sky sunset slot (tickets open 14 days ahead), then the Scramble Crossing.'],
  ['19:00','shibuyasky','Dinner: Uobei conveyor sushi or Shabuzen. Ginza Line Shibuya to Ueno direct, 30 min.']]},
 {k:'B',name:'Lucky cats and vintage',fit:'The 23-year-old and the 14-year-olds',steps:[
  ['>','JR to Shinjuku, Odakyu to Gotokuji, about 50 min.'],
  ['09:30','gotokuji','Gotokuji: thousands of maneki-neko lucky cats.'],
  ['>','Odakyu 3 stops, 10 min.'],
  ['11:30','shimokita','Shimokitazawa vintage shops and cafés, lunch.'],
  ['>','Keio Inokashira Line to Shibuya, 4 min.'],
  ['15:00','parco','Shibuya Parco, Scramble Crossing, dinner in Shibuya.']]},
 {k:'C',name:'Ghibli and Kichijoji',fit:'Anime fans (tickets open 10 Mar)',steps:[
  ['>','JR Chuo Line to Mitaka, about 45 min.'],
  ['10:00','ghibli','Ghibli Museum, timed entry.'],
  ['>','Walk 15 min through the park.'],
  ['12:30','inokashira','Inokashira Park swan boats.'],
  ['17:30','harmonica','Dinner in Harmonica Yokocho alleys.']]},
 {k:'D',name:'Sumo and baseball',fit:'Sports fans, all within 15 min',steps:[
  ['09:00','imperial','Imperial Palace East Gardens (open Tuesday; late cherries).'],
  ['>','Walk 20 min or Tozai Line 1 stop to Kudanshita.'],
  ['11:00','yasukuni','Yasukuni Shrine free Honozumo sumo, if it falls on this date (13 Apr in 2026). Confirm in Feb to Mar 2027.'],
  ['>','Walk 15 min.'],
  ['18:00','tokyodome','Giants baseball at Tokyo Dome (check the 2027 fixtures).']]}]},
{n:4,date:'2027-04-14',city:'tokyo',title:'Tokyo DisneySea',hotel:'Ueno',opts:[
 {k:'A',name:'DisneySea full day',fit:'Theme park lovers (dated tickets)',steps:[
  ['>','JR Ueno to Tokyo (7 min), walk 10 min to the Keiyo Line, Keiyo Line to Maihama (15 min). Leave 7:30.'],
  ['08:15','maihama','Maihama, then the Disney Resort Line to DisneySea.'],
  ['09:00','disneysea','DisneySea opens. Use the app for Premier Access on the big rides.'],
  ['21:00','disneysea','Park closes. Back the same way, about 45 min.']]},
 {k:'B',name:'Disneyland instead',fit:'If the 11-year-old prefers parades',steps:[
  ['08:15','maihama','Maihama Station.'],
  ['09:00','disneyland','Tokyo Disneyland full day.']]},
 {k:'C',name:'Kamakura and Enoshima',fit:'A break from the city',steps:[
  ['>','JR Ueno-Tokyo / Yokosuka Line to Kamakura, about 1 h 10 min.'],
  ['09:30','kamakura','Enoden to Hase: the Great Buddha.'],
  ['>','Walk 10 min.'],
  ['10:45','hasedera','Hase-dera, sea views.'],
  ['>','Enoden to Enoshima, 15 min.'],
  ['13:00','enoshima','Enoshima island, caves, lunch with shirasu.']]}]},
{n:5,date:'2027-04-15',city:'tokyo',title:'teamLab and Odaiba',hotel:'Ueno',fuji:true,opts:[
 {k:'A',name:'teamLab, Toyosu, Odaiba',fit:'Art, games, robots',steps:[
  ['>','JR to Shimbashi, Yurikamome to Shin-Toyosu, about 35 min.'],
  ['08:00','teamlab','teamLab Planets first slot (book from mid-Jan).'],
  ['>','Walk 5 min.'],
  ['10:15','toyosu','Toyosu Market viewing deck and sushi brunch.'],
  ['>','Yurikamome to Daiba, 15 min.'],
  ['13:00','gundam','DiverCity: life-size Gundam, Joypolis arcade park.'],
  ['>','Rinkai Line and JR back to Ueno, about 35 min.']]},
 {k:'B',name:'Tsukiji, teamLab, Ginza',fit:'Food lovers',steps:[
  ['>','Hibiya Line Ueno to Tsukiji direct, 15 min.'],
  ['08:00','tsukiji','Tsukiji Outer Market breakfast.'],
  ['>','Bus or taxi, 15 min.'],
  ['10:30','teamlab','teamLab Planets.'],
  ['>','Yurikamome to Shimbashi, walk to Ginza.'],
  ['14:00','ginza','Ginza: Uniqlo flagship, Itoya, Muji.']]},
 {k:'C',name:'Nikko day trip',fit:'Grand temples (2 h each way)',steps:[
  ['>','Tobu Spacia X from Asakusa, about 1 h 50 min.'],
  ['10:00','nikko','Toshogu and Rinnoji.'],
  ['>','Bus 45 min.'],
  ['14:00','kegon','Kegon Falls.']]},
 {k:'D',name:'Hitachi nemophila',fit:'The trip\'s most photogenic flowers',steps:[
  ['>','JR limited express Tokiwa from Ueno to Katsuta (about 75 min), then bus 15 min.'],
  ['09:30','hitachi','Hitachi Seaside Park: 5.3 million blue nemophila (bloom estimated 16 to 25 Apr). Under-15s free.']]}]},
{n:6,date:'2027-04-16',city:'hakone',title:'To Hakone',hotel:'Hakone',opts:[
 {k:'A',name:'Train to Hakone via Odawara',fit:'A relaxed travel day',steps:[
  ['08:30','h_mimaru_ueno_n','Check out. Send big bags to the Kyoto hotel by takkyubin the night before (arrives 18 Apr).'],
  ['>','JR Ueno-Tokyo Line direct to Odawara, about 1 h 35 min (Suica). Faster: Shinkansen Tokyo to Odawara, 35 min.'],
  ['10:30','odawara','Buy the Hakone Freepass at Odawara (covers buses, trains, ropeway, pirate ship).'],
  ['>','Walk 10 min.'],
  ['11:00','odawaracastle','Odawara Castle and its ninja museum, lunch.'],
  ['>','Hakone Tozan train to Hakone-Yumoto, 15 min, then bus to the hotel.'],
  ['15:00','h_hanaori','Check in, onsen, ryokan dinner in yukata.']]},
 {k:'B',name:'Via Gotemba outlets',fit:'Shoppers',steps:[
  ['>','Highway bus from Shinjuku Expressway Bus Terminal to Gotemba Premium Outlets, about 1 h 40 min.'],
  ['10:30','gotemba','Gotemba Premium Outlets, about 290 shops with a Fuji view.'],
  ['>','Bus to Sengokuhara / Togendai, about 40 to 60 min.'],
  ['16:30','h_hanaori','Check in.']]},
 {k:'C',name:'Via Fuji (if the north side scores high)',fit:'Clear-sky day',steps:[
  ['>','Fuji Excursion from Shinjuku to Kawaguchiko, 1 h 53 min (book 1 month ahead).'],
  ['09:30','kachikachi','Kachi Kachi Ropeway panorama.'],
  ['>','Retro bus, 15 min.'],
  ['11:00','oishi','Oishi Park Fuji reflection, lunch.'],
  ['>','Bus to Gotemba, then bus to Hakone, about 2 h in total.'],
  ['16:30','h_hanaori','Check in.']]}]},
{n:7,date:'2027-04-17',city:'hakone',title:'The Hakone loop',hotel:'Hakone',fuji:true,opts:[
 {k:'A',name:'Loop in reverse (Saturday crowds)',fit:'The classic, on a clear day',steps:[
  ['>','Bus to Moto-Hakone, about 30 min (Freepass).'],
  ['08:30','hakoneshrine','Hakone Shrine lake torii photo before the queue.'],
  ['09:30','motohakone','Pirate ship Moto-Hakone to Togendai, 40 min, Fuji on clear mornings.'],
  ['10:30','togendai','Ropeway to Owakudani.'],
  ['11:00','owakudani','Owakudani: steaming vents, black eggs.'],
  ['>','Ropeway to Sounzan, cable car down to Gora.'],
  ['12:45','gora','Lunch at Gyoza Center.'],
  ['>','Tozan train 1 stop.'],
  ['14:00','openair','Hakone Open-Air Museum, foot bath, Woods of Net.'],
  ['>','Bus 10 min.'],
  ['16:00','yunessun','Yunessun swimsuit onsen, all 7 together.']]},
 {k:'B',name:'Lake and museums',fit:'Less time on gondolas',steps:[
  ['09:00','hakoneshrine','Hakone Shrine and the old cedar avenue.'],
  ['10:30','motohakone','Pirate ship round trip.'],
  ['14:00','openair','Hakone Open-Air Museum.']]},
 {k:'C',name:'Slow Sengokuhara',fit:'Rest day',steps:[
  ['10:00','littleprince','Little Prince Museum.'],
  ['12:00','pola','Pola Museum of Art and its forest trail.'],
  ['15:00','h_hanaori','Afternoon onsen at the hotel.']]}]},
{n:8,date:'2027-04-18',city:'kyoto',title:'To Kyoto, Gion',hotel:'Kyoto',opts:[
 {k:'A',name:'Shinkansen and Gion',fit:'An easy travel day',steps:[
  ['09:30','h_hanaori','Check out.'],
  ['>','Bus and Tozan train to Odawara, about 1 h.'],
  ['11:00','odawara','Shinkansen Hikari Odawara to Kyoto, about 2 h. Reserve seats; bags over 160 cm (length + width + height) need an oversized-baggage seat.'],
  ['13:30','h_granvia_k','Check in at Kyoto Station.'],
  ['>','Bus 206 or two taxis (about ¥1,500 each), 15 min.'],
  ['15:30','gion','Yasaka Shrine and Gion. Stay on public streets (private alleys carry a ¥10,000 fine).'],
  ['18:00','pontocho','Dinner in Pontocho alley.']]},
 {k:'B',name:'Station area and trains',fit:'Rain, or train-loving kids',steps:[
  ['13:30','h_granvia_k','Check in.'],
  ['>','JR Sagano Line 1 stop to Umekoji-Kyotonishi.'],
  ['14:30','railmuseum','Kyoto Railway Museum: steam train ride, driving simulator.'],
  ['16:30','kyotoaq','Kyoto Aquarium next door.'],
  ['18:30','kyotost','Dinner at Kyoto Ramen Koji, 10F.']]},
 {k:'C',name:'Miyako Odori',fit:'Teens and adults (tickets open 6 Jan 2027)',steps:[
  ['13:30','h_granvia_k','Check in.'],
  ['16:30','kaburenjo','Miyako Odori geiko and maiko spring dance (12:30, 14:30 or 16:30 shows).'],
  ['18:00','gion','Gion evening walk and dinner.']]}]},
{n:9,date:'2027-04-19',city:'kyoto',title:'Fushimi Inari and Kiyomizu',hotel:'Kyoto',opts:[
 {k:'A',name:'The icons, early',fit:'Beat the crowds',steps:[
  ['>','JR Nara Line Kyoto to Inari, 5 min.'],
  ['07:15','inari','Fushimi Inari torii hike (2 to 3 h loop; crowds thin past Yotsutsuji).'],
  ['>','Keihan Fushimi-Inari to Kiyomizu-Gojo, then walk up 20 min (or taxis).'],
  ['10:45','kiyomizu','Kiyomizu-dera wooden stage.'],
  ['12:30','sannenzaka','Lunch and shops on Sannenzaka and Ninenzaka.'],
  ['14:00','kodaiji','Kodai-ji bamboo and gardens.'],
  ['18:30','kyotost','Dinner around Kyoto Station.']]},
 {k:'B',name:'Inari and Fushimi sake town',fit:'A quieter afternoon',steps:[
  ['07:15','inari','Fushimi Inari.'],
  ['>','Keihan to Chushojima, 10 min.'],
  ['11:00','jikkoku','Jikkokubune canal boat (book 30 days ahead at 22:00 JST), Gekkeikan museum.']]},
 {k:'C',name:'Kiyomizu and kimono',fit:'Photos',steps:[
  ['06:30','kiyomizu','Kiyomizu-dera at opening.'],
  ['09:00','sannenzaka','Kimono rental walk through the lanes.'],
  ['13:00','kodaiji','Kodai-ji, then Yasaka Shrine.']]}]},
{n:10,date:'2027-04-20',city:'kyoto',title:'Arashiyama',hotel:'Kyoto',opts:[
 {k:'A',name:'Bamboo, monkeys, 1,200 statues',fit:'Nature and animals',steps:[
  ['>','JR Sagano Line Kyoto to Saga-Arashiyama, 15 min.'],
  ['07:45','bamboo','Bamboo grove before 8:00.'],
  ['09:00','tenryuji','Tenryu-ji Zen garden.'],
  ['>','Walk over the Togetsukyo bridge, 15 min.'],
  ['10:30','monkey','Monkey Park (15 to 20 min climb).'],
  ['12:30','bamboo','Lunch: Arashiyama Yoshimura soba.'],
  ['>','Bus or taxi, 10 min.'],
  ['14:00','otagi','Otagi Nenbutsu-ji\'s funny moss statues.']]},
 {k:'B',name:'Romantic Train and river boat',fit:'Adventure (book 30 days ahead)',steps:[
  ['09:00','torokko','Sagano Romantic Train to Kameoka, 25 min (new train from Mar 2027).'],
  ['10:30','kameoka','Hozugawa river boat down the gorge, about 2 h.'],
  ['13:00','bamboo','Lunch in Arashiyama.']]},
 {k:'C',name:'Philosopher\'s Path',fit:'A gentle walk',steps:[
  ['09:30','ginkakuji','Ginkaku-ji, Philosopher\'s Path.'],
  ['12:00','ginkakuji','Lunch at Omen udon.'],
  ['13:30','nanzenji','Nanzen-ji aqueduct.']]},
 {k:'D',name:'Kurama to Kibune hike',fit:'Active teens',steps:[
  ['>','Keihan to Demachiyanagi, Eizan Railway to Kurama, about 50 min.'],
  ['10:00','kurama','Kurama-dera and the forest trail (about 2 h).'],
  ['12:30','kifune','Kifune Shrine lantern steps, lunch by the river.']]}]},
{n:11,date:'2027-04-21',city:'kyoto',title:'Nara (and Uji)',hotel:'Kyoto',opts:[
 {k:'A',name:'Nara classic',fit:'Deer and the Great Buddha',steps:[
  ['>','Walk 15 min from Kyoto Station.'],
  ['07:30','toji','Kobo-ichi flea market at To-ji (only on the 21st): antiques, kimono, ceramics, snacks.'],
  ['>','Kintetsu from Toji Station (next to the temple) to Kintetsu-Nara, about 40 min with a change at Yamato-Saidaiji.'],
  ['09:45','narapark','Nara Park: bowing deer (they also head-butt; crackers about ¥200).'],
  ['10:30','todaiji','Todai-ji Great Buddha; kids crawl through the pillar.'],
  ['12:00','kintetsunara','Lunch: Kamameshi Shizuka.'],
  ['13:30','kasuga','Kasuga Taisha lanterns.'],
  ['15:00','kintetsunara','Nakatanidou mochi pounding, then back to Kyoto.']]},
 {k:'B',name:'Nara, then Uji wisteria',fit:'One train line, flowers and matcha',steps:[
  ['07:30','toji','Kobo-ichi flea market at To-ji (only on the 21st).'],
  ['>','Kintetsu from Toji Station to Kintetsu-Nara, about 40 min.'],
  ['09:45','narapark','Nara Park and Todai-ji.'],
  ['>','JR Nara Line Nara to Uji, about 30 min.'],
  ['13:30','byodoin','Byodo-in wisteria (best about 20 Apr to 1 May).'],
  ['15:00','byodoin','Matcha at Nakamura Tokichi. JR back to Kyoto, 17 min.']]},
 {k:'C',name:'Himeji Castle',fit:'Under-18s enter free',steps:[
  ['>','Shinkansen Kyoto to Himeji, about 50 min.'],
  ['09:00','himeji','Himeji Castle (adults ¥2,500).'],
  ['11:30','kokoen','Kokoen Garden.']]}]},
{n:12,date:'2027-04-22',city:'kyoto',title:'Golden Pavilion and downtown',hotel:'Kyoto',opts:[
 {k:'A',name:'Northwest, then downtown',fit:'A mix of everything',steps:[
  ['>','Two taxis from Kyoto Station, about 25 min (bus 205 takes 40).'],
  ['09:00','kinkakuji','Kinkaku-ji Golden Pavilion.'],
  ['>','Walk 20 min.'],
  ['10:30','ryoanji','Ryoan-ji rock garden.'],
  ['>','Taxi downtown, 20 min.'],
  ['12:30','nishiki','Nishiki Market food crawl.'],
  ['14:00','samurai','Samurai and Ninja Museum.'],
  ['15:30','teramachi','Teramachi and Shinkyogoku shopping arcades.']]},
 {k:'B',name:'Toei Studio Park',fit:'The research\'s top teen pick',steps:[
  ['>','JR Sagano Line to Hanazono, 10 min, walk 13 min.'],
  ['09:00','toei','Toei Kyoto Studio Park: ninja maze, sword fights, haunted house.'],
  ['>','JR to Nijo, 5 min.'],
  ['14:30','nijo','Nijo Castle\'s squeaky nightingale floors.']]},
 {k:'C',name:'Koka Ninja Village',fit:'Ninja fans (1.5 h away)',steps:[
  ['>','JR to Koka plus a free shuttle, about 1 h 30 min.'],
  ['10:00','koka','Shuriken throwing, water-walking course, trapdoor house (¥2,000).']]}]},
{n:13,date:'2027-04-23',city:'osaka',title:'Universal Studios (weekday)',hotel:'Osaka',opts:[
 {k:'A',name:'Universal Studios Japan',fit:'The theme park day',steps:[
  ['07:00','h_granvia_k','Check out; bags sent to the Osaka hotel the day before.'],
  ['>','JR Special Rapid Kyoto to Osaka, 29 min.'],
  ['07:45','h_granvia_o','Leave hand luggage at the Osaka hotel.'],
  ['>','JR Loop Line to Nishikujo, JR Yumesaki Line to Universal City, 15 min.'],
  ['08:30','usj','At the gate by 8:30. Donkey Kong first (often 3 h later). Express Pass guarantees Super Nintendo World.'],
  ['20:00','citywalk','Dinner at TAKOPA in CityWalk, then back to Osaka Station, 15 min.']]},
 {k:'B',name:'Castle and Dotonbori',fit:'If Universal moves to Saturday',steps:[
  ['10:30','osakast','Arrive Osaka, drop bags.'],
  ['>','JR Loop Line to Osakajokoen, 10 min.'],
  ['11:00','osakajo','Osaka Castle park.'],
  ['>','Subway to Namba, 15 min.'],
  ['18:00','dotonbori','Dotonbori at night.']]},
 {k:'C',name:'Umeda on foot',fit:'Views and shopping',steps:[
  ['11:00','hepfive','HEP Five Ferris wheel.'],
  ['12:30','umedasky','Lunch at Kiji okonomiyaki, B1.'],
  ['14:00','pokeumeda','Pokemon Center Osaka.'],
  ['17:30','umedasky','Umeda Sky open-air rooftop at sunset.']]}]},
{n:14,date:'2027-04-24',city:'osaka',title:'Castle, Shinsekai, Dotonbori',hotel:'Osaka',opts:[
 {k:'A',name:'A full Osaka day',fit:'Center then south',steps:[
  ['>','JR Loop Line Osaka to Osakajokoen, 10 min.'],
  ['09:00','osakajo','Osaka Castle grounds and Nishinomaru Garden.'],
  ['>','Subway to Ebisucho, 20 min.'],
  ['12:30','shinsekai','Kushikatsu Daruma lunch, Tsutenkaku Tower Slider.'],
  ['>','Walk 10 min.'],
  ['15:00','denden','Den Den Town anime and retro games.'],
  ['>','Walk 15 min.'],
  ['18:00','dotonbori','Dotonbori and Hozenji alley after dark; dinner at Mizuno. Midosuji Line Namba to Umeda, 10 min.']]},
 {k:'B',name:'Bay area',fit:'A gentler day',steps:[
  ['>','JR and Chuo Line to Osakako, 25 min.'],
  ['10:00','kaiyukan','Kaiyukan aquarium, whale sharks (timed tickets at weekends).'],
  ['13:00','tempozan','Lunch at Naniwa Kuishinbo Yokocho, Tempozan Ferris wheel, Legoland Discovery Center.']]},
 {k:'C',name:'South Osaka on foot',fit:'Food, games, shopping',steps:[
  ['10:00','nambayasaka','Namba Yasaka Shrine\'s giant lion head.'],
  ['11:30','kuromon','Kuromon Market lunch.'],
  ['13:00','denden','Den Den Town.'],
  ['15:00','shinsaibashi','Shinsaibashi-suji and Amerikamura.'],
  ['18:00','dotonbori','Dotonbori.']]}]},
{n:15,date:'2027-04-25',city:'osaka',title:'Day trip',hotel:'Osaka',opts:[
 {k:'A',name:'Himeji and Kobe',fit:'Best value day trip',steps:[
  ['>','JR Special Rapid Osaka to Himeji, about 1 h.'],
  ['09:00','himeji','Himeji Castle (under-18s free).'],
  ['>','JR to Sannomiya, 40 min.'],
  ['12:45','kitano','Kobe beef lunch (Steakland), Kitano old houses.'],
  ['17:30','harborland','Harborland lights. JR back to Osaka, 25 min.']]},
 {k:'B',name:'Minoo and Cup Noodles',fit:'Nature and a hands-on museum',steps:[
  ['>','Hankyu to Minoo, 30 min.'],
  ['09:30','minoo','Minoo waterfall walk, wild monkeys, maple-leaf tempura.'],
  ['>','Hankyu 2 stops to Ikeda.'],
  ['13:30','cupnoodle','Cup Noodles Museum: design your own cup.']]},
 {k:'C',name:'Rinku outlets',fit:'Shoppers',steps:[
  ['>','Midosuji Line to Namba, Nankai to Rinku Town, about 55 min.'],
  ['10:30','rinku','Rinku Premium Outlets by the sea, about 250 shops.']]}]},
{n:16,date:'2027-04-26',city:'tokyo',title:'Back to Tokyo, wisteria night',hotel:'Tokyo Station',fuji:true,opts:[
 {k:'A',name:'Edo-Tokyo Museum and Kameido wisteria',fit:'Flowers in peak season',steps:[
  ['09:30','h_granvia_o','Check out.'],
  ['>','JR to Shin-Osaka, Nozomi to Tokyo, about 2 h 30 min.'],
  ['12:45','h_mimaru_tse','Drop bags at the hotel.'],
  ['13:15','charstreet','Lunch on Tokyo Ramen Street.'],
  ['>','JR Sobu Line to Ryogoku, 10 min.'],
  ['15:00','edotokyo','Edo-Tokyo Museum (reopened 2026).'],
  ['>','JR 2 stops to Kameido, walk 15 min.'],
  ['17:30','kameido','Kameido Tenjin wisteria over the drum bridge, lit at night.']]},
 {k:'B',name:'Tokyo Station on foot',fit:'Souvenirs and a stroll',steps:[
  ['12:45','h_mimaru_tse','Drop bags.'],
  ['13:30','charstreet','Character Street and Ramen Street.'],
  ['15:30','kitte','KITTE rooftop garden over the station (the Palace gardens close on Mondays).']]},
 {k:'C',name:'Shinjuku evening',fit:'Neon and views',steps:[
  ['>','JR Chuo Line Tokyo to Shinjuku, 15 min.'],
  ['17:00','tmg','Free Tokyo Metropolitan Government observatory.'],
  ['19:00','omoide','Omoide Yokocho, the Godzilla head.']]}]},
{n:17,date:'2027-04-27',city:'tokyo',title:'Last full day',hotel:'Tokyo Station',fuji:true,opts:[
 {k:'A',name:'Ikebukuro',fit:'Anime and gifts',steps:[
  ['>','Marunouchi Line Tokyo to Ikebukuro, 20 min.'],
  ['10:30','sunshine','Sunshine City: Pokemon Center Mega, Namja and J-World indoor parks, aquarium.'],
  ['17:00','sunshine','Animate and Don Quijote for last gifts.']]},
 {k:'B',name:'Nakano and Koenji',fit:'The teens and the 23-year-old',steps:[
  ['>','JR Chuo Line to Nakano, 20 min.'],
  ['12:00','nakano','Nakano Broadway (shops open about 12:00).'],
  ['>','JR 1 stop.'],
  ['15:00','koenji','Koenji vintage shops.']]},
 {k:'C',name:'Ginza',fit:'Shopping for the adults',steps:[
  ['11:00','ginza','Uniqlo flagship, Itoya, Ginza Six, a final sushi dinner.']]},
 {k:'D',name:'Ashikaga wisteria',fit:'The trip\'s top flower sight',steps:[
  ['>','JR Utsunomiya Line to Oyama, JR Ryomo Line to Ashikaga Flower Park, about 2 h.'],
  ['14:30','ashikaga','The 160-year-old great wisteria; stay for the evening illumination.']]},
 {k:'E',name:'Harry Potter Studio Tour',fit:'HP fans (4+ hours)',steps:[
  ['>','Oedo Line to Toshimaen, about 40 min.'],
  ['10:00','hpstudio','Harry Potter Studio Tour, timed entry.']]}]},
{n:18,date:'2027-04-28',city:'tokyo',title:'Fly home',hotel:'',opts:[
 {k:'A',name:'Straight to Narita',fit:'Morning or midday flight',steps:[
  ['>','Narita Express from Tokyo Station to Narita Terminal 1, about 55 min. Be at the airport 3 h before departure; tax-free refunds are done at the airport now.'],
  ['00:00','nrt','Lufthansa from Terminal 1 (departure time to confirm).']]},
 {k:'B',name:'Morning in the palace gardens',fit:'Afternoon flight',steps:[
  ['09:00','imperial','Imperial Palace East Gardens (open Wednesday).'],
  ['>','Narita Express from Tokyo Station.'],
  ['00:00','nrt','Narita Terminal 1.']]},
 {k:'C',name:'Naritasan and Shisui',fit:'Evening flight',steps:[
  ['>','Narita Express to the airport, leave bags in lockers.'],
  ['>','Keisei to Narita town, 10 min.'],
  ['11:30','naritasan','Naritasan temple and Omotesando, eel lunch at Kawatoyo.'],
  ['>','Bus, about 30 min.'],
  ['14:30','shisui','Shisui Premium Outlets.'],
  ['>','Bus to Narita Airport, 15 min.']]}]}
];

/* The floating Mt Fuji day: swap it onto any day marked fuji when the forecast is clear. */
const FUJI = {k:'F',name:'Mt Fuji day (on the clearest day)',fit:'Swap onto a day marked Fuji when isfujivisible.com scores 7+',steps:[
 ['>','From Ueno or Tokyo: JR to Shinjuku, Fuji Excursion to Kawaguchiko, 1 h 53 min (reserve 1 month ahead at 10:00 JST). Or a private van for 7.'],
 ['09:30','kachikachi','Kachi Kachi Ropeway panorama.'],
 ['>','Retro bus, 15 min.'],
 ['11:00','oishi','Oishi Park: Fuji reflected in Lake Kawaguchi.'],
 ['12:30','kawaguchiko','Lunch: hoto noodle stew at Hoto Fudo.'],
 ['>','Fujikyu line, 10 min.'],
 ['14:00','chureito','Chureito Pagoda (398 steps), or Fuji-Q Highland coasters for the teens.'],
 ['17:00','kawaguchiko','Train back to Tokyo.']]};

/* Weather backups by city */
const WEATHER = {
 tokyo:{rain:['teamLab Planets or Borderless','Akihabara and Ikebukuro arcades, Sunshine City','Edo-Tokyo Museum, Miraikan science museum','Sushi-making or cooking class'],hot:['Outdoors 8:00 to 12:00, then malls and museums','Sumida or Sunshine aquarium','Sumida River boat ride','Kakigori shaved ice in Harajuku'],cold:['Swap Shibuya Sky for the indoor Tokyo City View','Depachika food halls in Ginza and Shinjuku','Ramen on Tokyo Ramen Street','Spa LaQua hot spring at Tokyo Dome City']},
 hakone:{rain:['Hakone Open-Air Museum (indoor Picasso pavilion)','Pola or Okada museums','Yunessun swimsuit onsen','Long onsen and board games at the ryokan'],hot:['Pirate ship and lakeside walks','Pedal boats on Lake Ashi'],cold:['Hats and gloves for the ropeway (5°C mornings)','Black eggs and hot drinks at Owakudani','Yunessun outdoor baths']},
 kyoto:{rain:['Kyoto Railway Museum and Aquarium','Sanjusangendo (1,001 statues, indoors)','Nishiki and the covered Teramachi arcades','Tea ceremony or cooking class'],hot:['Temples at opening, then lunch indoors','Kibune valley, 10°C cooler','Matcha ice cream in Gion'],cold:['Yudofu hot tofu near Nanzen-ji','Ramen at Kyoto Ramen Koji','Kyoto Station building and Isetan food hall']},
 osaka:{rain:['Kaiyukan aquarium','Cup Noodles Museum Ikeda','Umeda underground malls','Universal in light rain (bring ponchos)'],hot:['Kaiyukan in the afternoon','Minoo valley in the morning','Evening river cruise in Dotonbori'],cold:['Kuromon and Dotonbori street food','Spa World (check age and tattoo rules)','Round1 arcades']}
};

/* Streets to stroll: shopping streets and lively lanes on or next to each day's route.
   on: which day options pass by them, as day number + option letter. path: start to end (approximate). */
const STREETS = [
 {name:'Kobo-ichi flea market at To-ji',city:'Kyoto',market:true,links:['toji'],on:['11A','11B'],path:[[34.9815,135.7465],[34.9805,135.7480],[34.9795,135.7495]],what:'Held only on the 21st of each month, so it falls on 21 Apr: about 1,000 stalls of antiques, old kimono, ceramics, plants and street food around To-ji\'s five-storey pagoda, from about 5:00.'},
 {name:'Toyosu Senkyaku Banrai market street',city:'Toyosu',market:true,links:['teamlab','toyosu'],on:['5A'],path:[[35.6462,139.7838],[35.6450,139.7856]],what:'Edo-style food market street next to Toyosu Market: sushi, grilled seafood, a hot-spring foot bath.'},
 {name:'Nakamise-dori and Denboin-dori',links:['sensoji'],city:'Asakusa',on:['1A','2A','2B'],path:[[35.7111,139.7964],[35.7139,139.7966],[35.7125,139.7966],[35.7124,139.7935]],what:'Senso-ji\'s 250 m souvenir lane (ningyo-yaki cakes, fans, rice crackers), then Edo-style shop fronts on Denboin-dori.'},
 {name:'Kappabashi-dori',links:['kappabashi','sensoji'],city:'Asakusa',on:['2A'],path:[[35.7085,139.7884],[35.7165,139.7888]],what:'Kitchen town: Japanese knives, plastic food samples, chopsticks, ceramics. Shops close on Sundays.'},
 {name:'Ameyoko',links:['uenopark'],market:true,city:'Ueno',on:['1A','1B','2C'],path:[[35.7083,139.7741],[35.7120,139.7752]],what:'Market street under the train tracks: fruit on sticks, snacks, sneakers, cosmetics, cheap street food.'},
 {name:'Yanaka Ginza and Yuyake Dandan steps',links:['yanaka','nezu'],city:'Yanaka',on:['2C'],path:[[35.7280,139.7672],[35.7276,139.7658],[35.7271,139.7645]],what:'Old-Tokyo shopping lane: croquettes, sweets, craft shops, cat figures on the roofs.'},
 {name:'Akihabara Chuo-dori (Electric Town)',links:['akiba'],city:'Akihabara',on:['2A','2C'],path:[[35.6968,139.7713],[35.7030,139.7714]],what:'Arcades, anime and figure shops, retro games, gacha halls. Pedestrian-only on Sunday afternoons.'},
 {name:'Takeshita-dori',links:['meiji','takeshita'],city:'Harajuku',on:['3A'],path:[[35.6714,139.7026],[35.6705,139.7066]],what:'Teen fashion, crepes, rainbow candy floss, purikura photo booths.'},
 {name:'Cat Street',links:['takeshita','parco'],city:'Harajuku to Shibuya',on:['3A'],path:[[35.6690,139.7060],[35.6655,139.7055],[35.6620,139.7040]],what:'Quiet back lane of streetwear, sneaker and vintage shops, a nicer walk than the main road.'},
 {name:'Omotesando avenue',links:['meiji','omotesando'],city:'Harajuku',on:['3A'],path:[[35.6700,139.7030],[35.6650,139.7125]],what:'Tree-lined avenue of flagship stores and striking architecture; Kiddy Land toy store and Omotesando Hills.'},
 {name:'Shibuya Center-gai',links:['shibuyasky','parco'],city:'Shibuya',on:['3A','3B'],path:[[35.6597,139.7005],[35.6612,139.6980]],what:'Busy pedestrian street from the crossing: shoes, music, cheap eats, arcades.'},
 {name:'Shimokitazawa lanes',links:['shimokita'],city:'Shimokitazawa',on:['3B'],path:[[35.6605,139.6665],[35.6615,139.6680],[35.6635,139.6690]],what:'Vintage clothing, records, small cafés, the Reload and Mikan new shopping strips by the tracks.'},
 {name:'Kichijoji Sun Road',links:['inokashira','harmonica'],city:'Kichijoji',on:['3C'],path:[[35.7035,139.5797],[35.7068,139.5805]],what:'Covered shopping street by Harmonica Yokocho alleys: Satou\'s famous menchi-katsu, bakeries, Ghibli-style gift shops.'},
 {name:'Jimbocho book town',links:['yasukuni','tokyodome'],city:'Jimbocho',on:['3D'],path:[[35.6958,139.7570],[35.6960,139.7620]],what:'Second-hand bookshops, old manga and posters, and Tokyo\'s best curry rice lunch spots.'},
 {name:'Komachi-dori',links:['kamakura'],city:'Kamakura',on:['4C'],path:[[35.3195,139.5510],[35.3230,139.5525]],what:'Snack and souvenir street to Tsurugaoka Hachimangu: sweet potato soft-serve, senbei, Ghibli shop.'},
 {name:'Enoshima Benzaiten Nakamise',links:['enoshima'],city:'Enoshima',on:['4C'],path:[[35.3003,139.4815],[35.2997,139.4795]],what:'Steep lane of seafood stalls up to the island shrine; try the pressed octopus crackers.'},
 {name:'Ginza Chuo-dori',links:['ginza','hamarikyu'],city:'Ginza',on:['2B','5B','17C'],path:[[35.6745,139.7672],[35.6680,139.7620]],what:'Flagships (Uniqlo 12 floors, Itoya stationery, Muji), department-store food halls; car-free on weekend afternoons.'},
 {name:'Tsukiji outer market lanes',links:['tsukiji'],market:true,city:'Tsukiji',on:['5B'],path:[[35.6650,139.7700],[35.6663,139.7713]],what:'Knife shops, tamagoyaki stands, tuna skewers, dried seafood and tea.'},
 {name:'Hakone-Yumoto shopping street',links:['yumoto'],city:'Hakone',on:['6A'],path:[[35.2328,139.1064],[35.2320,139.1030]],what:'Onsen-town street from the station: fish cakes, manju buns, woodwork (yosegi marquetry), a foot bath.'},
 {name:'Old Tokaido cedar avenue',links:['hakoneshrine','motohakone'],city:'Moto-Hakone',on:['7A','7B'],path:[[35.2010,139.0265],[35.1965,139.0300]],what:'400-year-old cedar trees along the old Edo highway, by the lake.'},
 {name:'Hanamikoji and Shirakawa',links:['gion','kaburenjo'],city:'Gion, Kyoto',on:['8A','8C','9C'],path:[[35.0037,135.7752],[35.0005,135.7752],[35.0037,135.7752],[35.0058,135.7740],[35.0065,135.7765]],what:'Teahouse street and the willow-lined Shirakawa canal. Stay on the public streets.'},
 {name:'Pontocho alley',links:['gion'],city:'Kyoto',on:['8A'],path:[[35.0090,135.7710],[35.0035,135.7712]],what:'Narrow lantern-lit lane of restaurants by the river; best after dark.'},
 {name:'Kiyomizu-zaka, Sannenzaka, Ninenzaka, Nene-no-michi',links:['kiyomizu','kodaiji','gion'],city:'Higashiyama, Kyoto',on:['9A','9C'],path:[[34.9952,135.7840],[34.9962,135.7818],[34.9985,135.7807],[35.0010,135.7800],[35.0035,135.7795]],what:'Stone-paved slopes of pottery, pickles, matcha sweets, chopstick and fan shops, and a Starbucks in a townhouse.'},
 {name:'Fushimi Inari approach',links:['inari'],city:'Fushimi, Kyoto',on:['9A','9B'],path:[[34.9675,135.7700],[34.9670,135.7725]],what:'Street-food stalls by the shrine gate: inari sushi, grilled mochi, fox-shaped senbei.'},
 {name:'Arashiyama main street',links:['bamboo','tenryuji'],city:'Arashiyama',on:['10A','10B'],path:[[35.0145,135.6780],[35.0160,135.6730]],what:'Matcha soft-serve, croquettes, tofu snacks, kimono-fabric goods by the bamboo grove.'},
 {name:'Saga-Toriimoto preserved street',links:['otagi'],city:'Arashiyama',on:['10A'],path:[[35.0270,135.6620],[35.0285,135.6595]],what:'Thatched houses on the walk to Otagi Nenbutsu-ji; quiet, few shops, very old Kyoto.'},
 {name:'Philosopher\'s Path',links:['ginkakuji','nanzenji'],city:'Kyoto',on:['10C'],path:[[35.0265,135.7955],[35.0200,135.7950],[35.0145,135.7945]],what:'2 km canal walk with small craft shops, cafés and cat-friendly corners.'},
 {name:'Kibune riverside street',links:['kifune'],city:'Kibune',on:['10D'],path:[[35.1210,135.7630],[35.1245,135.7630]],what:'Ryokan and riverside restaurants along the stream up to the lantern steps.'},
 {name:'Higashimuki shopping street',links:['kintetsunara','narapark'],city:'Nara',on:['11A','11B'],path:[[34.6830,135.8285],[34.6850,135.8282]],what:'Covered street by Kintetsu-Nara: mochi pounding at Nakatanidou, deer souvenirs, Nara sweets.'},
 {name:'Naramachi',links:['kintetsunara'],city:'Nara',on:['11A'],path:[[34.6790,135.8290],[34.6775,135.8300],[34.6760,135.8305]],what:'Old merchant-house lanes with craft shops, sake and quiet cafés.'},
 {name:'Byodo-in omotesando',links:['byodoin'],city:'Uji',on:['11B'],path:[[34.8902,135.8060],[34.8895,135.8073]],what:'Tea shops roasting matcha, green-tea soba, tea-ware and sweets.'},
 {name:'Nishiki Market',links:['nishiki','samurai'],market:true,city:'Kyoto',on:['12A'],path:[[35.0050,135.7620],[35.0050,135.7675]],what:'400 m of food stalls: pickles, tamagoyaki, soy-milk doughnuts, Aritsugu knives.'},
 {name:'Teramachi and Shinkyogoku arcades',links:['nishiki','teramachi'],city:'Kyoto',on:['12A','12C'],path:[[35.0090,135.7678],[35.0040,135.7680]],what:'Covered streets of souvenirs, school-trip goods, anime shops, stationery and old temples tucked in between.'},
 {name:'Universal CityWalk',links:['usj'],city:'Osaka',on:['13A'],path:[[34.6672,135.4350],[34.6665,135.4330]],what:'Shops and food before and after the park; TAKOPA takoyaki hall.'},
 {name:'Tenjinbashisuji shopping street',links:['hepfive'],city:'Osaka',on:['13C'],path:[[34.6990,135.5115],[34.7100,135.5120]],what:'Japan\'s longest covered shopping street (2.6 km): cheap snacks, local shops, Osaka Tenmangu shrine.'},
 {name:'Shinsaibashi-suji',links:['dotonbori'],city:'Osaka',on:['13B','14C'],path:[[34.6755,135.5010],[34.6690,135.5014]],what:'600 m covered street of fashion, drugstores, Pokemon Cafe and Daimaru, ending at Dotonbori.'},
 {name:'Dotonbori canal walk',links:['dotonbori','hozenji'],city:'Osaka',on:['13B','14A','14C'],path:[[34.6688,135.4990],[34.6687,135.5040]],what:'Neon signs, the Glico runner, takoyaki stands, a river cruise.'},
 {name:'Hozenji Yokocho',links:['dotonbori'],city:'Osaka',on:['14A'],path:[[34.6681,135.5022],[34.6678,135.5032]],what:'Stone lane with a moss-covered Buddha and tiny old restaurants.'},
 {name:'Amerikamura',links:['shinsaibashi'],city:'Osaka',on:['14C'],path:[[34.6725,135.4975],[34.6712,135.4995]],what:'Streetwear, vintage and sneaker shops around Triangle Park.'},
 {name:'Kuromon Market',links:['kuromon','denden'],market:true,city:'Osaka',on:['14C'],path:[[34.6670,135.5065],[34.6635,135.5060]],what:'Covered food market: grilled scallops, wagyu skewers, fresh fruit.'},
 {name:'Den Den Town (Sakaisuji)',links:['denden','shinsekai'],city:'Osaka',on:['14A','14C'],path:[[34.6600,135.5058],[34.6545,135.5058]],what:'Osaka\'s electronics and anime street: figures, retro games, arcades.'},
 {name:'Jan Jan Yokocho',links:['shinsekai'],city:'Shinsekai, Osaka',on:['14A'],path:[[34.6505,135.5050],[34.6488,135.5058]],what:'Retro alley of kushikatsu counters and shogi parlours below Tsutenkaku.'},
 {name:'Kitano-zaka and Nankinmachi',links:['kitano','harborland'],city:'Kobe',on:['15A'],path:[[34.7010,135.1915],[34.6955,135.1930],[34.6880,135.1880]],what:'Slope of old Western houses and cafés down to Kobe\'s Chinatown street food.'},
 {name:'Marunouchi Naka-dori',links:['kitte','tokyost'],city:'Tokyo Station',on:['16B'],path:[[35.6830,139.7640],[35.6760,139.7625]],what:'Tree-lined brick avenue of boutiques next to Tokyo Station; KITTE has Japanese design shops.'},
 {name:'Omoide Yokocho',links:['omoide','tmg'],city:'Shinjuku',on:['16C'],path:[[35.6928,139.6997],[35.6938,139.6995]],what:'Smoky yakitori alley by the tracks; walk through, then Don Quijote and the Godzilla head nearby.'},
 {name:'Sunshine 60-dori and Otome Road',links:['sunshine'],city:'Ikebukuro',on:['17A'],path:[[35.7300,139.7120],[35.7290,139.7175],[35.7310,139.7195],[35.7285,139.7195]],what:'Arcades, Animate, anime and game shops leading to Sunshine City.'},
 {name:'Nakano Sun Mall to Broadway',links:['nakano'],city:'Nakano',on:['17B'],path:[[35.7065,139.6658],[35.7085,139.6658]],what:'Covered street into Nakano Broadway\'s 4 floors of manga, figures and collectibles.'},
 {name:'Koenji Look and Pal streets',links:['koenji'],city:'Koenji',on:['17B'],path:[[35.7050,139.6495],[35.7020,139.6505]],what:'Vintage and thrift shops, cheap eats, live-music bars.'},
 {name:'Naritasan Omotesando',links:['naritasan'],city:'Narita',on:['18C'],path:[[35.7770,140.3135],[35.7855,140.3180]],what:'800 m lane of eel restaurants, pickles and crafts down to the temple.'}
];


/* Street food and sweet stops worth a detour of a few minutes: [name, lat, lng, what to get] */
const SNACKS = [
 ['Asakusa Kagetsudo',35.7135,139.7955,'Giant crispy melon-pan bun, warm from the oven, behind Senso-ji'],
 ['Azuma kibi-dango, Nakamise',35.7125,139.7964,'Soft millet dumplings rolled in kinako, eaten standing at the stall'],
 ['Ameyoko fruit sticks and kebabs',35.7095,139.7745,'Chilled melon and pineapple on a stick, cheap seafood bowls under the tracks'],
 ['Niku no Suzuki, Yanaka Ginza',35.7275,139.7665,'Hot menchi-katsu (minced-meat croquette) for about ¥250'],
 ['Marion Crepes, Takeshita Street',35.6710,139.7045,'The original Harajuku crepe, with a wall of plastic sample crepes'],
 ['Satou menchi-katsu, Kichijoji',35.7040,139.5795,'Famous Kobe-beef croquettes; the line moves fast'],
 ['Yamacho tamagoyaki, Tsukiji',35.6655,139.7705,'Sweet rolled omelette on a stick, ¥200'],
 ['Odaiba Takoyaki Museum (Decks)',35.6290,139.7750,'Five famous Osaka takoyaki shops under one roof'],
 ['Daily Chico, Nakano Broadway',35.7085,139.6655,'Eight-layer soft-serve tower'],
 ['Komachi-dori snacks, Kamakura',35.3200,139.5520,'Purple sweet-potato soft serve, shirasu croquettes, rice crackers'],
 ['Asahi tako-senbei, Enoshima',35.3005,139.4815,'A whole octopus pressed into a giant cracker'],
 ['Owakudani black eggs',35.2441,139.0197,'Eggs boiled black in the volcanic spring; legend says each adds 7 years'],
 ['Chanko nabe in Ryogoku',35.6960,139.7930,'Sumo wrestlers\' hot pot near the Kokugikan'],
 ['Funabashiya kuzumochi, Kameido',35.7025,139.8205,'Jelly-like kuzumochi with black syrup by the wisteria shrine'],
 ['Kagizen Yoshifusa, Gion',35.0035,135.7755,'Kuzukiri noodles in black sugar syrup, a Gion classic'],
 ['Nishiki tako-tamago and soy doughnuts',35.0050,135.7640,'Candied baby octopus with a quail egg inside, tiny soy-milk doughnuts'],
 ['Inari sushi and kitsune udon, Fushimi Inari',34.9675,135.7710,'Fox-shrine food: sweet tofu-pouch sushi at the stalls below the gate'],
 ['Sannenzaka matcha and yatsuhashi',34.9965,135.7810,'Cinnamon rice-dough sweets, matcha soft serve on the slope to Kiyomizu'],
 ['Arashiyama main street snacks',35.0150,135.6780,'Matcha soft serve, yuba (tofu skin) bites, croquettes near the bamboo grove'],
 ['Nakatanidou mochi pounding, Nara',34.6820,135.8290,'Watch the high-speed mochi pounding show, then eat the warm yomogi mochi'],
 ['Kukuru takoyaki, Dotonbori',34.6688,135.5020,'Big octopus-ball takoyaki by the Glico sign'],
 ['Kuromon wagyu and seafood skewers',34.6652,135.5065,'Grilled wagyu, scallops and fresh fruit at the market stalls'],
 ['Kushikatsu Daruma, Shinsekai',34.6520,135.5060,'Deep-fried skewers, no double-dipping in the sauce'],
];

/* Japanese Alps versions (swap in instead of Hakone) */
Object.assign(P, {
 nagoyast:['JR Nagoya Station',35.1709,136.8815,'t'], takayamast:['JR Takayama Station',36.1410,137.2510,'t'],
 sanmachi:['Sanmachi Suji old town, Takayama',36.1395,137.2600,'s'], yataikaikan:['Takayama Festival Floats Exhibition Hall',36.1475,137.2590,'s'],
 miyagawa:['Miyagawa Morning Market',36.1430,137.2600,'s'], jinya:['Takayama Jinya and Jinya-mae market',36.1390,137.2575,'s'],
 hidafolk:['Hida Folk Village',36.1335,137.2380,'s'], shinhotaka:['Shinhotaka Ropeway',36.2860,137.5720,'s'],
 shirakawago:['Shirakawa-go village (Ogimachi)',36.2570,136.9060,'s'], shiroyama:['Shiroyama viewpoint, Shirakawa-go',36.2635,136.9075,'s'],
 kanazawast:['JR Kanazawa Station',36.5780,136.6480,'t'], omicho:['Omicho Market, Kanazawa',36.5715,136.6565,'s'],
 matsumotost:['JR Matsumoto Station',36.2310,137.9640,'t'], matsumotojo:['Matsumoto Castle',36.2385,137.9690,'s'],
 omachi:['Shinano-Omachi Station (hotel area)',36.5020,137.8600,'t'], ogizawa:['Ogizawa (Alpine Route start)',36.5650,137.7250,'t'],
 kurobedam:['Kurobe Dam',36.5660,137.6620,'s'], murodo:['Murodo and the Yuki-no-Otani snow wall',36.5770,137.5960,'s'],
 bijodaira:['Bijodaira',36.5780,137.4560,'t'], tateyamast:['Tateyama Station',36.5823,137.4416,'t'], toyamast:['JR Toyama Station',36.7013,137.2133,'t']});
const ALPS = [
 {id:'1', name:'Takayama and Shirakawa-go', short:'Old towns, no lost days',
  swaps:'Replaces the 2 Hakone nights (Days 6 to 8). Kyoto, Osaka and Tokyo stay as they are. You lose the Hakone onsen and ropeway, but Fuji can still be done on a Tokyo day.',
  tips:['Send big bags from Tokyo to the Kyoto hotel by takkyubin on Day 5 evening; travel with one small bag each.','The Takayama Spring Festival is on 14 and 15 April every year, one day before you arrive. The floats hall shows the real festival floats.','Reserve the Takayama to Shirakawa-go and Shirakawa-go to Kanazawa buses on japanbusonline.com (fares about ¥2,900 each, half for kids). Day 8 is a Sunday and seats sell out.','Hotels: book a ryokan or hotel within a short walk of JR Takayama Station, with family or Japanese-style rooms (two rooms for 4 + 3).'],
  days:[
  {n:6,date:'2027-04-16',title:'Tokyo to Takayama',from:'ueno',base:'takayamast',hotel:'Takayama',steps:[
   ['>','JR to Tokyo Station, Nozomi Shinkansen to Nagoya (1 h 40 min), then the Hida limited express from Nagoya to Takayama (2 h 20 min) along the Hida River gorge. Sit on the right side.'],
   ['13:30','takayamast','Arrive. Drop bags at the hotel.'],
   ['>','Walk 10 min.'],
   ['14:00','sanmachi','Sanmachi Suji: dark wooden merchant houses, sake breweries (look for the cedar balls), Hida beef sushi on a cracker.'],
   ['>','Walk 10 min north.'],
   ['16:00','yataikaikan','Festival Floats Exhibition Hall: the giant carved floats of the spring festival.'],
   ['>','Walk 15 min back.'],
   ['18:30','takayamast','Dinner: Hida beef (grilled on a magnolia leaf, hoba miso).']]},
  {n:7,date:'2027-04-17',title:'Takayama markets, folk village or mountains',from:'takayamast',base:'takayamast',hotel:'Takayama',steps:[
   ['>','Walk 10 min.'],
   ['07:30','miyagawa','Miyagawa Morning Market by the river: pickles, miso, sarubobo dolls, fruit.'],
   ['>','Walk 5 min.'],
   ['09:00','jinya','Takayama Jinya (old government house) and the second morning market in front.'],
   ['>','Nohi bus 10 min from the bus center next to the station.'],
   ['10:30','hidafolk','Hida Folk Village: thatched gassho houses by a pond. Kids can try old crafts. (Option: swap for the Shinhotaka Ropeway, 1 h 30 min by bus, double-decker gondola to snowy Alps views.)'],
   ['>','Bus 10 min back.'],
   ['14:00','sanmachi','Free afternoon in the old town: shops, sake tasting for the adults, onsen at the hotel.']]},
  {n:8,date:'2027-04-18',title:'Shirakawa-go, then on to Kyoto',from:'takayamast',base:'kyotost',hotel:'Kyoto',steps:[
   ['>','Reserved Nohi bus Takayama to Shirakawa-go, 50 min (about ¥2,900).'],
   ['09:00','shirakawago','Shirakawa-go: steep thatched gassho farmhouses (UNESCO). Go inside Wada House.'],
   ['>','Walk up 20 min, or the shuttle bus.'],
   ['10:30','shiroyama','Shiroyama viewpoint: the classic photo over the whole village.'],
   ['>','Reserved bus Shirakawa-go to Kanazawa, about 1 h 20 min.'],
   ['14:00','omicho','Kanazawa: Omicho Market for seafood bowls (or a quick look at Kenroku-en garden).'],
   ['>','Hokuriku Shinkansen Kanazawa to Tsuruga (about 50 min), then the Thunderbird to Kyoto (about 1 h 20 min).'],
   ['18:30','kyotost','Arrive at Kyoto Station. Day 9 onward is unchanged.']]}]},
 {id:'2', name:'Snow wall, Takayama and Shirakawa-go', short:'The big Alps trip',
  swaps:'Replaces the 2 Hakone nights and 1 Kyoto night (Days 6 to 9). Kyoto shrinks to 3 full days (Days 10 to 12); move the Day 9 Kyoto icons to Day 10.',
  tips:['The Tateyama Kurobe Alpine Route opens each year around 15 April (it opened on 15 April in 2025 and 2026). The snow corridor at Murodo can be 15 m high in late April. Check alpen-route.com for 2027 dates and fares, and book the Web tickets in advance.','It is about 0 °C and windy at Murodo (2,450 m): bring warm jackets, hats, gloves and sunglasses for everyone.','Send big bags from Tokyo to the Kyoto hotel by takkyubin on Day 5 evening. The Alpine Route has many transfers.','Day 7 is a Saturday, the busiest day. Start early.'],
  days:[
  {n:6,date:'2027-04-16',title:'Tokyo to Matsumoto and Omachi',from:'ueno',base:'omachi',hotel:'Shinano-Omachi',steps:[
   ['>','JR to Shinjuku, Azusa limited express to Matsumoto, 2 h 40 min.'],
   ['11:30','matsumotojo','Matsumoto Castle: the black "crow castle" with the Alps behind it. Climb the steep wooden stairs inside.'],
   ['>','Walk 10 min.'],
   ['13:30','matsumotost','Lunch: soba noodles. Then Nawate and Nakamachi streets (see below).'],
   ['>','JR Oito Line Matsumoto to Shinano-Omachi, about 1 h.'],
   ['17:00','omachi','Omachi Onsen area hotel: hot spring and an early night.']]},
  {n:7,date:'2027-04-17',title:'The Alpine Route snow wall',from:'omachi',base:'toyamast',hotel:'Toyama',steps:[
   ['>','Bus Shinano-Omachi to Ogizawa, 40 min. First buses about 7:00.'],
   ['08:00','ogizawa','Electric bus through the Kanden Tunnel, 16 min.'],
   ['08:30','kurobedam','Kurobe Dam: the 186 m dam wall and the views. Walk across the dam.'],
   ['>','Kurobe Cable Car, Tateyama Ropeway (great views) and the trolleybus through Mt Tateyama, about 1 h 30 min with waits.'],
   ['11:00','murodo','Murodo: walk the Yuki-no-Otani snow corridor between walls of snow, then lunch at Hotel Tateyama next to the station.'],
   ['>','Highland bus Murodo to Bijodaira, 50 min, past Midagahara.'],
   ['14:30','bijodaira','Cable car down to Tateyama, 7 min.'],
   ['>','Toyama Chiho Railway Tateyama to Dentetsu-Toyama, about 1 h.'],
   ['17:00','toyamast','Toyama. Dinner: Toyama Bay sushi (white shrimp, firefly squid in season).']]},
  {n:8,date:'2027-04-18',title:'Toyama to Takayama',from:'toyamast',base:'takayamast',hotel:'Takayama',steps:[
   ['>','JR Hida limited express from Toyama to Takayama, about 1 h 30 min.'],
   ['10:30','takayamast','Leave bags at the hotel.'],
   ['>','Walk 10 min.'],
   ['11:00','sanmachi','Sanmachi Suji old town, Hida beef sushi, sake breweries.'],
   ['>','Walk 10 min.'],
   ['14:00','yataikaikan','Festival Floats Exhibition Hall.'],
   ['>','Nohi bus 10 min.'],
   ['15:30','hidafolk','Hida Folk Village.'],
   ['>','Bus back, 10 min.'],
   ['18:30','takayamast','Dinner: Hida beef.']]},
  {n:9,date:'2027-04-19',title:'Morning market, Shirakawa-go, Kyoto',from:'takayamast',base:'kyotost',hotel:'Kyoto',steps:[
   ['>','Walk 10 min.'],
   ['07:00','miyagawa','Miyagawa Morning Market.'],
   ['>','Reserved Nohi bus Takayama to Shirakawa-go, 50 min.'],
   ['09:30','shirakawago','Shirakawa-go gassho village.'],
   ['>','Walk up 20 min, or the shuttle bus.'],
   ['11:00','shiroyama','Shiroyama viewpoint.'],
   ['>','Reserved bus Shirakawa-go to Kanazawa, about 1 h 20 min.'],
   ['14:00','omicho','Kanazawa: Omicho Market.'],
   ['>','Hokuriku Shinkansen Kanazawa to Tsuruga (about 50 min), then the Thunderbird to Kyoto (about 1 h 20 min).'],
   ['18:30','kyotost','Arrive in Kyoto. Day 10 onward is unchanged.']]}]}];
STREETS.push(
 {name:'Nawate-dori (Frog Street) and Nakamachi',city:'Matsumoto',links:['matsumotojo','matsumotost'],on:['alps2-6'],path:[[36.2348,137.9700],[36.2345,137.9720],[36.2325,137.9700],[36.2322,137.9725]],what:'Riverside lane of frog statues, snack stalls and toy shops, then Nakamachi\'s white-walled storehouses with craft and pottery shops.'},
 {name:'Sanmachi Suji lanes',city:'Takayama',links:['sanmachi','jinya','yataikaikan'],market:false,on:['alps1-6','alps1-7','alps2-8'],path:[[36.1385,137.2605],[36.1400,137.2610],[36.1415,137.2605]],what:'Three lanes of Edo-era merchant houses: sake breweries, miso and pickle shops, Hida beef snacks, crafts.'},
 {name:'Miyagawa riverside market',city:'Takayama',market:true,links:['miyagawa','yataikaikan'],on:['alps1-7','alps2-9'],path:[[36.1415,137.2600],[36.1445,137.2598]],what:'Daily morning market along the Miyagawa River, about 7:00 to 12:00: farmers, pickles, miso, sarubobo charms.'},
 {name:'Omicho Market',city:'Kanazawa',market:true,links:['omicho'],on:['alps1-8','alps2-9'],path:[[36.5710,136.6555],[36.5720,136.6575]],what:'Kanazawa\'s 300-year-old covered market: crab, sweet shrimp and seafood rice bowls.'});

const CITY = {tokyo:'Tokyo',hakone:'Hakone',kyoto:'Kyoto',osaka:'Osaka'};
return {P,HOTELS,FOOD,DAYS,FUJI,WEATHER,CITY,STREETS,ALPS,SNACKS};
})();
