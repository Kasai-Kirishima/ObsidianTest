/* FutSim Obsidian v2.0.8 beta — role-play data and lightweight simulation layer. */
(() => {
  const characterTraits = [
    'Амбициозный','Дисциплинированный','Трудолюбивый','Командный игрок','Лидер','Верный','Скромный','Спокойный','Терпеливый','Решительный',
    'Общительный','Харизматичный','Открытый','Дружелюбный','Щедрый','Романтичный','Заботливый','Семейный','Чувствительный','Эмпатичный',
    'Упрямый','Вспыльчивый','Агрессивный','Импульсивный','Самоуверенный','Самокритичный','Злопамятный','Ревнивый','Эгоистичный','Высокомерный',
    'Замкнутый','Интроверт','Молчаливый','Недоверчивый','Осторожный','Тревожный','Нетерпеливый','Безрассудный','Авантюрный','Азартный',
    'Перфекционист','Прагматичный','Хладнокровный','Стрессоустойчивый','Устойчивый к критике','Честный','Хитрый','Дипломатичный','Принципиальный','Корыстный',
    'Медийный','Любит внимание','Творческий','Импровизатор','Креативный','Тактически грамотный','Аналитичный','Интеллектуальный','Любознательный','Наблюдательный','Технически одарённый','Индивидуалист','Соревновательный','Настойчивый','Адаптивный','Самоотверженный','Предприимчивый','Благотворительный','Патриотичный','Религиозный','Светский','Независимый','Зависимый от одобрения'
  ];
  const kitBrands = ['Adidas','Nike','Puma','Umbro','New Balance','Macron','Joma','Kappa','Hummel','Mizuno','Castore','Lotto','Erreà','Le Coq Sportif','Kelme','Uhlsport','Reebok','Diadora','ASICS','Under Armour'];
  const commercialBrands = ['Adidas','Nike','Puma','Under Armour','New Balance','EA SPORTS','PlayStation','Coca-Cola','Pepsi','Red Bull','Monster Energy','Samsung','Apple','Google','Sony','Huawei','Qatar Airways','Emirates','Uber','Visa','Mastercard','Beats','Gatorade','Hugo Boss','Calvin Klein','TAG Heuer','Rolex','Panini','Konami','Spotify','TikTok','YouTube'];
  const mediaBrands = ['BBC Sport','Sky Sports','ESPN','The Athletic','Marca','AS','Mundo Deportivo','Bild','Kicker','L’Équipe','La Gazzetta dello Sport','Corriere dello Sport','The Guardian','talkSPORT','Goal'];
  const languages = ['Английский','Испанский','Немецкий','Французский','Итальянский','Португальский','Нидерландский','Украинский','Русский','Польский','Турецкий','Арабский','Японский','Китайский','Корейский'];
  const lifestyles = {
    modest:{label:'Скромный',weekly:250,description:'Экономный быт, небольшие постоянные расходы.'},
    balanced:{label:'Сбалансированный',weekly:900,description:'Комфортная жизнь без чрезмерных трат.'},
    luxury:{label:'Роскошный',weekly:4200,description:'Премиальные покупки, сервис и отдых.'},
    extravagant:{label:'Экстравагантный',weekly:11000,description:'Очень высокий уровень расходов и публичная жизнь.'}
  };
  const properties = [
    {id:'studio',name:'Студия',place:'Киев, Украина',price:55000,rent:260,kind:'Квартира'},
    {id:'flat',name:'Двухкомнатная квартира',place:'Варшава, Польша',price:125000,rent:520,kind:'Квартира'},
    {id:'loft',name:'Лофт в центре',place:'Манчестер, Англия',price:280000,rent:1050,kind:'Апартаменты'},
    {id:'penthouse',name:'Пентхаус',place:'Мадрид, Испания',price:1250000,rent:6200,kind:'Пентхаус'},
    {id:'villa',name:'Вилла с бассейном',place:'Барселона, Испания',price:2400000,rent:9800,kind:'Вилла'},
    {id:'country',name:'Загородный дом',place:'Мюнхен, Германия',price:820000,rent:3400,kind:'Дом'},
    {id:'london',name:'Таунхаус',place:'Лондон, Англия',price:1850000,rent:7800,kind:'Таунхаус'},
    {id:'paris',name:'Апартаменты',place:'Париж, Франция',price:980000,rent:4100,kind:'Апартаменты'},
    {id:'milan',name:'Дизайнерская квартира',place:'Милан, Италия',price:660000,rent:2900,kind:'Квартира'},
    {id:'dubai',name:'Резиденция с видом на море',place:'Дубай, ОАЭ',price:2100000,rent:8600,kind:'Резиденция'},
    {id:'lisbon',name:'Дом у океана',place:'Лиссабон, Португалия',price:740000,rent:3100,kind:'Дом'},
    {id:'nyc',name:'Апартаменты на Манхэттене',place:'Нью-Йорк, США',price:2600000,rent:10500,kind:'Апартаменты'}
  ];
  const vehicles = [
    {id:'vw-golf',name:'Volkswagen Golf',maker:'Volkswagen',type:'Автомобиль',price:23000,rent:420},
    {id:'toyota-camry',name:'Toyota Camry',maker:'Toyota',type:'Автомобиль',price:34000,rent:560},
    {id:'bmw-3',name:'BMW 3 Series',maker:'BMW',type:'Автомобиль',price:48000,rent:850},
    {id:'mercedes-e',name:'Mercedes-Benz E-Class',maker:'Mercedes-Benz',type:'Автомобиль',price:69000,rent:1250},
    {id:'audi-rs6',name:'Audi RS 6',maker:'Audi',type:'Автомобиль',price:128000,rent:2400},
    {id:'porsche-911',name:'Porsche 911',maker:'Porsche',type:'Автомобиль',price:145000,rent:2900},
    {id:'range-rover',name:'Range Rover',maker:'Land Rover',type:'Внедорожник',price:132000,rent:2600},
    {id:'tesla-model-s',name:'Tesla Model S',maker:'Tesla',type:'Электромобиль',price:92000,rent:1800},
    {id:'ducati',name:'Ducati Monster',maker:'Ducati',type:'Мотоцикл',price:14500,rent:260},
    {id:'yamaha',name:'Yamaha WaveRunner',maker:'Yamaha',type:'Гидроцикл',price:14500,rent:480},
    {id:'sea-ray',name:'Sea Ray Sundancer',maker:'Sea Ray',type:'Катер',price:185000,rent:5800},
    {id:'cessna',name:'Cessna 172',maker:'Textron Aviation',type:'Самолёт',price:420000,rent:12500},
    {id:'robinson',name:'Robinson R44',maker:'Robinson Helicopter',type:'Вертолёт',price:520000,rent:16500}
  ];
  const goalCelebrations = [
    'Указать на небо','Слайд на коленях','Прыжок и разворот','Показать имя на спине','Руки-крылья','Танец','Сердце трибунам','Сесть на газон','Праздновать с партнёрами','Спокойный жест','Кулак вверх','Поцеловать эмблему'
  ];
  // Credit policy is deliberately strict: two bank loans plus one microloan,
  // with a hard ceiling shared by every outstanding debt.
  const creditPolicy = {hardCap:200000,microCap:2500,bankLoanCap:100000,maxActiveLoans:3,maxBankLoans:2,maxMicroLoans:1,personalSponsorLimit:3};
  const filmRoles = {
    cameo:{label:'Эпизодическая роль',duration:[3,5],feeBase:2500,feePerRating:120,weeklyFatigue:1.0,weeklyFormLoss:.18},
    supporting:{label:'Роль второго плана',duration:[5,8],feeBase:8000,feePerRating:250,weeklyFatigue:1.6,weeklyFormLoss:.28},
    lead:{label:'Главная роль',duration:[8,12],feeBase:25000,feePerRating:650,weeklyFatigue:2.4,weeklyFormLoss:.42},
    series:{label:'Роль в сериале',duration:[10,14],feeBase:18000,feePerRating:450,weeklyFatigue:2.0,weeklyFormLoss:.34}
  };
  const filmTitles = ['Последний свисток','За пределами поля','Город победителей','Вторая половина','Цена мечты','Один шанс','Дорога домой','Новая глава'];
  const marketplace = [
    {id:'water',name:'Бутылка воды',category:'Повседневное',price:4,asset:'market-daily',effect:{morale:0}},
    {id:'coffee',name:'Кофе навынос',category:'Повседневное',price:5,asset:'market-daily',effect:{morale:1}},
    {id:'snack',name:'Энергетический батончик',category:'Повседневное',price:7,asset:'market-daily',effect:{fatigue:-1}},
    {id:'scarf',name:'Шарф любимого клуба',category:'Футбольное',price:28,asset:'market-football',effect:{morale:2,club:1}},
    {id:'replica-shirt',name:'Футболка клуба',category:'Футбольное',price:85,asset:'market-football',effect:{morale:3,club:2}},
    {id:'match-ball',name:'Профессиональный мяч',category:'Футбольное',price:140,asset:'boot-ball',effect:{leftFoot:1,rightFoot:1}},
    {id:'training-cones',name:'Набор тренировочных фишек',category:'Тренировки',price:45,asset:'market-training',effect:{leftFoot:1,rightFoot:1}},
    {id:'resistance-bands',name:'Резиновые петли',category:'Тренировки',price:35,asset:'market-training',effect:{fatigue:-2}},
    {id:'foam-roller',name:'Массажный ролик',category:'Тренировки',price:65,asset:'market-training',effect:{fatigue:-4}},
    {id:'recovery-gun',name:'Массажный пистолет',category:'Тренировки',price:260,asset:'market-training',effect:{fatigue:-7}},
    {id:'boots-entry',name:'Футбольные бутсы',category:'Тренировки',price:110,asset:'boot-ball',effect:{leftFoot:1,rightFoot:1}},
    {id:'boots-pro',name:'Профессиональные бутсы',category:'Тренировки',price:290,asset:'boot-ball',effect:{leftFoot:2,rightFoot:2}},
    {id:'watch-basic',name:'Спортивные часы',category:'Электроника',price:95,asset:'market-watch',effect:{morale:2}},
    {id:'headphones',name:'Беспроводные наушники',category:'Электроника',price:180,asset:'market-electronics',effect:{morale:3}},
    {id:'phone',name:'Новый смартфон',category:'Электроника',price:950,asset:'market-electronics',effect:{morale:4}},
    {id:'tablet',name:'Планшет',category:'Электроника',price:650,asset:'market-electronics',effect:{morale:3}},
    {id:'gaming-console',name:'Игровая консоль',category:'Электроника',price:520,asset:'market-electronics',effect:{morale:5}},
    {id:'laptop',name:'Рабочий ноутбук',category:'Электроника',price:1450,asset:'market-electronics',effect:{morale:3}},
    {id:'camera',name:'Профессиональная камера',category:'Электроника',price:2200,asset:'market-media',effect:{morale:3}},
    {id:'hoodie',name:'Дизайнерское худи',category:'Одежда',price:160,asset:'market-fashion',effect:{morale:3}},
    {id:'suit',name:'Классический костюм',category:'Одежда',price:780,asset:'market-fashion',effect:{morale:4}},
    {id:'sneakers',name:'Повседневные кроссовки',category:'Одежда',price:135,asset:'market-fashion',effect:{morale:2}},
    {id:'watch-lux',name:'Швейцарские часы',category:'Роскошь',price:18500,asset:'market-watch',effect:{morale:7,fan:1}},
    {id:'jewellery',name:'Ювелирное украшение',category:'Роскошь',price:12500,asset:'market-luxury',effect:{morale:6}},
    {id:'art',name:'Картина для коллекции',category:'Коллекции',price:4200,asset:'market-collectibles',effect:{morale:3}},
    {id:'signed-shirt',name:'Футболка с автографами легенд',category:'Коллекции',price:1800,asset:'market-football',effect:{morale:4}},
    {id:'mini-trophy',name:'Коллекционная мини-копия трофея',category:'Коллекции',price:420,asset:'trophy',effect:{morale:3}},
    {id:'gaming-pc',name:'Игровой компьютер',category:'Электроника',price:2800,asset:'market-electronics',effect:{morale:5}},
    {id:'sofa',name:'Дизайнерский диван',category:'Дом',price:2400,asset:'market-home',effect:{morale:4}},
    {id:'home-cinema',name:'Домашний кинотеатр',category:'Дом',price:3900,asset:'market-home',effect:{morale:5}},
    {id:'piano',name:'Цифровое пианино',category:'Дом',price:1750,asset:'market-home',effect:{morale:4}},
    {id:'gym-bike',name:'Домашний велотренажёр',category:'Дом',price:920,asset:'market-training',effect:{fatigue:-5}},
    {id:'pool-table',name:'Бильярдный стол',category:'Дом',price:3200,asset:'market-home',effect:{morale:5},upkeep:8},
    {id:'sim-rig',name:'Футбольный симулятор-тренажёр',category:'Тренировки',price:7800,asset:'market-training',effect:{leftFoot:3,rightFoot:3,fatigue:-3}},
    {id:'personal-gym',name:'Оборудование для домашнего зала',category:'Дом',price:12500,asset:'market-home',effect:{fatigue:-8},upkeep:25},
    {id:'luxury-art',name:'Коллекционная скульптура',category:'Роскошь',price:28500,asset:'market-collectibles',effect:{morale:7},upkeep:12},
    {id:'charity',name:'Благотворительное пожертвование',category:'Особое',price:1000,asset:'market-services',effect:{fan:5,morale:2}},
    {id:'penthouse-furnish',name:'Комплект мебели премиум-класса',category:'Дом',price:42000,asset:'market-property',effect:{morale:8},upkeep:40},
    {id:'collectible-car',name:'Коллекционная модель автомобиля',category:'Коллекции',price:280,asset:'market-vehicle',effect:{morale:2}},
    {id:'champagne',name:'Подарочная бутылка шампанского',category:'Особое',price:95,asset:'market-luxury',effect:{morale:2}},
    {id:'private-chef',name:'Услуги личного шеф-повара',category:'Услуги',price:2500,asset:'market-services',effect:{morale:4},upkeep:180},
    {id:'security',name:'Личная охрана на месяц',category:'Услуги',price:1800,asset:'market-services',effect:{morale:2}},
    {id:'charter-holiday',name:'Премиальный отпуск',category:'Услуги',price:9500,asset:'market-air-travel',effect:{morale:9,fatigue:-18}},
    {id:'home-studio',name:'Домашняя студия и медиакомната',category:'Дом',price:28000,asset:'market-media',effect:{morale:6},upkeep:55},
    {id:'private-gym',name:'Полноценный частный тренажёрный зал',category:'Дом',price:86000,asset:'market-home',effect:{fatigue:-10},upkeep:90},
    {id:'art-collection',name:'Коллекция современного искусства',category:'Роскошь',price:125000,asset:'market-collectibles',effect:{morale:9},upkeep:75}
  ];
  const collectionAgencies = ['Northstar Recovery','Crown Debt Services','Atlas Collect','Mercury Collections'];
  function creditLimit(player){return Math.min(creditPolicy.hardCap,Math.max(5000,Math.round(Math.max(500,Number(player?.wage)||500)*100)));}
  function debtSummary(player,rp=player?.rp){
    const debts=Array.isArray(rp?.debts)?rp.debts:[],active=debts.filter(d=>Number(d?.balance)>0);
    const totalDebt=active.reduce((sum,d)=>sum+Math.max(0,Number(d.balance)||0),0);
    const microLoans=active.filter(d=>d.kind==='micro').length,bankLoans=active.filter(d=>d.kind!=='micro').length;
    const totalLimit=creditLimit(player);
    return {activeLoans:active.length,bankLoans,microLoans,totalDebt,totalLimit,available:Math.max(0,totalLimit-totalDebt),slots:Math.max(0,creditPolicy.maxActiveLoans-active.length)};
  }
  function debtCapacity(player,rp,kind='credit'){
    const summary=debtSummary(player,rp);
    let reason='';
    if(summary.activeLoans>=creditPolicy.maxActiveLoans)reason=`Достигнут лимит: максимум ${creditPolicy.maxActiveLoans} активных займов.`;
    else if(kind==='micro'&&summary.microLoans>=creditPolicy.maxMicroLoans)reason=`Можно иметь только ${creditPolicy.maxMicroLoans} активный микрозайм.`;
    else if(kind!=='micro'&&summary.bankLoans>=creditPolicy.maxBankLoans)reason=`Можно иметь только ${creditPolicy.maxBankLoans} активных банковских кредита.`;
    const productCap=kind==='micro'?creditPolicy.microCap:creditPolicy.bankLoanCap;
    const maxAmount=reason?0:Math.max(0,Math.min(productCap,summary.available,creditPolicy.hardCap-summary.totalDebt));
    if(!reason&&maxAmount<100)reason='Недостаточно доступного лимита до общего потолка долга.';
    return {...summary,maxAmount,allowed:!reason&&maxAmount>=100,reason};
  }
  function goalCelebrationText(player){return player?.rp?.goalCelebration||'';}
  const habitOptions = ['Ночные тусовки','Алкоголь','Рекреационные наркотики','Азартные игры','Ставки на спорт','Секс перед матчем','Курение','Импульсивные покупки'];
  const activityOptions = ['Восстановление и сон','Спокойный вечер с семьёй','Вечеринка','Ночной клуб','Алкогольная вечеринка','Рискованная компания','Благотворительное мероприятие','Встреча с болельщиками','Медийное интервью','Свидание','Кино и отдых'];
  const topics = ['Футбол и тренировки','Повседневная жизнь','Семья и отношения','Мода и стиль','Бизнес и инвестиции','Благотворительность','Юмор и развлечения','Путешествия','Мотивация'];
  const nameFirst = ['Алекс','Марко','Даниэль','Лука','Матео','София','Анна','Эмма','Лео','Никита','Оливер','Мия'];
  const nameLast = ['Миронов','Коваль','Романо','Новак','Силва','Мюллер','Росси','Коста','Петров','Шевченко','Браун','Мартинес'];
  const uid = prefix => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`;
  const rand = (min,max) => Math.floor(Math.random()*(max-min+1))+min;
  const pick = arr => arr[Math.floor(Math.random()*arr.length)];
  const avatar = (name,role='relative') => {
    const initials=String(name||'').trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'RP';
    const hue=(String(name||role).split('').reduce((a,c)=>a+c.charCodeAt(0),0)*17)%360;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue} 55% 35%)"/><stop offset="1" stop-color="hsl(${(hue+62)%360} 60% 16%)"/></linearGradient></defs><rect width="128" height="128" rx="64" fill="url(#g)"/><circle cx="64" cy="48" r="25" fill="#ffffff" opacity=".12"/><text x="64" y="79" font-family="Arial,sans-serif" font-size="39" font-weight="700" text-anchor="middle" fill="#fff">${initials.replace(/[&<>]/g,'')}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  };
  const makeRelative = (name,role,nationality='Не указано') => ({id:uid('rel'),name,role,nationality,avatar:avatar(name,role),relationship:role==='Отец'||role==='Мать'?'родитель':'родственник',trust:rand(55,90)});
  const generateFamily = (player,opts={}) => {
    const family={parents:[],siblings:[],otherRelatives:[],children:[]};
    if(opts.parents!==false){
      family.parents.push(makeRelative(`${pick(nameFirst)} ${pick(nameLast)}`,'Отец',player.nationality));
      family.parents.push(makeRelative(`${pick(nameFirst)} ${pick(nameLast)}`,'Мать',player.nationality));
    }
    const add=(target,role,count)=>{for(let i=0;i<Math.floor(Math.max(0,Math.min(12,Number(count)||0)));i++){const r=makeRelative(`${pick(nameFirst)} ${pick(nameLast)}`,role,player.nationality);r.age=role==='Дедушка'||role==='Бабушка'?rand(62,84):role==='Дядя'||role==='Тётя'?rand(32,58):rand(16,45);target.push(r);}};
    add(family.siblings,'Брат',opts.brothers??(opts.brother?1:0));add(family.siblings,'Сестра',opts.sisters??(opts.sister?1:0));
    Object.entries(opts.otherCounts||{}).forEach(([role,count])=>add(family.otherRelatives,role,count));
    return family;
  };
  const seed = data => { if(!data.biography&&!data.biographyAnalysis&&!data.characterTraits&&!data.family&&!data.rp)return {}; return ({
    biography:String(data.biography||''), biographyAnalysis:data.biographyAnalysis||null,
    characterTraits:Array.isArray(data.characterTraits)?[...new Set(data.characterTraits.filter(x=>characterTraits.includes(x)))]:[],
    family:data.family||{parents:[],siblings:[],otherRelatives:[],children:[]}, relationships:Array.isArray(data.relationships)?data.relationships:[],
    languages:Array.isArray(data.languages)?data.languages:[], recoveryAttitude:data.recoveryAttitude||'normal',
    rp:data.rp||{cash:Math.max(5000,Math.round((Number(data.wage)||500)*10)),lifestyle:'balanced',habits:[],addictions:[],debts:[],properties:[],vehicles:[],activities:[],diaryEntries:[],sponsors:[],businesses:[],social:null,mediaHistory:[],nationalityCases:[],children:[],training:{leftFoot:20,rightFoot:80},fanRelations:65,clubRelations:65,languageProgress:{},positionFamiliarity:{},careerPath:'footballer',weeklyExpenses:0}
  }); };
  const lexicon = {
    ambition:['амбици','цель','мечт','побед','лучшим','троф','успех','карьер','вершин','докаж','ambition','goal','win','champion'],
    discipline:['режим','дисциплин','тренир','работ','рано встав','план','поряд','ответствен','discipline','training','work hard'],
    team:['команд','товарищ','партнер','вместе','помога','поддерж','коллектив','team','teammate'],
    temper:['зл','ярост','вспыль','конфликт','сор','агресс','драться','temper','angry','fight'],
    social:['друз','обща','люд','компан','разговор','вечерин','публи','общитель','friend','social'],
    introvert:['один','тишин','уедин','закрыт','стесн','молч','интроверт','alone','quiet','shy'],
    loyalty:['вер','предан','благодар','родин','клубу','семь','лояль','loyal','family'],
    risk:['риск','азарт','авантюр','импульс','спонтан','необдум','reckless','risk','gamble'],
    resilience:['трудност','преодол','восстанов','не сда','упорств','стойк','поражен','resilien','comeback'],
    media:['камера','интервью','прес','соцсет','подписчик','публич','слава','media','camera','fame'],
    business:['бизнес','деньг','инвест','компан','предприним','заработ','business','invest'],
    empathy:['помога','благотвор','сочув','поддерж','волонт','дет','charity','help']
  };
  const phrases = [
    ['«никогда не сдаюсь»','Стойкость и готовность бороться до конца','resilience'],['никогда не сдаюсь','Стойкость и готовность бороться до конца','resilience'],
    ['хочу стать лучшим','Сильная соревновательная мотивация','ambition'],['семья всегда на первом месте','Высокая значимость семьи','loyalty'],
    ['не люблю внимание прессы','Предпочтение приватности','introvert'],['люблю быть в центре внимания','Комфорт в публичной среде','media'],
    ['команда важнее меня','Командная ориентация','team'],['готов рискнуть всем','Склонность к риску','risk'],
    ['много работаю над собой','Выраженная трудовая дисциплина','discipline'],['хочу помогать людям','Просоциальная мотивация','empathy']
  ];
  function analyzeBiography(text,selectedTraits=[]) {
    const raw=String(text||'').trim();
    const normalized=raw.toLocaleLowerCase('ru-RU').replace(/ё/g,'е').replace(/[“”„«»]/g,'"');
    const words=raw.match(/[\p{L}\p{N}]+/gu)||[];
    const sentences=raw.split(/(?<=[.!?])\s+|\n+/u).map(x=>x.trim()).filter(Boolean);
    const cleanSentence=x=>String(x||'').replace(/\s+/g,' ').trim().slice(0,260);
    const pickSentences=(patterns,limit=5)=>{
      const found=[];
      for(const sentence of sentences){
        const n=sentence.toLocaleLowerCase('ru-RU').replace(/ё/g,'е');
        if(patterns.some(re=>re.test(n))&&!found.includes(cleanSentence(sentence)))found.push(cleanSentence(sentence));
        if(found.length>=limit)break;
      }
      return found;
    };
    const contains=(...patterns)=>patterns.some(re=>re.test(normalized));
    const addUnique=(arr,value)=>{if(value&&!arr.includes(value))arr.push(value);};
    const facts={origin:[],family:[],moves:[],footballPath:[],importantEvents:[],motivations:[],goals:[],inspirations:[],playingStyle:[],strengths:[],weaknesses:[],personalityEvidence:[]};
    const rules=[
      ['origin',[/родил(?:ся|ась)/i,/рожд[её]н/i,/born\s+in/i,/появил(?:ся|ась)\s+на\s+свет/i]],
      ['family',[/отец|мать|родител|батя|мама|папа|семье|семья|брат|сестр/i]],
      ['moves',[/переехал|переехала|перебрался|перебралась|вернул(?:ся|ась)\s+в|уехал|уехала|покинул|покинула|переезд/i]],
      ['footballPath',[/академ|спортивн(?:ую|ой)\s+школ|футбольн(?:ую|ой)\s+школ|секци|дворов|улиц|просмотр|скаут|контракт|трениров|молодеж|молодёж|основн(?:ой|ую)\s+команд|попал\s+в\s+клуб|записал/i]],
      ['importantEvents',[/заметил|предложил|отказал|отчисл|подписал|пригласил|попал\s+в|получил\s+контракт|дебют|турнир|травм|конфликт|разборк/i]],
      ['motivations',[/потому\s+что|чтобы|ради|избежать|доказать|вдохнов|привил|полюбил|влюбил|мечтал|мечта|хотел|стремил/i]],
      ['goals',[/цель|мечта|надеет|надеял|хочет\s+стать|стремится|планирует|рассчитывает|будущ(?:ем|его)|выиграть|получить\s+вызов/i]],
      ['inspirations',[/вдохнов|кумир|подраж|фанат|любим(?:ый|ая)\s+игрок|смотрел\s+матч|увидел\s+игру|восхищ/i]],
      ['playingStyle',[/стиль|импровиз|хаос|нестандарт|креатив|дриблинг|финт|видень|видени|читать\s+игру|позиционирован|пасовал|передач|удар|скорост|физическ|универсал|амбидекстр|оборонительн|оставляя\s+зоны/i]],
      ['strengths',[/хорош(?:ее|ий|ая)|сильн(?:ая|ый|ое)|выделял(?:ся|ась)|талант|способност|одарен|одарён|точност|провор|техник|видеть\s+поле|понимани(?:е|ем)\s+игры|быстро\s+адапт|лидер|грамотн(?:ый|о)|доминиров/i]],
      ['weaknesses',[/слаб(?:ый|ая|ое|ости)|не\s+идеальн|сомневал|не\s+хватал|портит|оставляя\s+слаб|не\s+мог\s+терпеть|физическ(?:и)?\s+слаб|низк(?:ий|ого)\s+рост|отчислен|получал\s+за\s+это/i]],
      ['personalityEvidence',[/тих(?:ий|ая)|спокойн(?:ый|ая)|боевит|дрался|драл(?:ась)?|уперт|упёрт|несгибаем|фанатич|любознатель|смышлен|смышл|сообразитель|терпелив|трудолюб|дисциплин|аккуратн|самоувер|скромн|вспыль|импульсив|агрессив|самокритич|общитель|замкнут/i]]
    ];
    for(const [key,patterns] of rules)facts[key]=pickSentences(patterns,key==='footballPath'||key==='playingStyle'?7:5);

    const placePatterns=[['Антверпен',/антверпен(?:е|а)?/i],['Бреда',/бред(?:а|у|е|ы)/i],['Гронинген',/гронинген(?:е|а|ом)?|гронингем(?:е|а)?/i],['Рим',/рим(?:е|а)?/i],['Глазго',/глазго/i],['Догане',/догане/i],['Сан-Марино',/сан[- ]марино/i],['Бар',/(?:^|[^\p{L}])бар(?:е|а|ом)?(?:$|[^\p{L}])/iu],['Белград',/белград(?:е|а)?/i],['Барселона',/барселон(?:а|ы|е|у|ой)/i],['Алма-Ата',/алма[- ]ат(?:а|е|у|ой)/i],['Штутгарт',/штутгарт(?:е|а)?/i],['Алфама',/алфама/i],['Лиссабон',/лиссабон(?:е|а)?/i],['Мехелен',/мехелен(?:е|а)?/i],['Германия',/герман(?:ия|ии|ию|ией)/i],['Бельгия',/бельги(?:я|и|ю|ей)/i],['Нидерланды',/нидерланд(?:ы|ах|ов)/i],['Испания',/испан(?:ия|ии|ию|ией)/i],['Италия',/итал(?:ия|ии|ию|ией)/i],['Франция',/франц(?:ия|ии|ию|ией)/i],['Черногория',/черногор(?:ия|ии|ию|ией)/i],['Югославия',/югослав(?:ия|ии|ию|ией)/i],['СССР',/ссср/i],['Бразилия',/бразил(?:ия|ии|ию|ией)/i],['Португалия',/португал(?:ия|ии|ию|ией)/i],['Шотландия',/шотланд(?:ия|ии|ию|ией)/i],['Казахстан',/казахстан(?:е|а)?/i]];
    const locationMentions=placePatterns.filter(([,re])=>re.test(raw)).map(([label])=>label);
    const clubPatterns=[['Лацио',/лацио/i],['Бенфика',/бенфик[аеуы]?/i],['Партизан',/партизан(?:а|е|ом|у)?/i],['Селтик',/селтик(?:а|е|ом|у)?/i],['Эспаньол',/эспаньол(?:а|е|ом|у)?/i],['Барселона',/барселон(?:а|ы|е|у|ой)/i],['Аякс',/аякс(?:а|е|ом|у)?/i],['AJ Auxerre',/aj\s*auxerre/i],['Осер',/осер(?:а|е|ом|у)?/i],['Кайрат',/кайрат(?:а|е|ом|у)?/i],['Мехелен',/мехелен(?:а|е|ом)?/i],['Бавария',/бавари(?:я|и|ю|ей)/i],['Штутгарт',/штутгарт(?:е|а)?/i],['Гронинген',/гронинген|гронингем/i]];
    const clubMentions=clubPatterns.filter(([,re])=>re.test(raw)).map(([label])=>label);
    const years=[...new Set((raw.match(/\b(?:19|20)\d{2}(?:\s*\/\s*(?:(?:19|20)?\d{2}))?\b/g)||[]))];
    const ageMilestones=[...new Set((raw.match(/\b(?:в\s+)?(?:возрасте\s+)?(?:в\s+)?\d{1,2}\s*(?:год(?:а|иков)?|лет)\b/giu)||[]))];
    const professionPatterns=[['инженер',/инженер\w*/i],['медсестра',/медсестр\w*/i],['учитель',/учител\w*/i],['судостроитель',/судостроител\w*/i],['почтальон',/почтальон\w*/i],['моряк',/моряк\w*|моряк\b/i],['текстильное производство',/текстильн\w* фабрик\w*/i],['рабочий',/рабоч\w*/i],['строитель',/строител\w*/i],['врач',/врач\w*/i]];
    const familyContext=facts.family.join(' ').toLocaleLowerCase('ru-RU').replace(/ё/g,'е');
    const familyProfessions=professionPatterns.filter(([,re])=>re.test(familyContext)).map(([label])=>label).filter(label=>!(label==='строитель'&&/судостроител/i.test(familyContext)));
    const rolePatterns=[['ЦАП',/центральн[\p{L}]*\s+атакующ[\p{L}]*\s+полузащитник[\p{L}]*/iu],['АПЗ',/атакующ[\p{L}]*\s+полузащитник[\p{L}]*/iu],['ЦП',/центральн[\p{L}]*\s+полузащитник[\p{L}]*/iu],['ОПЗ',/опорн[\p{L}]*\s+полузащитник[\p{L}]*/iu],['Фланговый нападающий',/флангов\w* бомбардир\w*/i],['Форвард',/форвард\w*/i],['Нападающий',/нападающ\w*/i],['Вингер',/вингер\w*/i],['ПВ',/(?<!\p{L})пв(?!\p{L})/iu],['ЛВ',/(?<!\p{L})лв(?!\p{L})/iu],['ЦЗ',/(?<!\p{L})цз(?!\p{L})/iu],['Вратарь',/вратар\w*/i]];
    const matchedRoles=rolePatterns.filter(([,re])=>re.test(normalized)).map(([label])=>label);
    const roles=matchedRoles.filter(label=>!(label==='АПЗ'&&matchedRoles.includes('ЦАП')));
    const nationalityClues=pickSentences([/родин[ауеы] родителей|родом из|родител[\p{L}]*.{0,50}из|отец.{0,45}(?:родом|из)|мать.{0,45}(?:родом|из)|коренн[\p{L}]*\s+(?:серб|поляк|украин|италь|иран|немец)[\p{L}]*/iu,/семья.{0,40}(?:переех|приех|родом)/i],5);
    if(nationalityClues.length)facts.nationalityClues=nationalityClues;

    const writingStyle=contains(/ебанут|проеб|поебот|пиздат|пиздец|бля|хуй|ёбан/i)
      ?'Разговорная / грубая подача'
      : (facts.playingStyle.length>=3&&facts.origin.length===0&&facts.footballPath.length<=1)
        ?'Скаутский профиль / описание игровых качеств'
        : years.length>=2?'Хронологическая биография':words.length<65?'Краткий биографический очерк':'Повествовательная биография';

    const scores={ambition:0,discipline:0,team:0,leadership:0,temper:0,social:0,introvert:0,calm:0,familyValues:0,loyalty:0,risk:0,resilience:0,media:0,business:0,empathy:0,creativity:0,tactical:0,adaptability:0,competition:0,curiosity:0,intellect:0};
    const evidence={};
    const mark=(key,score,why)=>{scores[key]=(scores[key]||0)+score;if(!evidence[key])evidence[key]=[];addUnique(evidence[key],why);};
    const signal=(key,re,score,why)=>{if(contains(re))mark(key,score,why);};
    signal('ambition',/цель|мечт|стать лучшим|лучшим футболистом|доказать себе|доказать отцу|вершин|выиграть|добиться/i,2,'В биографии обозначена личная цель или стремление.');
    if(/дисциплин|приходил первым|уходил последним|усердн|пахал|тренировался еще лучше|активно тренир|режим/i.test(normalized)&&!/(?:не|слаб|сомневал\w*.{0,35})[^.!?]{0,35}дисциплин/i.test(normalized))mark('discipline',2,'Есть прямые указания на системную работу или дисциплину.');
    signal('team',/командн|товарищ|партнер|партнёр|вместе|поддерж|лидер|вести игру|за цвета своей команды/i,1,'Упоминаются командная роль, поддержка или лидерство.');
    signal('temper',/дрался|драки|боевит|вспыль|агрессивн(?:ый|о)\s+(?:характер|человек|поведени)/i,2,'Описано конфликтное или боевое поведение самого игрока.');
    signal('social',/друзьями|ребята|общитель|компан|разговорчив|вечерин/i,1,'Есть признаки активного общения или социальной активности.');
    signal('introvert',/тихий|молчалив|смотрел в окно|любил просто смотреть|уедин|замкнут/i,1,'Есть описание сдержанного поведения или потребности в уединении.');
    signal('calm',/спокойн[\p{L}]*|хладнокровн[\p{L}]*/iu,2,'В биографии прямо отмечены спокойствие или хладнокровие.');
    signal('leadership',/лидер(?:ом|ство|ские качества)?|вести игру команды|капитан|ключев(?:ая|ой) фигур/i,2,'Описана лидерская роль или влияние на игру команды.');
    signal('loyalty',/болел за|любил клуб|предан|верен клуб|цвета своей команды|дом для него/i,2,'Выражена привязанность к клубу или своему окружению.');
    signal('familyValues',/семья всегда на первом месте|семья для него важнее|заботится о близких|всегда поддерживал семью|семейные ценности|много времени проводит с семь[еёй]/i,2,'Прямо подчёркнута значимость семьи и близких.');
    signal('risk',/готов рискнуть|склонен к риску|азарт|авантюр|безрассуд|необдуманн/i,1,'Есть описание нестандартных или рискованных решений; само по себе это не доказывает безрассудство.');
    signal('resilience',/несмотря на|не сдавал|не сда|преодол|тяжел|сложное время|пахал|упорств|несгибаем|отказали.{0,60}поэтому/i,1,'Биография описывает преодоление препятствий или настойчивость.');
    if(/несгибаем[\p{L}]*/iu.test(normalized))mark('resilience',1,'Прямо отмечен несгибаемый характер.');
    signal('media',/пресса|интервью|камера|публич|подписчик|соцсет|слава/i,1,'Встречаются упоминания публичности или медиа.');
    signal('business',/бизнес|инвест|предприним|компан|заработ|деньг/i,1,'Есть прямые упоминания предпринимательства или денег.');
    signal('empathy',/помогал|помогает|благотвор|сочув|поддерживал|убираться на пляже|помогал ей/i,1,'Описаны действия помощи другим людям.');
    signal('creativity',/импровиз|нестандарт|креатив|финт|хаос|спонтанност|творческ|играть.{0,30}эффектно/i,2,'В тексте подчёркнуты импровизация или нестандартные игровые решения.');
    signal('tactical',/тактическ(?:ое|ого|им) мышлен|тактически грамот|виденье поля|видение поля|читать игру|понимани(?:е|ем) игры|анализир|математическ.{0,30}подход|позиционирован|слабые точки|анализ пространства|понимани(?:е|ем) пространства/i,2,'Описано тактическое мышление, чтение игры или анализ пространства.');
    signal('adaptability',/быстро адапт|адаптиров|играл на любой позиции|универсал|легко освоил новую позицию|быстро привык к новой команде/i,1,'Упоминается адаптация к новой роли, среде или позиции.');
    signal('competition',/доминиров|обыгрывал|разрывал защиту|побеждал почти каждую|конкурен|соревнов/i,1,'Описана выраженная соревновательная направленность.');
    signal('curiosity',/любознатель|интересовало|часто спрашивал|задавал вопросы|наблюдая за игрой|изучал игру/i,2,'Есть прямые признаки любознательности и интереса к изучению игры.');
    signal('intellect',/сообразительн|смекалист|смышлен|смышл|хорошо давал(?:ись|ось) науки|быстро принимал решения/i,2,'В биографии отмечены интеллектуальные способности или быстрое принятие решений.');

    const traitMap={
      ambition:['Амбициозный','Решительный'],discipline:['Дисциплинированный','Трудолюбивый'],team:['Командный игрок'],leadership:['Лидер'],calm:['Спокойный','Хладнокровный'],familyValues:['Семейный','Заботливый'],temper:['Вспыльчивый','Агрессивный'],social:['Общительный','Открытый'],introvert:['Молчаливый','Интроверт'],loyalty:['Верный'],risk:['Авантюрный'],resilience:['Настойчивый','Стрессоустойчивый'],media:['Медийный'],business:['Предприимчивый'],empathy:['Эмпатичный','Заботливый'],creativity:['Творческий','Импровизатор','Креативный'],tactical:['Тактически грамотный','Аналитичный'],adaptability:['Адаптивный'],competition:['Соревновательный','Решительный'],curiosity:['Любознательный','Наблюдательный'],intellect:['Интеллектуальный','Аналитичный']
    };
    const inferred=[];
    for(const [key,value] of Object.entries(scores))if(value>=2)for(const trait of (traitMap[key]||[]))addUnique(inferred,trait);
    const selected=[...new Set((selectedTraits||[]).filter(x=>characterTraits.includes(x)))];
    const top=Object.entries(scores).filter(([,v])=>v>=2).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const signals=Object.fromEntries(Object.entries(scores).map(([k,v])=>[k,Math.min(100,v*12)]));
    const observations=[];
    if(words.length<35)observations.push('Текст короткий: найденные сигналы предварительные, часть выводов может быть неполной.');
    else observations.push(`Объём: ${words.length} слов, ${sentences.length} предложений.`);
    if(locationMentions.length)observations.push(`География, прямо упомянутая в тексте: ${locationMentions.join(', ')}.`);
    if(familyProfessions.length)observations.push(`Упомянутые профессии или занятия семьи: ${familyProfessions.join(', ')}.`);
    if(roles.length)observations.push(`Позиции, прямо названные в биографии: ${roles.join(', ')}.`);
    if(nationalityClues.length)observations.push('Есть прямые упоминания происхождения семьи/родственников; это подсказки для проверки возможного гражданства, но не подтверждение права на паспорт.');
    if(clubMentions.length)observations.push(`Футбольные организации, прямо упомянутые в тексте: ${clubMentions.join(', ')}.`);
    if(years.length||ageMilestones.length)observations.push(`Временные ориентиры: ${[...years,...ageMilestones].slice(0,10).join('; ')}.`);
    if(selected.length)observations.push(`Черты, которые игрок выбрал самостоятельно: ${selected.join(', ')}.`);
    if(top.length)observations.push(`Наиболее заметные темы: ${top.map(([k])=>({ambition:'амбиции',discipline:'дисциплина',team:'командность',leadership:'лидерские качества',familyValues:'семейные ценности',temper:'конфликтность',social:'социальная активность',introvert:'сдержанность',calm:'спокойствие',leadership:'лидерские качества',loyalty:'привязанность',risk:'риск и импровизация',resilience:'преодоление трудностей',media:'публичность',business:'деловая активность',empathy:'помощь другим',creativity:'креативность',tactical:'тактическое мышление',adaptability:'адаптивность',competition:'соревновательность',curiosity:'любознательность',intellect:'интеллектуальные способности'}[k]||k)).join(', ')}.`);
    const summary=top.length?`Предварительный профиль: ${top.slice(0,3).map(([k])=>({ambition:'амбициозность',discipline:'дисциплина',team:'командная ориентация',leadership:'лидерские качества',familyValues:'семейные ценности',temper:'эмоциональная реактивность',social:'социальная активность',introvert:'сдержанность',calm:'спокойствие',leadership:'лидерские качества',loyalty:'привязанность',risk:'тяга к риску и импровизации',resilience:'стойкость',media:'публичность',business:'предприимчивость',empathy:'эмпатия',creativity:'креативность',tactical:'тактическое мышление',adaptability:'адаптивность',competition:'соревновательность',curiosity:'любознательность',intellect:'интеллектуальные способности'}[k]||k)).join(', ')}.`:'Пока недостаточно прямых сигналов для устойчивого личностного профиля.';
    const groupLabels={origin:'Происхождение',nationalityClues:'Возможные связи для гражданства',family:'Семья и окружение',moves:'Переезды',footballPath:'Футбольный путь',importantEvents:'Важные события',motivations:'Мотивация',goals:'Цели',inspirations:'Вдохновение',playingStyle:'Игровой стиль',strengths:'Сильные качества',weaknesses:'Сложности и ограничения',personalityEvidence:'Поведение и характер'};
    const findings=Object.entries(facts).filter(([,items])=>items.length).map(([key,items])=>({key,label:groupLabels[key],items}));
    const footballProfile={roles,locations:locationMentions,clubs:clubMentions,years,ageMilestones,familyProfessions,nationalityClues,styleNotes:facts.playingStyle,strengthNotes:facts.strengths,weaknessNotes:facts.weaknesses};
    const hooks=[];
    if(facts.moves.length)hooks.push('Адаптация к новому городу или стране: язык, круг общения, тоска по дому.');
    if(facts.family.length)hooks.push('Семейные отношения: поддержка, ожидания родственников и влияние семьи на решения.');
    if(facts.footballPath.length)hooks.push('Конкуренция за место в академии и первой команде, отношение к тренерам и прогресс.');
    if(facts.goals.length)hooks.push('Проверка заявленных амбиций через предложения клубов, игровое время и результаты.');
    if(facts.weaknesses.length)hooks.push('Ситуации, в которых выявленные игровые ограничения могут стать заметны тренеру и прессе.');
    if(facts.inspirations.length)hooks.push('События, связанные с кумирами, стилем игры и попытками перенять их манеру.');
    if(nationalityClues.length)hooks.push('Проверка возможного футбольного гражданства по происхождению родителей или семьи; биография даёт зацепку, но не подтверждает право автоматически.');
    const confidence=words.length<35?'низкая':(facts.origin.length+facts.footballPath.length+facts.personalityEvidence.length>=5?'средняя':'ограниченная');
    return {version:2,analyzedAt:Date.now(),wordCount:words.length,sentenceCount:sentences.length,averageSentenceWords:sentences.length?Math.round(words.length/sentences.length*10)/10:0,writingStyle,confidence,scores,signals,matches:evidence,phraseFindings:[],inferredTraits:inferred,selectedTraits:selected,observations,summary,findings,footballProfile,rpHooks:hooks,authorStyleNote:writingStyle==='Разговорная / грубая подача'?'Грубая лексика отнесена к стилю автора текста и не засчитывается как черта характера футболиста.':'Стиль повествования отделён от психологических выводов.'};
  }
  function ensure(player) {
    if(!player.biography)player.biography='';
    if(!Array.isArray(player.characterTraits))player.characterTraits=[];
    if(!player.family)player.family={parents:[],siblings:[],otherRelatives:[],children:[]};
    ['parents','siblings','otherRelatives','children'].forEach(k=>{if(!Array.isArray(player.family[k]))player.family[k]=[];});
    if(!Array.isArray(player.relationships))player.relationships=[];
    if(!Array.isArray(player.languages))player.languages=[];
    if(!player.rp||typeof player.rp!=='object')player.rp={};
    const rp=player.rp;
    Object.assign(rp,{friends:Array.isArray(rp.friends)?rp.friends:[],cash:Number.isFinite(Number(rp.cash))?Number(rp.cash):Math.max(5000,Math.round((Number(player.wage)||500)*10)),lifestyle:rp.lifestyle||'balanced',habits:Array.isArray(rp.habits)?rp.habits:[],addictions:Array.isArray(rp.addictions)?rp.addictions:[],debts:Array.isArray(rp.debts)?rp.debts:[],collections:Array.isArray(rp.collections)?rp.collections:[],inventory:Array.isArray(rp.inventory)?rp.inventory:[],pendingDecisions:Array.isArray(rp.pendingDecisions)?rp.pendingDecisions:[],goalCelebration:rp.goalCelebration||'Спокойный жест',decisionMarkers:rp.decisionMarkers&&typeof rp.decisionMarkers==='object'?rp.decisionMarkers:{matches:[],trophies:[]},properties:Array.isArray(rp.properties)?rp.properties:[],vehicles:Array.isArray(rp.vehicles)?rp.vehicles:[],activities:Array.isArray(rp.activities)?rp.activities:[],diaryEntries:Array.isArray(rp.diaryEntries)?rp.diaryEntries:[],sponsors:Array.isArray(rp.sponsors)?rp.sponsors:[],businesses:Array.isArray(rp.businesses)?rp.businesses:[],mediaHistory:Array.isArray(rp.mediaHistory)?rp.mediaHistory:[],nationalityCases:Array.isArray(rp.nationalityCases)?rp.nationalityCases:[],children:Array.isArray(rp.children)?rp.children:[],languageProgress:rp.languageProgress||{},positionFamiliarity:rp.positionFamiliarity||{},training:rp.training||{leftFoot:player.foot==='Левая'?80:20,rightFoot:player.foot==='Правая'?80:20},fanRelations:Number.isFinite(Number(rp.fanRelations))?Number(rp.fanRelations):65,clubRelations:Number.isFinite(Number(rp.clubRelations))?Number(rp.clubRelations):65,careerPath:rp.careerPath||'footballer',weeklyExpenses:Number(rp.weeklyExpenses)||0,relationshipStyle:rp.relationshipStyle||'monogamy',international:rp.international&&typeof rp.international==='object'?rp.international:{currentTeam:player.nationalTeam||null,squadType:null,caps:0,goals:0,assists:0,callups:0,staffRelations:65,pendingCallup:null,history:[],declinedUntilWeek:0,lastSelectionCheckWeek:0},legalCase:rp.legalCase||null,crimeHistory:Array.isArray(rp.crimeHistory)?rp.crimeHistory:[],prisonWeeksRemaining:Math.max(0,Number(rp.prisonWeeksRemaining)||0),offFieldHistory:Array.isArray(rp.offFieldHistory)?rp.offFieldHistory:[],filmProject:rp.filmProject&&typeof rp.filmProject==='object'?rp.filmProject:null,filmHistory:Array.isArray(rp.filmHistory)?rp.filmHistory:[],filmCooldownRemaining:Math.max(0,Number(rp.filmCooldownRemaining)||0),actingReputation:Math.max(0,Math.min(100,Number(rp.actingReputation)||0))});
    rp.sponsors.filter(x=>x.active!==false).sort((a,b)=>(Number(b.weeklyPayment)||0)-(Number(a.weeklyPayment)||0)).slice(creditPolicy.personalSponsorLimit).forEach(x=>{x.active=false;x.expiredReason='Превышен лимит активных рекламных контрактов';});
    rp.debts.forEach(d=>{if(!d||Number(d.balance)<=0)return;d.kind=d.kind||'credit';d.missedPayments=Math.max(0,Number(d.missedPayments)||0);d.termMonths=Math.max(3,Number(d.termMonths)|| (d.kind==='micro'?3:24));const normalRate=d.kind==='micro'?.0085:.0032;d.weeklyRate=Math.min(Number(d.weeklyRate)||normalRate,normalRate);d.installment=Math.max(25,Number(d.installment)||Math.ceil(Number(d.principal||d.balance)/d.termMonths+Number(d.balance)*d.weeklyRate*4));d.nextPaymentWeek=Number(d.nextPaymentWeek)||0;d.missedPayments=Number(d.missedPayments)||0;});
    rp.collections.forEach(c=>{c.status=c.status||'Активно';c.agency=c.agency||collectionAgencies[0];});
    const intl=rp.international;
    Object.assign(intl,{currentTeam:intl.currentTeam||player.nationalTeam||null,squadType:intl.squadType||null,caps:Number(intl.caps)||0,goals:Number(intl.goals)||0,assists:Number(intl.assists)||0,callups:Number(intl.callups)||0,staffRelations:Number.isFinite(Number(intl.staffRelations))?Number(intl.staffRelations):65,pendingCallup:intl.pendingCallup||null,history:Array.isArray(intl.history)?intl.history:[],declinedUntilWeek:Number(intl.declinedUntilWeek)||0,lastSelectionCheckWeek:Number(intl.lastSelectionCheckWeek)||0});
    if(rp.prisonWeeksRemaining>0)player.isInPrison=true;
    else if(player.isInPrison)player.isInPrison=false;
    if(!player.recoveryAttitude)player.recoveryAttitude='normal';
    return player;
  }
  function relativeCountry(player,country){const target=String(country||'').toLowerCase();return [...player.family.parents,...player.family.siblings,...(player.family.otherRelatives||[])].some(x=>String(x.nationality||'').toLowerCase()===target)||String(player.biography||'').toLowerCase().includes(target);}
  const countryLanguage = country => {
    const key=String(country||'').toLowerCase();
    if(/england|scotland|wales|ireland|united states|usa|canada|australia|англи|шотланд|уэльс|ирланд|сша|канада|австрал|северная ирландия/.test(key))return 'Английский';
    if(/spain|argentina|chile|colombia|mexico|uruguay|peru|испан|аргентин|чили|колумб|мексик|уругва|перу/.test(key))return 'Испанский';
    if(/germany|austria|герман|австри/.test(key))return 'Немецкий';
    if(/france|belgium|франц|бельг/.test(key))return 'Французский';
    if(/italy|итал/.test(key))return 'Итальянский';
    if(/portugal|brazil|португал|бразил/.test(key))return 'Португальский';
    if(/netherlands|нидерланд|голланд/.test(key))return 'Нидерландский';
    if(/ukraine|украин/.test(key))return 'Украинский';
    if(/poland|польш/.test(key))return 'Польский';
    if(/turkey|турц|турци/.test(key))return 'Турецкий';
    if(/japan|япон/.test(key))return 'Японский';
    if(/china|кита/.test(key))return 'Китайский';
    if(/korea|коре/.test(key))return 'Корейский';
    if(/saudi|qatar|uae|united arab|сауд|катар|оаэ|эмират|араб/.test(key))return 'Арабский';
    return null;
  };
  function weeklyUpdate(world) {
    const players=world.players||[],recentResults=(world.results||[]).slice(-120),recentTrophies=(world.trophies||[]).slice(0,100);
    const nationalPools={youth:new Map(),senior:new Map()};
    players.forEach(x=>{if(x.isRetired||!x.nationality)return;const key=String(x.nationality);const age=Number(x.age)||0;if(age>=16&&age<=21){if(!nationalPools.youth.has(key))nationalPools.youth.set(key,[]);nationalPools.youth.get(key).push(x);}if(age>=18){if(!nationalPools.senior.has(key))nationalPools.senior.set(key,[]);nationalPools.senior.get(key).push(x);}});
    players.forEach(player=>{
      const rpEligible=player.source==='custom'||player.biography||player.characterTraits?.length||player.family||player.rp||player.languages||player.recoveryAttitude;
      if(!rpEligible)return;
      ensure(player);if(player.isRetired)return;const rp=player.rp,week=Number(world.calendarWeek)||0;
      // Queue one-click RP decisions from real match outcomes and trophies; the player chooses in the RP page.
      const markers=rp.decisionMarkers||(rp.decisionMarkers={matches:[],trophies:[]});markers.matches=Array.isArray(markers.matches)?markers.matches:[];markers.trophies=Array.isArray(markers.trophies)?markers.trophies:[];
      const queueDecision=(type,title,detail,sourceId,options)=>{if(rp.pendingDecisions.length>=5||rp.pendingDecisions.some(x=>x.sourceId===sourceId))return;rp.pendingDecisions.unshift({id:uid('decision'),type,title,detail,sourceId,season:world.season,week,options});rp.pendingDecisions=rp.pendingDecisions.slice(0,8);};
      recentResults.forEach(match=>{
        if(!match?.id||markers.matches.includes(match.id))return;
        const isHome=String(match.homeId)===String(player.clubId),isAway=String(match.awayId)===String(player.clubId);if(!isHome&&!isAway)return;
        markers.matches.push(match.id);
        const gf=Number(isHome?match.homeGoals:match.awayGoals),ga=Number(isHome?match.awayGoals:match.homeGoals);
        const appeared=(match.performances||[]).some(x=>String(x.playerId)===String(player.id));
        if(gf<ga&&appeared)queueDecision('loss','После поражения','Команда проиграла. Как игрок отреагирует на результат?',`loss:${match.id}`,[{id:'interview',label:'Дать интервью и взять ответственность'},{id:'team',label:'Поговорить с командой'},{id:'recover',label:'Закрыться и восстановиться'},{id:'party',label:'Уйти в ночную жизнь'}]);
      });
      markers.matches=markers.matches.slice(-140);
      recentTrophies.forEach(t=>{
        if(!t?.id||markers.trophies.includes(t.id)||String(t.winnerClubId)!==String(player.clubId))return;
        markers.trophies.push(t.id);queueDecision('trophy',`Празднование: ${t.name||'трофей'}`,`Команда завоевала трофей. Как отметить достижение?`,`trophy:${t.id}`,[{id:'team',label:'Праздновать с командой'},{id:'interview',label:'Дать чемпионское интервью'},{id:'family',label:'Посвятить победу семье'},{id:'party',label:'Устроить большую вечеринку'}]);
      });
      markers.trophies=markers.trophies.slice(-100);
      // Incarceration is a time-based career interruption; it ends automatically.
      if(rp.prisonWeeksRemaining>0){rp.prisonWeeksRemaining=Math.max(0,rp.prisonWeeksRemaining-1);player.isInPrison=rp.prisonWeeksRemaining>0;if(rp.prisonWeeksRemaining===0){player.isInPrison=false;rp.legalCase=rp.legalCase||{};rp.legalCase.status='Освобождён';rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Освобождение из места заключения',detail:'Игрок отбыл назначенный срок и может возвращаться к футбольной карьере.'});if(window.FO_ENGINE?.addNews)window.FO_ENGINE.addNews(world,'player',`${player.name} вышел на свободу`,`${player.name} отбыл назначенный срок и сможет вернуться к тренировкам и матчам.`,{playerId:player.id,type:'legal'});}}
      // Off-field medical events are separate from match injuries, but use the same
      // unavailability timer so squad selection and recovery stay consistent.
      if(!player.injury&&!player.isInPrison){
        const riskyLifestyle=rp.habits.some(h=>['Алкоголь','Ночные тусовки','Курение','Рекреационные наркотики'].includes(h));
        const injuryChance=.00135+(riskyLifestyle ? .00065 : 0)+(player.recoveryAttitude==='poor' ? .00035 : 0)+(Number(player.fatigue||0)>82 ? .00045 : 0);
        const illnessChance=.0021+(riskyLifestyle ? .00045 : 0)+(player.recoveryAttitude==='poor' ? .00025 : 0);
        const roll=Math.random();let condition=null,kind=null,weeks=0;
        if(roll<injuryChance){kind='injury';condition=pick(['Бытовая травма вне поля','Растяжение во время отдыха','Повреждение после неудачного падения','Травма в повседневной жизни']);weeks=rand(1,6);}
        else if(roll<injuryChance+illnessChance){kind='illness';condition=pick(['ОРВИ','Грипп','Пищевое отравление','Вирусное заболевание','Сильная аллергическая реакция']);weeks=rand(1,3);}
        if(condition){player.injury=condition;player.injuryWeeksRemaining=weeks;player.offFieldCondition={kind,description:condition,weeks,season:world.season,week,source:'off-field'};player.injuryHistory=Array.isArray(player.injuryHistory)?player.injuryHistory:[];player.injuryHistory.unshift({season:world.season,week,description:condition,weeks,source:'off-field',occurredAt:Date.now()});rp.offFieldHistory.unshift({kind,description:condition,weeks,season:world.season,week});rp.offFieldHistory=rp.offFieldHistory.slice(0,30);rp.activities.unshift({id:uid('act'),week,season:world.season,title:kind==='illness'?'Заболевание вне поля':'Травма вне поля',detail:`${condition}. Пропуск ориентировочно ${weeks} нед.`});if(window.FO_ENGINE?.addNews)window.FO_ENGINE.addNews(world,'player',kind==='illness'?`${player.name} заболел вне футбольного поля`:`${player.name} получил травму вне футбола`,`${condition}. Ожидаемый срок восстановления — около ${weeks} нед.`,{playerId:player.id,type:'off-field-health'});}
      }
      // National-team selection windows: invite eligible custom/RP players at intervals.
      const intl=rp.international;
      intl.history=Array.isArray(intl.history)?intl.history:[];
      if(intl.pendingCallup&&week>Number(intl.pendingCallup.expiresWeek||week+2)){intl.history.unshift({season:world.season,week,country:intl.pendingCallup.country,squadType:intl.pendingCallup.squadType,status:'Вызов истёк'});rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Истёк срок ответа на вызов',detail:`Приглашение от сборной ${intl.pendingCallup.country} больше не действительно.`});intl.pendingCallup=null;}
      if(rp.prisonWeeksRemaining>0)player.isInPrison=true;
      if(!intl.pendingCallup&&!player.isInPrison&&!player.injury&&player.nationality&&player.nationality!=='Не указано'&&player.age>=16&&week>=4&&week%8===0&&week>=Number(intl.declinedUntilWeek||0)&&week>Number(intl.lastSelectionCheckWeek||0)){
        intl.lastSelectionCheckWeek=week;
        const youth=player.age<=21,pool=(youth?nationalPools.youth:nationalPools.senior).get(String(player.nationality||''))||[],eligiblePool=pool.filter(x=>x.id!==player.id);
        const average=eligiblePool.length?eligiblePool.reduce((sum,x)=>sum+(Number(x.rating)||0),0)/eligiblePool.length:58;
        const threshold=youth?Math.max(52,average-5):Math.max(58,average-2);
        const playerRank=1+eligiblePool.filter(x=>Number(x.rating||0)>Number(player.rating||0)).length;
        if(Number(player.rating||0)>=threshold&&(playerRank<=42||Number(player.rating||0)>=average+8)){
          const formBonus=(Number(player.form||65)-65)*.006,qualityBonus=(Number(player.rating||0)-average)*.018,staffBonus=(Number(intl.staffRelations||65)-65)*.004,callChance=Math.max(.08,Math.min(.82,.26+formBonus+qualityBonus+staffBonus));
          if(Math.random()<callChance){const callup={id:uid('callup'),country:player.nationality,squadType:youth?'Молодёжная сборная':'Основная сборная',ageBand:youth?'U-21':'Взрослая',season:world.season,week,expiresWeek:week+2,status:'Ожидает ответа',competition:youth?'Молодёжное международное окно':'Международное окно'};intl.pendingCallup=callup;rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Вызов в национальную сборную',detail:`${callup.squadType} ${callup.country} приглашает игрока в расположение команды.`});if(window.FO_ENGINE?.addNews)window.FO_ENGINE.addNews(world,'national',`${player.name} получил вызов в сборную ${callup.country}`,`${callup.squadType} пригласила футболиста. Игроку предстоит подтвердить участие или отказаться от вызова.`,{playerId:player.id,type:'national-callup'});}
        }
      }
      const currentSeasonYear=Number(String(world.season||'').slice(0,4))||0;
      rp.sponsors.forEach(deal=>{const endYear=Number(String(deal.untilSeason||'').split('/')[0])||0;if(deal.active!==false&&endYear&&currentSeasonYear>endYear){deal.active=false;rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Завершился рекламный контракт',detail:`Соглашение с ${deal.brand} закончилось. Можно искать нового партнёра.`});}});
      const style=lifestyles[rp.lifestyle]||lifestyles.balanced;
      let income=Math.round(Number(rp.weeklyPassiveIncome)||0),outgo=style.weekly;
      rp.businesses.forEach(b=>{if(b.active!==false)income+=Number(b.weeklyIncome)||0;});
      rp.sponsors.forEach(b=>{if(b.active!==false)income+=Number(b.weeklyPayment)||0;});
      if(rp.hiredDriver)outgo+=Number(rp.driverWeeklyCost)||800;
      // Apply this week's income and fixed costs before checking scheduled instalments.
      rp.properties.forEach(x=>{if(x.mode==='rent')outgo+=Number(x.weeklyCost)||0;});
      rp.vehicles.filter(x=>x.mode==='rent').forEach(x=>{outgo+=Number(x.weeklyCost)||0;});
      rp.inventory.forEach(x=>{outgo+=Math.max(0,Number(x.upkeep)||0)*Math.max(1,Number(x.quantity)||1);});
      rp.cash+=income-outgo;rp.weeklyExpenses=outgo;rp.lastWeeklyIncome=income;
      // Fixed amortisation: interest is accrued weekly, instalments are due every four game weeks.
      rp.debts.forEach(d=>{
        if(!(Number(d.balance)>0))return;
        const rate=Math.max(0,Math.min(.02,Number(d.weeklyRate)||.0032));
        const debtNow=rp.debts.reduce((sum,item)=>sum+Math.max(0,Number(item.balance)||0),0);
        const interestRoom=Math.max(0,creditPolicy.hardCap-debtNow);
        const interest=Math.min(Math.max(1,Math.round(d.balance*rate)),interestRoom);
        d.balance+=interest;
        if(!d.nextPaymentWeek)d.nextPaymentWeek=week+4;
        if(week>=Number(d.nextPaymentWeek)){
          const due=Math.min(d.balance,Math.max(25,Number(d.installment)||Math.ceil(d.balance/Math.max(4,Number(d.termMonths)||24))));
          if(rp.cash>=due){rp.cash-=due;d.balance=Math.max(0,d.balance-due);d.missedPayments=0;d.lastPaymentWeek=week;d.lastPayment=due;}
          else{
            d.missedPayments=(Number(d.missedPayments)||0)+1;
            const penalty=Math.max(20,Math.round(due*.07));
            const penaltyRoom=Math.max(0,creditPolicy.hardCap-rp.debts.reduce((sum,item)=>sum+Math.max(0,Number(item.balance)||0),0));
            const penaltyAdded=Math.min(penalty,penaltyRoom);
            d.overdueAmount=(Number(d.overdueAmount)||0)+penaltyAdded;
            d.balance+=penaltyAdded;
          }
          d.nextPaymentWeek=week+4;
          if(d.balance<=0){d.balance=0;const collection=rp.collections.find(c=>c.debtId===d.id&&c.status==='Активно');if(collection){collection.status='Закрыто';collection.closedWeek=week;}}
        }
        if(Number(d.missedPayments)>=2&&!rp.collections.some(c=>c.debtId===d.id&&c.status==='Активно')){
          const collection={id:uid('collection'),debtId:d.id,agency:pick(collectionAgencies),balance:Number(d.balance)||0,arrears:Number(d.overdueAmount)||0,status:'Активно',startedWeek:week,lastContactWeek:week,contacts:1};
          rp.collections.push(collection);rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Дело передано коллекторам',detail:`${collection.agency} требует погасить просроченный долг ${d.name}.`});
          if(window.FO_ENGINE?.addNews)window.FO_ENGINE.addNews(world,'player',`${player.name} столкнулся с просрочкой по кредиту`,'Кредитор передал задолженность специализированному агентству по взысканию.',{playerId:player.id,type:'debt-collection'});
        }
      });
      rp.collections.filter(c=>c.status==='Активно').forEach(c=>{
        c.balance=Number(rp.debts.find(d=>d.id===c.debtId)?.balance)||0;
        if(week-Number(c.lastContactWeek||0)>=4){c.lastContactWeek=week;c.contacts=(Number(c.contacts)||0)+1;rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Контакт коллекторского агентства',detail:`${c.agency} повторно связалось с игроком по поводу задолженности.`});player.morale=Math.max(10,(Number(player.morale)||65)-.5);}
      });
      // Film productions occupy real calendar weeks and compete with football workload.
      const project=rp.filmProject;
      if(!project&&Number(rp.filmCooldownRemaining)>0)rp.filmCooldownRemaining=Math.max(0,Number(rp.filmCooldownRemaining)-1);
      if(project&&project.status==='in-production'&&project.lastUpdatedKey!==`${world.season}:${week}`){
        project.lastUpdatedKey=`${world.season}:${week}`;
        if(player.isInPrison){
          project.status='cancelled';project.outcome='Проект прекращён из-за заключения';
          const penalty=Math.min(rp.cash,Math.max(0,Number(project.cancelPenalty)||0));rp.cash-=penalty;
          rp.filmHistory.unshift({...project,completedSeason:world.season,completedWeek:week,paid:0,outcome:project.outcome});
          rp.filmProject=null;rp.filmCooldownRemaining=8;
          rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Съёмки сорваны',detail:`Проект «${project.title}» расторгнут из-за невозможности участвовать в съёмках. Удержано ${penalty}.`});
          if(window.FO_ENGINE?.addNews)window.FO_ENGINE.addNews(world,'player',`${player.name} выбыл из кинопроекта`,`Съёмки фильма «${project.title}» прекращены.`,{playerId:player.id,type:'film-project'});
        }else if(player.injury){
          project.pausedWeeks=(Number(project.pausedWeeks)||0)+1;
          if(project.pausedWeeks===1)rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Съёмки приостановлены',detail:`Производство фильма «${project.title}» поставлено на паузу до восстановления игрока.`});
        }else{
          project.weeksCompleted=(Number(project.weeksCompleted)||0)+1;
          project.weeksRemaining=Math.max(0,(Number(project.weeksRemaining)||1)-1);
          const role=filmRoles[project.roleKey]||filmRoles.cameo;
          player.fatigue=Math.min(100,(Number(player.fatigue)||0)+role.weeklyFatigue);
          player.form=Math.max(20,(Number(player.form)||65)-role.weeklyFormLoss);
          if(project.weeksCompleted%4===0&&project.roleKey!=='cameo'){
            rp.clubRelations=Math.max(0,(Number(rp.clubRelations)||65)-1);
            rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Нагрузка из-за съёмок',detail:'Плотный график кинопроекта мешает полноценному восстановлению и подготовке к матчам.'});
          }
          if(project.weeksRemaining<=0){
            const quality=(Number(player.rating)||55)*.38+(Number(player.form)||65)*.25+(100-(Number(player.fatigue)||0))*.18+(Number(rp.fanRelations)||65)*.10+(player.characterTraits?.includes('Харизматичный')?3:0);
            const successChance=Math.max(.28,Math.min(.9,.45+(quality-62)*.012));
            const success=Math.random()<successChance;
            const paid=Math.round((Number(project.totalFee)||0)*(success?1.12:.48));
            rp.cash+=paid;rp.actingReputation=Math.max(0,Math.min(100,(Number(rp.actingReputation)||0)+(success?5:-2)));
            if(success){player.morale=Math.min(100,(Number(player.morale)||65)+3);rp.fanRelations=Math.min(100,(Number(rp.fanRelations)||65)+2);}
            else{player.morale=Math.max(0,(Number(player.morale)||65)-3);}
            const outcome=success?'Успешная премьера':'Сдержанная реакция критиков';
            const finished={...project,status:'completed',outcome,success,paid,completedSeason:world.season,completedWeek:week};
            rp.filmHistory.unshift(finished);rp.filmHistory=rp.filmHistory.slice(0,20);rp.mediaHistory.unshift({outlet:'Киноиндустрия',title:`${project.title} · ${project.roleLabel}`,sentiment:outcome,season:world.season});
            rp.filmProject=null;rp.filmCooldownRemaining=4;
            rp.activities.unshift({id:uid('act'),week,season:world.season,title:'Завершены съёмки фильма',detail:`${project.title}: ${outcome}. Гонорар ${paid}.`});
            if(window.FO_ENGINE?.addNews)window.FO_ENGINE.addNews(world,'media',success?`${player.name} успешно дебютировал в кино`:`Премьера фильма с участием ${player.name} получила смешанные отзывы`,`${project.title}. Роль: ${project.roleLabel.toLowerCase()}. ${outcome}. Гонорар футболиста — ${paid}.`,{playerId:player.id,type:'film-project'});
          }
        }
      }
      if(player.isInPrison){player.morale=Math.max(5,(Number(player.morale)||65)-.9);rp.clubRelations=Math.max(0,(Number(rp.clubRelations)||65)-.2);}
      if(rp.habits.includes('Алкоголь')||rp.habits.includes('Ночные тусовки')){player.fatigue=Math.min(100,(Number(player.fatigue)||0)+2);player.morale=Math.max(20,(Number(player.morale)||65)-.2);}
      if(rp.habits.includes('Рекреационные наркотики')){player.form=Math.max(25,(Number(player.form)||65)-.25);player.morale=Math.max(15,(Number(player.morale)||65)-.15);}
      rp.addictions.forEach(addiction=>{if(rp.habits.includes(addiction.habit)){addiction.severity=Math.min(5,(Number(addiction.severity)||1)+.015);if(addiction.severity>=2&&Number(world.calendarWeek||0)%4===0){player.morale=Math.max(10,(Number(player.morale)||65)-.35);player.fatigue=Math.min(100,(Number(player.fatigue)||0)+.35);}}else addiction.severity=Math.max(0,(Number(addiction.severity)||1)-.08);});
      const closeFamily=player.family.parents.length+player.family.siblings.length+(player.family.otherRelatives||[]).length;if(closeFamily)player.morale=Math.min(100,(Number(player.morale)||65)+Math.min(.12,closeFamily*.025));
      if(rp.habits.includes('Восстановление и сон'))player.fatigue=Math.max(0,(Number(player.fatigue)||0)-3);
      if(player.recoveryAttitude==='strict')player.fatigue=Math.max(0,(Number(player.fatigue)||0)-1.4);
      if(player.recoveryAttitude==='poor')player.fatigue=Math.min(100,(Number(player.fatigue)||0)+1.2);
      Object.entries(rp.languageProgress).forEach(([language,progress])=>{
        if(progress?.training){progress.xp=Math.min(100,Number(progress.xp||0)+2);progress.level=Math.max(1,Math.min(5,Math.floor(progress.xp/20)+1));
          const existing=player.languages.find(x=>x.name===language);if(existing)existing.level=progress.level;else player.languages.push({name:language,level:progress.level});
        }
      });
      if(rp.licenseTraining){rp.licenseTraining.weeks=(Number(rp.licenseTraining.weeks)||0)+1;if(rp.licenseTraining.weeks>=Number(rp.licenseTraining.required||6)){rp.drivingLicense=true;rp.licenseTraining=null;rp.activities.unshift({id:uid('act'),week:Number(world.calendarWeek)||0,season:world.season,title:'Получены водительские права',detail:'Игрок прошёл обучение и успешно сдал экзамен.'});}}
      if(rp.residenceCountry){rp.residenceWeeks=rp.residenceWeeks||{};rp.residenceWeeks[rp.residenceCountry]=(Number(rp.residenceWeeks[rp.residenceCountry])||0)+1;}
      (rp.nationalityCases||[]).forEach(c=>{
        if(c.status!=='В процессе')return;
        const rel=relativeCountry(player,c.country),countryWeeks=Number(rp.residenceWeeks?.[c.country])||0;
        const requiredLanguage=countryLanguage(c.country),known=player.languages.some(x=>x.name===requiredLanguage&&Number(x.level)>=2);
        const elapsed=Number(c.elapsedWeeks)||0,completed=(c.basis==='residence'?countryWeeks>=260:elapsed>=52)&&known;if(rel||completed){player.nationality=c.country;c.status='Одобрено';c.progress=100;c.weeksLeft=0;}
        else {const needed=c.basis==='residence'?260:52;c.progress=Math.min(99,Math.round((c.basis==='residence'?countryWeeks:(Number(c.elapsedWeeks)||0))/needed*100));c.weeksLeft=Math.max(0,needed-(c.basis==='residence'?countryWeeks:(Number(c.elapsedWeeks)||0)));c.elapsedWeeks=(Number(c.elapsedWeeks)||0)+1;}
      });
      rp.children.forEach(c=>{
        c.ageWeeks=(Number(c.ageWeeks)||0)+1;if(c.ageWeeks%52===0)c.age=Math.floor(c.ageWeeks/52);const familyChild=player.family.children.find(x=>x.id===c.id);if(familyChild){familyChild.age=c.age;familyChild.ageWeeks=c.ageWeeks;familyChild.school=c.school;familyChild.generatedPlayerId=c.generatedPlayerId;}
        if(c.futureFootballer&&c.age>=16&&!c.generatedPlayerId&&Math.random()<Math.min(.8,.25+(Number(c.footballInterest)||40)/150)){
          const engine=window.FO_ENGINE;if(engine?.createPlayer){const childPlayer=engine.createPlayer({name:c.name,age:16,nationality:c.nationality||player.nationality,position:pick(['ЦП','АПЗ','ЛВ','ПВ','ФРВ','ЦЗ']),clubName:'Молодёжка / свободный агент',rating:Math.max(42,Math.min(72,Number(c.potential)||54)),source:'rp-family-child',isYouth:true});childPlayer.parentPlayerId=player.id;childPlayer.familyOrigin='Сын / дочь футболиста';world.players.push(childPlayer);c.generatedPlayerId=childPlayer.id;c.futureFootballer=false;rp.activities.unshift({id:uid('act'),week:Number(world.calendarWeek)||0,season:world.season,title:'Ребёнок начал футбольную карьеру',detail:`${c.name} зарегистрирован(а) как молодой футболист.`});}
        }
      });
      if(rp.playingPosition&&rp.nativePosition&&rp.playingPosition!==rp.nativePosition){rp.positionFamiliarity[rp.playingPosition]=Math.min(100,(Number(rp.positionFamiliarity[rp.playingPosition])||10)+1);}
      if(rp.training?.active){const weak=rp.training.leftFoot<rp.training.rightFoot?'leftFoot':'rightFoot';rp.training[weak]=Math.min(100,(Number(rp.training[weak])||15)+1);}
      const club=(world.clubs||[]).find(c=>c.id===player.clubId),required=countryLanguage(club?.country);
      if(club&&required&&Number(world.calendarWeek||0)<=12){const known=player.languages.some(x=>x.name===required&&Number(x.level)>=2);if(!known&&Number(world.calendarWeek||0)%4===0&&Math.random()<.18){player.morale=Math.max(15,(Number(player.morale)||65)-2);player.form=Math.max(20,(Number(player.form)||65)-1);rp.lastLanguageDifficulty={club:club.name,language:required,week:world.calendarWeek};}}
      if(rp.friends.length)player.morale=Math.min(100,(Number(player.morale)||65)+.04*rp.friends.length);if(rp.cash<0)player.morale=Math.max(15,(Number(player.morale)||65)-.2);
    });
  }
  window.FO_RP={characterTraits,kitBrands,commercialBrands,mediaBrands,languages,lifestyles,properties,vehicles,marketplace,goalCelebrations,creditPolicy,filmRoles,filmTitles,collectionAgencies,creditLimit,debtSummary,debtCapacity,goalCelebrationText,habitOptions,activityOptions,topics,uid,rand,pick,avatar,makeRelative,generateFamily,seed,analyzeBiography,ensure,relativeCountry,countryLanguage,weeklyUpdate};
})();
