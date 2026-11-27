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
  {k:'h_mimaru_ueno_n',name:'MIMARU Tokyo Ueno North',lat:35.7165,lng:139.7790,type:'Apartment hotel',walk:'4 min to JR Ueno',rooms:'Premium Family Apartment 50 m² for up to 6, or two 37 m² apartments for 4 + 3. Kitchen and washer.',checked:true,url:'https://mimaruhotels.com/hotel/ueno-north/'},
  {k:'h_mimaru_ueno_e',name:'MIMARU Tokyo Ueno East',lat:35.7120,lng:139.7810,type:'Apartment hotel',walk:'3 min to JR Ueno',rooms:'Family apartments for 4 to 6 (MIMARU rooms sleep 4 to 10).',checked:false,url:'https://mimaruhotels.com/en/destination/tokyo/'},
  {k:'h_mitsui_ueno',name:'Mitsui Garden Hotel Ueno',lat:35.7117,lng:139.7766,type:'Business hotel, upper tier',walk:'1 to 2 min to JR Ueno',rooms:'Book the larger twin or triple rooms, not the standard doubles. 3 rooms for 7.',checked:false,url:'https://www.google.com/search?q=Mitsui+Garden+Hotel+Ueno'}]},
 {stay:'Hakone, 16 to 18 Apr (2 nights)', base:'Lake Ashi or Hakone-Yumoto', why:'A ryokan night with onsen. Japanese-style rooms are large and sleep 4 to 6 on futons.', list:[
  {k:'h_hanaori',name:'Hakone Ashinoko Hanaori',lat:35.2537,lng:139.0058,type:'Lakeside onsen resort',walk:'Next to Togendai pier and ropeway (bus from Hakone-Yumoto)',rooms:'Family rooms, terrace-bath rooms, bookable private baths. Request through OlaChill or direct.',checked:true,url:'https://olachill.com/en/japan-ryokan/hakone-hanaori'},
  {k:'h_matsuzakaya',name:'Matsuzakaya Honten',lat:35.2130,lng:139.0390,type:'Historic ryokan (1662)',walk:'Ashinoyu bus stop',rooms:'Rooms with open-air baths, own hot spring.',checked:true,url:'https://olachill.com/en/japan-ryokan/matsuzakaya-honten'},
  {k:'h_yumoto',name:'Hotels by Hakone-Yumoto Station',lat:35.2322,lng:139.1050,type:'Onsen hotels',walk:'2 to 10 min to Hakone-Yumoto Station',rooms:'Best if you want the train at the door. Ask for Japanese-style rooms for 4 + 3.',checked:false,url:'https://www.google.com/maps/search/?api=1&query=hotel+near+Hakone-Yumoto+Station'}]},
 {stay:'Kyoto, 18 to 23 Apr (5 nights)', base:'Kyoto Station', why:'Every day trip leaves from here: JR to Inari, Arashiyama, Uji, Nara, Himeji; Kintetsu to Nara; buses to Gion.', list:[
  {k:'h_granvia_k',name:'Hotel Granvia Kyoto',lat:34.9858,lng:135.7588,type:'Station hotel',walk:'Inside Kyoto Station',rooms:'Granvia Family room 62 m², four beds plus an extra bed for a fifth guest. Add one twin for the other 2.',checked:true,url:'https://thejapanode.com/guides/best-family-hotels-kyoto'},
  {k:'h_mimaru_kyoto',name:'MIMARU Kyoto Station',lat:34.9836,lng:135.7603,type:'Apartment hotel',walk:'2 min to the Hachijo East Exit',rooms:'Family Apartment 40 m² (2 singles and a bunk), kitchen. Two apartments for 7.',checked:true,url:'https://mimaruhotels.com/en/destination/kyoto/'},
  {k:'h_vischio',name:'Hotel Vischio Kyoto by Granvia',lat:34.9840,lng:135.7570,type:'Station hotel',walk:'South side of Kyoto Station',rooms:'Family Room 39.5 m² with 4 beds.',checked:true,url:'https://thejapanode.com/guides/best-family-hotels-kyoto'},
  {k:'h_daiwa_hachijo',name:'Daiwa Roynet Hotel Kyoto Hachijoguchi',lat:34.9832,lng:135.7612,type:'Business hotel, roomy rooms',walk:'Near the Hachijo exit (a few minutes)',rooms:'Wide Deluxe Twin 36 m² for 3, Deluxe Twin 28 m² for 3. Skip the 18 m² rooms.',checked:true,url:'https://www.daiwaroynet.jp/en/kyoto-hachi/room'}]},
 {stay:'Osaka, 23 to 26 Apr (3 nights)', base:'Osaka / Umeda Station', why:'15 min to Universal Studios, 4 min to Shin-Osaka for Hiroshima and Tokyo, 30 min to Kyoto, subway to Namba.', list:[
  {k:'h_granvia_o',name:'Hotel Granvia Osaka',lat:34.7020,lng:135.4958,type:'Station hotel',walk:'Inside JR Osaka Station',rooms:'Ask for family or deluxe triple rooms. Sizes not checked yet.',checked:false,url:'https://www.google.com/search?q=Hotel+Granvia+Osaka+family+room'},
  {k:'h_respire',name:'Hotel Hankyu RESPIRE Osaka',lat:34.7045,lng:135.4950,type:'Modern hotel',walk:'About 3 min to JR Osaka (Grand Front)',rooms:'Ask for the larger triple or quad rooms. Sizes not checked yet.',checked:false,url:'https://www.google.com/search?q=Hotel+Hankyu+RESPIRE+Osaka+rooms'},
  {k:'h_mimaru_namba',name:'MIMARU Osaka Namba Station',lat:34.6640,lng:135.5012,type:'Apartment hotel',walk:'Near Namba Station',rooms:'Apartments for 4 to 8. Best for Dotonbori nights and Rinku outlets; one extra change for Universal.',checked:false,url:'https://mimaruhotels.com/en/destination/kyoto/'}]},
 {stay:'Tokyo, 26 to 28 Apr (2 nights)', base:'Tokyo Station east side', why:'Shinkansen arrives at Tokyo Station; Narita Express leaves from it on the last day.', list:[
  {k:'h_mimaru_tse',name:'MIMARU Tokyo Station East',lat:35.6760,lng:139.7790,type:'Apartment hotel',walk:'2 min to Hatchobori (JR Keiyo and Hibiya lines), one stop from Tokyo Station',rooms:'Apartments for 4 to 8.',checked:false,url:'https://mimaruhotels.com/en/destination/tokyo/'},
  {k:'h_mimaru_hatchobori',name:'MIMARU Tokyo Hatchobori',lat:35.6745,lng:139.7770,type:'Apartment hotel',walk:'2 min to Hatchobori Station',rooms:'Apartments for 4 to 8.',checked:false,url:'https://mimaruhotels.com/en/destination/tokyo/'},
  {k:'h_metropolitan',name:'Hotel Metropolitan Tokyo Marunouchi',lat:35.6820,lng:139.7690,type:'Station hotel',walk:'At Tokyo Station, Nihonbashi exit',rooms:'Ask for the larger twin rooms. Sizes not checked yet.',checked:false,url:'https://www.google.com/search?q=Hotel+Metropolitan+Tokyo+Marunouchi'}]}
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
  ['Okonomimura','Hiroshima',34.3918,132.4611,'Hiroshima okonomiyaki','Building of 20+ okonomiyaki counters'],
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
  ['>','Kintetsu limited express Kyoto to Kintetsu-Nara, 35 min.'],
  ['09:30','narapark','Nara Park: bowing deer (they also head-butt; crackers about ¥200).'],
  ['10:30','todaiji','Todai-ji Great Buddha; kids crawl through the pillar.'],
  ['12:00','kintetsunara','Lunch: Kamameshi Shizuka.'],
  ['13:30','kasuga','Kasuga Taisha lanterns.'],
  ['15:00','kintetsunara','Nakatanidou mochi pounding, then back to Kyoto.']]},
 {k:'B',name:'Nara, then Uji wisteria',fit:'One train line, flowers and matcha',steps:[
  ['09:00','narapark','Nara Park and Todai-ji.'],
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
 {k:'A',name:'Hiroshima and Miyajima',fit:'History and an island',steps:[
  ['>','JR to Shin-Osaka (4 min), Nozomi to Hiroshima, 85 min.'],
  ['09:30','hiroshima','Peace Park and museum (tram to Genbaku Dome-mae).'],
  ['12:30','hiroshima','Lunch at Okonomimura.'],
  ['>','JR to Miyajimaguchi and the JR ferry, about 50 min (Suica works).'],
  ['14:30','miyajima','Itsukushima Shrine floating torii (check the tide table; ¥100 visitor tax).'],
  ['18:00','shinosaka','Back by Shinkansen.']]},
 {k:'B',name:'Himeji and Kobe',fit:'Best value day trip',steps:[
  ['>','JR Special Rapid Osaka to Himeji, about 1 h.'],
  ['09:00','himeji','Himeji Castle (under-18s free).'],
  ['>','JR to Sannomiya, 40 min.'],
  ['12:45','kitano','Kobe beef lunch (Steakland), Kitano old houses.'],
  ['17:30','harborland','Harborland lights. JR back to Osaka, 25 min.']]},
 {k:'C',name:'Minoo and Cup Noodles',fit:'Nature and a hands-on museum',steps:[
  ['>','Hankyu to Minoo, 30 min.'],
  ['09:30','minoo','Minoo waterfall walk, wild monkeys, maple-leaf tempura.'],
  ['>','Hankyu 2 stops to Ikeda.'],
  ['13:30','cupnoodle','Cup Noodles Museum: design your own cup.']]},
 {k:'D',name:'Rinku outlets',fit:'Shoppers',steps:[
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

const CITY = {tokyo:'Tokyo',hakone:'Hakone',kyoto:'Kyoto',osaka:'Osaka'};
return {P,HOTELS,FOOD,DAYS,FUJI,WEATHER,CITY};
})();
