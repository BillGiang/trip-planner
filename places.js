// Evening places in Kunming. Pins from OpenStreetMap. Hours are a guide, check before a special trip.
const PLACES={city:'530100',list:[
['nanqiang','Nanqiang Street night market','南强街巷',25.03764,102.70921,'food','food night romantic',90,'17:00','23:30',['Try grilled skewers and tofu','Lantern-lit lanes for photos']],
['greenlake','Green Lake Park','翠湖公园',25.05149,102.70252,'nature','nature romantic relax night',60,'16:00','22:30',['Walk around the lake lights']],
['wenlin','Wenlin Street cafes and live music','文林街',25.05394,102.69818,'music','music romantic food relax',90,'17:30','24:00',['Coffee or drinks','Live music, livelier after 9 PM']],
['jinma','Golden Horse and Jade Rooster arches','金马碧鸡坊',25.03555,102.7088,'sight','culture night romantic',30,'17:00','23:00',['Photos of the lit arches']],
['oldstreet','Kunming Old Street','昆明老街',25.04182,102.70738,'sight','culture food shopping night',60,'16:00','22:30',['Historic streets','Snacks and souvenirs']],
['nanping','Nanping Pedestrian Street','南屏街',25.039,102.7085,'shop','shopping food night',60,'16:00','22:00',['Browse shops','Street snacks']],
['shuncheng','Shuncheng Shopping Center','顺城购物中心',25.03864,102.70622,'shop','shopping food',75,'16:00','22:00',['Shops and dinner indoors']],
['joycity','Kunming Joy City','昆明大悦城',25.02509,102.71288,'shop','shopping food',75,'16:00','22:00',['Fashion, toys and cosmetics shops','Dinner in the mall']],
['park1903','Park 1903','公园1903',24.99083,102.67487,'shop','romantic shopping food night',90,'16:00','22:00',['European-style buildings for photos','Dinner and shops']],
['guandu','Guandu Ancient Town','官渡古镇',24.95837,102.75399,'sight','culture food relax',90,'16:00','21:30',['Old temples and pagoda from outside','Local snacks']],
['dounan','Dounan Flower Market','斗南花市',24.90557,102.78649,'flower','romantic culture shopping night',90,'17:00','23:30',['Browse fresh flowers','Busier after 8:30 PM']],
['haigeng','Haigeng Dam gulls and sunset','海埂大坝',24.97586,102.64946,'nature','nature romantic relax',90,'15:30','18:45',['Watch gulls and the sunset','Photos by the lake']],
['theatre','Yunnan Grand Theatre','云南省大剧院',24.9501,102.75404,'music','music culture romantic',120,'18:30','22:00',['Check tonight\'s show and book first']]
].map(([id,title,zh,lat,lng,kind,v,stay,open,close,todo])=>({id,title,zh,lat,lng,kind,vibes:v.split(' '),stay,open,close,todo}))};
