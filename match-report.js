// On-device denoising network. Trained on the 1,490 bundled editor estimates only.
// 24 centered ratings -> 14 tanh neurons -> 24 estimates. No profiles leave the device.
const weights=[[[0.09726,-0.07936,-0.30968,-0.19476,-0.0828,0.10535,-0.16943,0.03172,0.03587,-0.0354,0.13792,0.00456,-0.02235,-0.03908],[0.09661,0.20171,-0.03016,-0.10366,-0.30897,0.05113,-0.16588,0.03828,0.22748,-0.00784,-0.18695,-0.00622,0.07008,-0.02224],[-0.11233,-0.06936,0.05996,-0.02942,-0.11983,0.03509,0.05599,-0.16972,-0.08742,-0.07234,-0.05939,0.08573,0.02607,-0.21997],[0.12847,0.09817,-0.19902,0.15381,-0.03012,0.06823,0.0748,-0.10651,0.07512,-0.05952,-0.22476,0.19859,-0.16369,0.13836],[0.30935,0.04377,-0.00262,0.05185,0.10211,-0.0472,0.18443,0.2085,0.05044,0.13,-0.07088,0.01215,0.0168,-0.08242],[0.04836,0.191,-0.01607,0.17947,-0.1698,0.04214,-0.00259,0.28428,-0.20038,-0.03998,0.16182,0.07664,-0.03623,0.08813],[0.00739,-0.16727,0.12702,-0.07156,-0.01455,0.07472,-0.1343,0.1873,0.28952,-0.07133,0.05577,0.34239,-0.14818,-0.01969],[0.13389,0.26128,0.07569,-0.10619,0.03387,0.27212,-0.08405,-0.0643,-0.01413,0.06153,0.04369,0.04518,-0.30069,-0.15227],[0.02833,0.07335,-0.04107,-0.04058,-0.04154,0.01683,-0.02438,-0.01416,0.0684,0.02818,0.02801,0.07798,-0.04744,-0.00519],[0.05552,0.07015,-0.04632,-0.02856,-0.0494,0.0011,-0.0283,-0.03116,0.04985,0.04893,0.03863,0.08165,-0.06013,-0.0155],[0.02532,0.17559,-0.00851,-0.06227,0.02518,-0.03824,-0.1162,0.04563,0.0659,-0.175,-0.02511,0.07449,-0.10797,-0.00567],[0.00489,0.14392,-0.02276,-0.06852,0.0607,-0.05676,-0.07782,0.02355,0.02701,-0.16424,-0.01466,0.0642,-0.10642,-0.07463],[0.02068,0.14656,0.00156,-0.03765,0.07166,-0.07347,-0.09451,0.069,0.05279,-0.20255,-0.04603,0.03347,-0.10933,-0.00719],[0.03671,0.12467,-0.07569,-0.08741,-0.12944,-0.07993,0.1081,-0.07961,0.08559,-0.01975,0.18587,0.123,-0.14478,0.01964],[-0.06238,0.08905,-0.09732,-0.17837,-0.00543,-0.07195,0.15042,0.01253,0.11305,0.06132,0.12465,0.06011,-0.07825,0.01019],[-0.10948,0.1861,-0.03871,-0.11247,-0.07957,-0.03926,0.12376,0.09453,0.21379,0.10277,0.015,0.03822,-0.13864,0.04926],[0.15383,0.0192,0.04373,-0.15606,-0.11303,-0.27664,-0.17837,-0.04583,-0.09041,-0.01768,0.01448,0.08965,-0.15345,0.07589],[-0.18537,0.09524,-0.02192,-0.05387,0.09095,-0.00518,-0.15429,0.1044,-0.14284,0.31133,-0.19625,0.01604,-0.12165,0.01135],[0.04688,0.27797,-0.07773,-0.13782,0.07787,-0.03497,-0.08544,-0.00074,-0.01719,0.10491,0.05132,0.39067,0.13646,-0.04405],[-0.06151,0.06391,-0.16919,0.19314,-0.03807,-0.18597,-0.2032,-0.0509,0.25888,0.11649,0.20763,0.12251,-0.13393,-0.22425],[0.0263,0.05771,0.08354,0.03654,0.0115,0.05813,-0.12795,-0.07326,0.07705,0.12288,0.09096,0.00777,0.02212,0.14755],[-0.01018,0.09457,0.03144,0.04463,0.07612,0.00451,-0.03227,-0.00214,0.08468,-0.1267,-0.05834,-0.04884,0.0422,0.1106],[-0.0218,0.11682,-0.00994,0.02475,0.13852,0.02706,-0.03355,0.05094,0.04212,-0.09296,0.03338,-0.02276,0.06706,0.06178],[0.10114,0.07819,0.03525,-0.00287,0.00641,0.00602,-0.0445,-0.12164,0.09356,0.11947,0.10871,0.04309,0.02366,0.09695]],[0.14399,-0.09082,-0.1367,-0.09821,-0.0204,0.08989,0.0031,0.07059,-0.08133,0.23416,0.23972,0.03665,-0.23387,-0.05955],[[0.18062,0.28949,-0.51102,0.21998,1.14218,0.01579,-0.08322,0.30645,0.03965,0.03639,-0.07426,-0.10234,0.02367,-0.07912,-0.34795,-0.53944,0.37209,-0.68532,0.12816,-0.1878,-0.06715,-0.14629,-0.16402,0.24285],[-0.55286,0.41223,-0.64758,-0.1023,-0.26546,0.32009,-0.98573,0.55278,-0.06918,-0.07371,0.28365,0.17076,0.13521,0.16813,0.05738,0.36387,-0.3623,-0.0387,0.63334,0.02519,-0.01682,0.04337,0.0563,-0.09208],[-1.19536,-0.13237,0.39115,-0.83164,0.11481,0.1168,0.70021,0.48759,-0.03919,-0.05435,0.05971,0.08369,0.11657,-0.1449,-0.24274,-0.05734,0.45233,0.00386,-0.17026,-0.53592,0.42617,0.19606,-0.00787,0.26736],[-0.52831,-0.22681,0.03925,0.59593,0.34424,0.7903,-0.24338,-0.2367,-0.01247,-0.00388,-0.07208,-0.09332,-0.0138,-0.18111,-0.48407,-0.29474,-0.5567,-0.13821,-0.42122,0.91806,0.26299,0.23889,0.17829,0.13859],[-0.21232,-0.97268,-0.47434,-0.12677,0.32819,-0.66542,0.00231,0.32582,-0.04771,-0.03751,0.17517,0.32786,0.31666,-0.33519,-0.00764,-0.28313,-0.32343,0.28312,0.26865,-0.04732,0.24896,0.42778,0.58688,0.23297],[0.4587,0.22543,0.11542,0.2892,-0.3319,0.17635,0.28109,1.12643,0.04181,0.04002,-0.09441,-0.14007,-0.23426,-0.2637,-0.23357,-0.16323,-1.0838,-0.0241,-0.15373,-0.60682,0.24201,0.09243,0.16135,0.06663],[-0.39695,-0.33486,0.45407,0.33074,0.6602,0.13398,-0.22168,-0.18154,0.00522,-0.0062,-0.1893,-0.12578,-0.14732,0.49621,0.61211,0.5739,-0.39217,-0.384,-0.08497,-0.38838,-0.30626,-0.01499,-0.02328,-0.0737],[0.1633,0.0763,-0.53816,-0.44404,0.64468,0.89179,0.59905,-0.22987,-0.09932,-0.0926,0.05416,0.02049,0.14702,-0.33571,-0.00992,0.17083,-0.04997,0.21285,-0.08087,-0.15626,-0.3678,-0.144,-0.00172,-0.41635],[-0.06635,0.50504,-0.46253,0.03141,-0.03029,-0.63673,0.45422,-0.18038,-0.00137,0.00644,0.06012,-0.02622,0.04491,0.01644,0.13586,0.48116,-0.47405,-0.57378,-0.22633,0.51875,0.11387,0.12984,0.10996,0.08151],[-0.20492,-0.00413,-0.2787,-0.19109,0.34934,-0.02324,-0.23732,0.21545,0.07687,0.07624,-0.44246,-0.40444,-0.47388,-0.07684,0.10595,0.20738,0.07899,0.7846,0.32622,0.2327,0.29639,-0.34224,-0.35115,0.28876],[0.23494,-0.6699,-0.32001,-0.7771,-0.22992,0.48637,-0.01949,0.20383,0.02679,0.03378,-0.07292,-0.05318,-0.09511,0.48459,0.33968,0.02666,-0.14809,-0.57265,0.00775,0.50332,0.29397,-0.13319,0.12621,0.32751],[-0.32655,-0.25359,0.16173,0.53754,-0.23199,0.00685,0.8451,-0.15373,0.02879,0.02232,-0.09684,-0.11345,-0.13911,0.09215,-0.10091,-0.17609,0.16512,-0.04024,1.03477,-0.01913,-0.26947,-0.45301,-0.42091,-0.09658],[0.27376,0.59932,0.32731,-0.25195,0.21556,0.02392,-0.32997,-0.84225,0.05331,0.04512,-0.13905,-0.14034,-0.16801,-0.24364,-0.07628,-0.26929,-0.38276,-0.35131,0.68695,-0.20112,0.18406,0.35708,0.40107,0.23976],[-0.0004,-0.16854,-0.78637,0.51758,-0.59842,0.12686,0.02479,-0.61701,-0.00588,-0.00275,0.00421,-0.14614,-0.04134,0.12964,0.10111,0.25362,0.36015,0.13289,-0.15464,-0.73823,0.62148,0.38185,0.24654,0.35379]],[-0.33694,0.11041,0.16549,-0.04517,-0.23784,-0.21563,-0.30914,-0.58791,0.59312,0.56311,0.4926,0.49831,0.41715,-0.18693,-0.21584,-0.11776,-0.37211,-0.22062,0.10084,-0.25642,0.10466,-0.01047,-0.04459,0.10856]];
export function estimate(a){
  const mean=a.reduce((x,y)=>x+y,0)/24;
  const dense=(x,w,b)=>b.map((n,j)=>x.reduce((v,t,i)=>v+t*w[i][j],n));
  const [w,b,r,d]=weights,h=dense(a.map(x=>(x-mean)/12),w,b).map(Math.tanh);
  return dense(h,r,d).map(n=>mean+n*12);
}
// Dated results. A side with several names is shown for context only.
// | separates team members or multiple challengers. Dates use the broadcast date.
const cards=[
['2026-12-19','AEW Worlds End','Worlds End (2026)',[
['MJF','Kyle Fletcher','AEW World Championship'],
['Jon Moxley','Adam Page','Continental Classic final'],['Jon Moxley','Jay White'],['Adam Page','Orange Cassidy'],
['Mercedes Moné','Starlight Kid'],['Darby Allin','Kevin Knight|Mike Bailey'],['Matt Jackson|Nick Jackson','Chris Sabin|Alex Shelley'],
['Jamie Hayter|Alex Windsor','Kris Statlander|Harley Cameron'],['Ilja Dragunov','Hechicero'],['Queen Aminata','Lena Kross'],
['Megan Bayne','Thunder Rosa'],['Swerve Strickland|Kofi|Austin Creed','Mark Davis|Jake Doyle|Brian Cage']]],
['2026-12-19','AAA Guerra de Titanes','Guerra de Titanes (2026)',[['El Grande Americano','Dominik Mysterio','AAA Mega Championship'],['Jack Cartwheel','Decibel|Hipersónico|Takuma']]],
['2026-12-15','AAA / WWE Worlds Collide','Worlds Collide (December 2026)',[
['Cody Rhodes',"El Grande Americano|Tony D'Angelo"],['Kevin Owens','La Parka|Myles Borne'],['Nathan Frazer|Axiom',"Hank Walker|Tank Ledger|Penta|Je'Von Evans"],['Danhausen|Mr. Iguana','Otis|Akira Tozawa|Sean Legacy|Dorian Van Dux'],
['Zaria|Lizzy Rain','Fallon Henley|Lainey Reid|Flammer|La Hiedra'],['Dominik Mysterio|Liv Morgan','Finn Bálor|Charlotte Flair|Johnny Gargano|Candice LeRae|Jackson Drake|Myka Lockwood']]],
['2026-12-14','WWE John Cena Classic','2026 in professional wrestling',[['Cody Rhodes','Zilla Fatu']]],
['2026-12-12','WWE Wrestlepalooza','Wrestlepalooza (2026)',[
['Carmelo Hayes|Cruz Montana','Seth Rollins|CM Punk'],['Sami Zayn','Kevin Owens'],['Chad Gable','Ethan Page'],['Finn Bálor','Gunther'],['Tiffany Stratton','Chelsea Green']]],
['2026-12-12','NXT TLC','2026 in professional wrestling',[['Kendal Grey','Kelani Jordan','NXT Women’s Championship']]],
['2026-12-12','AEW Collision · Winter Is Coming','Winter Is Coming (2026)',[
['Ilja Dragunov','Josh Alexander'],['Kazuchika Okada|Mark Davis','Darby Allin|Steven Borden'],['Queen Aminata|Thunder Rosa','Candela|VertVixen'],
['Jack Perry|Matt Jackson|Nick Jackson|Chris Sabin|Alex Shelley','Jay Lethal|Blake Christian|Lee Johnson|Rocky Romero|Trent Beretta'],['Místico|Máscara Dorada','Dezmond Xavier|Myron Reed'],
['Swerve Strickland|Austin Creed|Kofi','The Beast Mortos|Black Tiger|Rugido'],['Harley Cameron|Kris Statlander','Athena|Billie Starkz']]],
['2026-12-09','AEW Dynamite · Winter Is Coming','Winter Is Coming (2026)',[
['Adam Page','Ricochet'],['Konosuke Takeshita','Jay White'],['Andrade El Ídolo','Rocky Romero'],['Bandido','Brody King'],['Kevin Knight','Orange Cassidy'],['Persephone','Johnnie Robbie'],
['Austin Gunn|Clark Connors|Colten Gunn|David Finlay|Mercedes Moné','Jon Moxley|Claudio Castagnoli|Gabe Kidd|Wheeler Yuta|Marina Shafir']]],
['2026-12-04','ROH Final Battle','Final Battle (2026)',[
['Mark Davis','Bandido|Matt Sydal|Hechicero|The Beast Mortos|Marcus Mathers','ROH World Championship'],['Jay Lethal|Blake Christian|Lee Johnson','Dezmond Xavier|Myron Reed|Zachary Wentz','ROH World Six-Man Tag Team Championship'],
['Athena','Hyan'],['Místico|Máscara Dorada','Brian Cage|El Clon'],['Mina Shirakawa','Zayda Steel'],['Thekla|Julia Hart|Skye Blue','Marina Shafir|AZM|Miyu Amasaki'],
['Lee Moriarty','Wheeler Yuta'],['Deonna Purrazzo','Emi Sakura'],['Adam Priest','Action Andretti|ELP'],['Evil Uno|Alex Reynolds|John Silver','Ari Daivari|Beef|Tony Nese'],
['Bishop Kaun','Soleil'],['Preston Vance','Mansoor'],['Thunder Rosa|Skadi','Olympia|Candela'],['Shane Taylor|Capt. Shawn Dean|Carlie Bravo','Jak Calloway|Oli Summers|T.Y. Shane']]],
['2026-12-03','REVOLVER Season Finale','2026 in professional wrestling',[['Trey Miguel','Damian Chambers']]],
['2026-11-28','WWE Survivor Series','Survivor Series: WarGames (2026)',[
['Roman Reigns|Jacob Fatu|Jey Uso|Jimmy Uso|Solo Sikoa','Royce Keys|Bronco Nima|Carmelo Hayes|Cruz Montana|Lucien Price'],['Liv Morgan','Becky Lynch'],
['Rey Mysterio|Penta|Rey Fénix|Dragon Lee|El Grande Americano',"Cody Rhodes|CM Punk|Je'Von Evans|LA Knight|Seth Rollins"],['Charlotte Flair|Stephanie Vaquer|Alexa Bliss|Tatum Paxley|Bayley','Jacy Jayne|Fallon Henley|Lainey Reid|Jade Cargill|Michin']]],
['2026-11-25','AEW Thanksgiving Eve','2026 in professional wrestling',[['Kyle Fletcher','Andrade El Ídolo']]],
['2026-11-15','TNA Destination X','2026 in professional wrestling',[['Leon Slater','Trey Miguel','TNA World Championship']]],
['2026-11-14','AEW Full Gear','Full Gear (2026)',[
['Will Ospreay','Kyle Fletcher','AEW World Championship'],['Kazuchika Okada','Adam Copeland'],['Ilja Dragunov','Tommaso Ciampa'],['Mercedes Moné','Marina Shafir'],['Jack Perry','The Beast Mortos'],['Matt Jackson|Nick Jackson','Mark Davis|Jake Doyle'],['Kris Statlander|Harley Cameron','Jamie Hayter|Alex Windsor'],['Queen Aminata','Skye Blue|Persephone|Hyan'],['Swerve Strickland|Austin Creed|Kofi','Adam Page|Brody King|Bandido']]],
['2026-10-29','STARDOM Crimson Nightmare','Stardom Crimson Nightmare 2026',[
['Suzu Suzuki','Starlight Kid','World of Stardom Championship'],['Shingo Takagi|Natsupoi','Hirooki Goto|Yuna Mizumori'],['AZM|Miyu Amasaki','Mei Seira|Ema Maishima'],['Saori Anou|Aya Sakura|Sayaka Kurara|Anne Kanaya','Lady C|Tomoka Inaba|Ranna Yagami|Kiyoka Kotatsu'],
['Hanan|Saya Iida|Maika|Utami Hayashishita|Hanako|Waka Tsukiyama|Yuria Hime|Matoi Hamabe','Natsuko Tora|Momo Watanabe|Saya Kamitani|Konami|Bea Priestley|Rina|Ruaka|Azusa Inaba']]],
['2026-10-18','STARDOM Path of Thunder','2026 in professional wrestling',[['Hanan','Hina','Wonder of Stardom Championship']]]
];
export const archived=cards.flatMap(([date,event,source,rows])=>rows.map(([win,loss,title])=>({date,event,source,win,loss,title})));

// Fetch only public calendar sections. No search term, name or profile is transmitted.
const months='January February March April May June July August September October November December'.split(' ');
const plain=t=>t.replace(/<sup\b[^>]*>.*?<\/sup>/gis,'').replace(/<[^>]+>/g,' ').replace(/&(?:nbsp|#160);/g,' ').replace(/&#0?39;|&apos;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
export function calendarRows(html,year,month,today){
  const out=[],source=year+' in professional wrestling';
  for(const table of html.match(/<table\b[^>]*>[\s\S]*?<\/table>/gi)||[]){
    const tr=table.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)||[];
    const spans=[];let ix;
    for(const row of tr){
      const cells=[];
      spans.forEach((v,i)=>{if(v?.left>0){cells[i]=v.text;v.left--}});
      let i=0;
      for(const m of row.matchAll(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/gi)){
        while(i<32&&cells[i]!=null)i++;
        if(i>=32)break;
        const span=+(/rowspan\s*=\s*["']?(\d+)/i.exec(m[1])?.[1]||1);
        cells[i]=plain(m[2]);spans[i]={text:cells[i],left:span-1};i++;
      }
      if(!ix){if(cells.includes('Date')&&cells.includes('Event')&&cells.includes('Main event'))ix=['Date','Event','Main event'].map(t=>cells.indexOf(t));continue}
      const [day,event,result]=ix.map(j=>cells[j]||'');
      if(!/^\d{1,2}$/.test(day)||!event||event.length>90||!result.includes(' defeated '))continue;
      const date=year+'-'+String(month+1).padStart(2,'0')+'-'+day.padStart(2,'0');
      if(+day<1||+day>31||date>today||new Date(date+'T00:00Z').toISOString().slice(0,10)!==date)continue;
      const [win,loss]=result.replace(/ \(c\)|"Hangman" /gi,'').split(/ by | in a | in an | to win | to retain | for the | to become | after /i)[0].split(' defeated ').map(s=>s.trim());
      // Only count clear singles decisions. Unparsed names and future cards stay out.
      if([win,loss].some(n=>!n||n.length>56||/[,&|()/<>]|\band\b|\bvs\.?/i.test(n)))continue;
      out.push({date,event,source,win,loss});
    }
  }
  return out;
}
let cache=null;
export async function refresh(today){
  if(cache&&cache.until>Date.now())return cache.job;
  const job=(async()=>{
    const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),7800);
    async function read(args){
      const q=new URLSearchParams({action:'parse',format:'json',formatversion:'2',origin:'*',...args});
      const r=await fetch('https://en.wikipedia.org/w/api.php?'+q,{signal:stop.signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Api-User-Agent':'ProfileEditor/1.2 (https://github.com/mykelovve/PROFILE-EDITOR)'}});
      if(!r.ok)throw Error('Calendar unavailable');
      const x=await r.json();if(!x.parse)throw Error('Missing calendar');return x.parse;
    }
    try{
      const [year,m]=today.split('-').map(Number),page=year+'_in_professional_wrestling';
      const sections=(await read({page,prop:'sections'})).sections;
      const section=sections.find(t=>t.line===months[m-1]&&/^\d+$/.test(t.index));
      if(!section)throw Error('No monthly section');
      const html=(await read({page,prop:'text',section:section.index,disableeditsection:'1'})).text;
      if(!html?.includes('Main event'))throw Error('Calendar layout changed');
      return calendarRows(html,year,m-1,today);
    }finally{clearTimeout(timer)}
  })();
  cache={job,until:Date.now()+30*60e3};
  try{return await job}catch(e){cache.until=Date.now()+60000;throw e}
}
