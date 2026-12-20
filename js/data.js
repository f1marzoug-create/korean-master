/* KOREAN MASTER — curriculum data.
   Sources (checked Dec 19, 2026):
   - Hangul letter names + Revised Romanization: en.wikipedia.org/wiki/Hangul, en.wikipedia.org/wiki/Revised_Romanization_of_Korean
   - Numbers (native / Sino-Korean): en.wikipedia.org/wiki/Korean_numerals
   Vocabulary is standard beginner Korean; every entry checked for correct spelling and Arabic meaning.
*/
window.N = function(a,b){ return '<span dir="ltr">'+a+' / '+b+'</span>'; };
window.KM_DATA = (function () {
  const consonants = [
    {ch:'ㄱ', name:'기역', rr:'giyeok', sound:'g / k', ar:'ك (بين الكاف والجيم المصرية)', tip:'زي الكاف فـ«كتاب»'},
    {ch:'ㄴ', name:'니은', rr:'nieun', sound:'n', ar:'ن', tip:'زي النون فـ«نور»'},
    {ch:'ㄷ', name:'디귿', rr:'digeut', sound:'d / t', ar:'د', tip:'زي الدال فـ«دار»'},
    {ch:'ㄹ', name:'리을', rr:'rieul', sound:'r / l', ar:'ر / ل', tip:'بين الراء واللام، كترقيق اللام'},
    {ch:'ㅁ', name:'미음', rr:'mieum', sound:'m', ar:'م', tip:'زي الميم فـ«ماء»'},
    {ch:'ㅂ', name:'비읍', rr:'bieup', sound:'b / p', ar:'ب', tip:'زي الباء فـ«باب»'},
    {ch:'ㅅ', name:'시옷', rr:'siot', sound:'s', ar:'س', tip:'زي السين فـ«سلام»'},
    {ch:'ㅇ', name:'이응', rr:'ieung', sound:'— / ng', ar:'همزة بلا نطق فـالبداية، «نغ» فـالنهاية', tip:'فـالبداية ما عندو صوت'},
    {ch:'ㅈ', name:'지읒', rr:'jieut', sound:'j', ar:'ج', tip:'زي الجيم فـ«جميل»'},
    {ch:'ㅊ', name:'치읓', rr:'chieut', sound:'ch', ar:'تش', tip:'زي «تش»'},
    {ch:'ㅋ', name:'키읔', rr:'kieuk', sound:'k', ar:'ك مهموسة', tip:'كاف مع نفس'},
    {ch:'ㅌ', name:'티읕', rr:'tieut', sound:'t', ar:'ت', tip:'تاء مع نفس'},
    {ch:'ㅍ', name:'피읖', rr:'pieup', sound:'p', ar:'پ / ب مهموسة', tip:'باء مع نفس'},
    {ch:'ㅎ', name:'히읗', rr:'hieut', sound:'h', ar:'ه', tip:'زي الهاء فـ«هوا»'}
  ];
  const tense = [
    {ch:'ㄲ', name:'쌍기역', rr:'ssanggiyeok', sound:'kk', ar:'ك مشددة', tip:'ㄱ مضاعفة'},
    {ch:'ㄸ', name:'쌍디귿', rr:'ssangdigeut', sound:'tt', ar:'د/ت مشددة', tip:'ㄷ مضاعفة'},
    {ch:'ㅃ', name:'쌍비읍', rr:'ssangbieup', sound:'pp', ar:'ب مشددة', tip:'ㅂ مضاعفة'},
    {ch:'ㅆ', name:'쌍시옷', rr:'ssangsiot', sound:'ss', ar:'س مشددة', tip:'ㅅ مضاعفة'},
    {ch:'ㅉ', name:'쌍지읒', rr:'ssangjieut', sound:'jj', ar:'ج مشددة', tip:'ㅈ مضاعفة'}
  ];
  const vowels = [
    {ch:'ㅏ', rr:'a', ar:'ا / فتحة', tip:'زي الألف فـ«باب»'},
    {ch:'ㅑ', rr:'ya', ar:'يا', tip:'ياء + ألف'},
    {ch:'ㅓ', rr:'eo', ar:'أو مفتوحة (بين الفتحة والضمة)', tip:'ماشي «أو» ديال «نور»، هي أقرب للفتحة'},
    {ch:'ㅕ', rr:'yeo', ar:'يو مفتوحة', tip:'ياء + ㅓ'},
    {ch:'ㅗ', rr:'o', ar:'و (ضمة)', tip:'زي الواو فـ«نور»'},
    {ch:'ㅛ', rr:'yo', ar:'يو', tip:'ياء + و'},
    {ch:'ㅜ', rr:'u', ar:'و طويلة', tip:'زي الواو فـ«تونس»'},
    {ch:'ㅠ', rr:'yu', ar:'يو طويلة', tip:'ياء + و'},
    {ch:'ㅡ', rr:'eu', ar:'إِ مع ضم الشفتين', tip:'ما كاينش صوت بحالها فالعربية'},
    {ch:'ㅣ', rr:'i', ar:'ي', tip:'زي الياء فـ«فين»'},
    {ch:'ㅐ', rr:'ae', ar:'إيه مفتوحة', tip:'قريبة من الفتحة'},
    {ch:'ㅔ', rr:'e', ar:'إيه', tip:'قريبة من ㅐ فالنطق الحديث'}
  ];
  const compoundVowels = [
    {ch:'ㅘ', rr:'wa', ar:'وا'}, {ch:'ㅙ', rr:'wae', ar:'ويه'},
    {ch:'ㅚ', rr:'oe', ar:'ويه'}, {ch:'ㅝ', rr:'wo', ar:'وو'},
    {ch:'ㅞ', rr:'we', ar:'ويه'}, {ch:'ㅟ', rr:'wi', ar:'وي'},
    {ch:'ㅢ', rr:'ui', ar:'إي + و'}
  ];

  const vocab = {
    colors: [
      {ko:'빨간색', rr:'ppalgansaek', ar:'أحمر', emoji:'🟥'},
      {ko:'파란색', rr:'paransaek', ar:'أزرق', emoji:'🟦'},
      {ko:'노란색', rr:'noransaek', ar:'أصفر', emoji:'🟨'},
      {ko:'초록색', rr:'choroksaek', ar:'أخضر', emoji:'🟩'},
      {ko:'검은색', rr:'geomeunsaek', ar:'أسود', emoji:'⬛'},
      {ko:'하얀색', rr:'hayansaek', ar:'أبيض', emoji:'⬜'}
    ],
    animals: [
      {ko:'고양이', rr:'goyangi', ar:'قطة', emoji:'🐱'},
      {ko:'개', rr:'gae', ar:'كلب', emoji:'🐶'},
      {ko:'새', rr:'sae', ar:'طائر', emoji:'🐦'},
      {ko:'물고기', rr:'mulgogi', ar:'سمكة', emoji:'🐟'},
      {ko:'코끼리', rr:'kokkiri', ar:'فيل', emoji:'🐘'},
      {ko:'토끼', rr:'tokki', ar:'أرنب', emoji:'🐰'}
    ],
    numbersNative: [
      {ko:'하나', rr:'hana', ar:'واحد', emoji:'1️⃣'},
      {ko:'둘', rr:'dul', ar:'اثنان', emoji:'2️⃣'},
      {ko:'셋', rr:'set', ar:'ثلاثة', emoji:'3️⃣'},
      {ko:'넷', rr:'net', ar:'أربعة', emoji:'4️⃣'},
      {ko:'다섯', rr:'daseot', ar:'خمسة', emoji:'5️⃣'},
      {ko:'여섯', rr:'yeoseot', ar:'ستة', emoji:'6️⃣'}
    ],
    numbersSino: [
      {ko:'일', rr:'il', ar:'واحد', emoji:'1️⃣'},
      {ko:'이', rr:'i', ar:'اثنان', emoji:'2️⃣'},
      {ko:'삼', rr:'sam', ar:'ثلاثة', emoji:'3️⃣'},
      {ko:'사', rr:'sa', ar:'أربعة', emoji:'4️⃣'},
      {ko:'오', rr:'o', ar:'خمسة', emoji:'5️⃣'},
      {ko:'육', rr:'yuk', ar:'ستة', emoji:'6️⃣'}
    ],
    greetings: [
      {ko:'안녕하세요', rr:'annyeonghaseyo', ar:'مرحبا', emoji:'👋'},
      {ko:'감사합니다', rr:'gamsahamnida', ar:'شكرا', emoji:'🙏'},
      {ko:'네', rr:'ne', ar:'نعم', emoji:'✅'},
      {ko:'아니요', rr:'aniyo', ar:'لا', emoji:'❌'},
      {ko:'안녕히 계세요', rr:'annyeonghi gyeseyo', ar:'بسلامة (للمغادر)', emoji:'🚪'},
      {ko:'죄송합니다', rr:'joesonghamnida', ar:'آسف', emoji:'😔'}
    ],
    family: [
      {ko:'어머니', rr:'eomeoni', ar:'أم', emoji:'👩'},
      {ko:'아버지', rr:'abeoji', ar:'أب', emoji:'👨'},
      {ko:'언니', rr:'eonni', ar:'أخت كبرى (لأنثى)', emoji:'👧'},
      {ko:'오빠', rr:'oppa', ar:'أخ كبير (لأنثى)', emoji:'👦'},
      {ko:'가족', rr:'gajok', ar:'عائلة', emoji:'👨‍👩‍👧'},
      {ko:'아이', rr:'ai', ar:'طفل', emoji:'🧒'}
    ],
    food: [
      {ko:'물', rr:'mul', ar:'ماء', emoji:'💧'},
      {ko:'밥', rr:'bap', ar:'أرز / أكل', emoji:'🍚'},
      {ko:'김치', rr:'gimchi', ar:'كيمتشي', emoji:'🥬'},
      {ko:'커피', rr:'keopi', ar:'قهوة', emoji:'☕'},
      {ko:'빵', rr:'ppang', ar:'خبز', emoji:'🍞'},
      {ko:'사과', rr:'sagwa', ar:'تفاحة', emoji:'🍎'}
    ],
    travel: [
      {ko:'공항', rr:'gonghang', ar:'مطار', emoji:'✈️'},
      {ko:'지하철', rr:'jihacheol', ar:'مترو', emoji:'🚇'},
      {ko:'버스', rr:'beoseu', ar:'حافلة', emoji:'🚌'},
      {ko:'화장실', rr:'hwajangsil', ar:'حمام', emoji:'🚻'},
      {ko:'호텔', rr:'hotel', ar:'فندق', emoji:'🏨'},
      {ko:'표', rr:'pyo', ar:'تذكرة', emoji:'🎫'}
    ],
    daily: [
      {ko:'집', rr:'jip', ar:'بيت', emoji:'🏠'},
      {ko:'학교', rr:'hakgyo', ar:'مدرسة', emoji:'🏫'},
      {ko:'친구', rr:'chingu', ar:'صديق', emoji:'🧑‍🤝‍🧑'},
      {ko:'물', rr:'mul', ar:'ماء', emoji:'💧'},
      {ko:'시간', rr:'sigan', ar:'وقت', emoji:'⏰'},
      {ko:'오늘', rr:'oneul', ar:'اليوم', emoji:'📅'}
    ]
  };

  const lessons = [
    {
      id:'l1', title:'التحيات والتعارف', icon:'👋', level:'A0',
      paths:['kids7','teens','adults','seniors'],
      goal:'تقدر تسلم وتقدم راسك بالكورية.',
      vocab:['greetings'],
      sentences:[
        {ko:'안녕하세요!', rr:'annyeonghaseyo!', ar:'مرحبا!'},
        {ko:'저는 학생이에요.', rr:'jeoneun haksaeng-ieyo.', ar:'أنا طالب.'},
        {ko:'이름이 뭐예요?', rr:'ireumi mwoyeyo?', ar:'شنو اسمك؟'},
        {ko:'만나서 반갑습니다.', rr:'mannaseo bangapseumnida.', ar:'متشرف بمعرفتك.'}
      ],
      grammar:['joneun','imnida'],
      exercise:{type:'order', prompt:'رتب: «أنا طالب.»', answer:['저는','학생이에요'], extra:['물']},
      quiz:[
        {q:'كيفاش كتقول «مرحبا»؟', options:['안녕하세요','감사합니다','아니요'], a:0},
        {q:'«감사합니다» كتعني؟', options:['آسف','شكرا','بسلامة'], a:1},
        {q:'«네» كتعني؟', options:['نعم','لا','ربما'], a:0},
        {q:'«이름» كتعني؟', options:['اسم','بيت','وقت'], a:0}
      ]
    },
    {
      id:'l2', title:'الأرقام والألوان', icon:'🔢', level:'A0',
      paths:['kids3','kids7','teens','adults','seniors'],
      goal:'تعرف الأرقام الكورية والألوان.',
      vocab:['numbersNative','numbersSino','colors'],
      sentences:[
        {ko:'하나, 둘, 셋', rr:'hana, dul, set', ar:'واحد، اثنان، ثلاثة'},
        {ko:'이거 빨간색이에요.', rr:'igeo ppalgansaek-ieyo.', ar:'هادا أحمر.'},
        {ko:'물 하나 주세요.', rr:'mul hana juseyo.', ar:'عطيني ماء واحد.'}
      ],
      grammar:['numbers'],
      exercise:{type:'order', prompt:'رتب: «هادا أحمر.»', answer:['이거','빨간색이에요'], extra:['하나']},
      quiz:[
        {q:'«둘» هو رقم؟', options:['1','2','3'], a:1},
        {q:'«파란색» هو؟', options:['أحمر','أزرق','أصفر'], a:1},
        {q:'الأرقام الكورية الأصلية كتبدا بـ؟', options:['하나','일','이'], a:0},
        {q:'«셋» هو رقم؟', options:['3','5','6'], a:0}
      ]
    },
    {
      id:'l3', title:'الأسرة والحياة اليومية', icon:'👨‍👩‍👧', level:'A1',
      paths:['kids7','teens','adults','seniors'],
      goal:'تحكي على العائلة والنهار.',
      vocab:['family','daily'],
      sentences:[
        {ko:'우리 가족이에요.', rr:'uri gajok-ieyo.', ar:'هادي عائلتنا.'},
        {ko:'어머니는 집에 있어요.', rr:'eomeonineun jibe isseoyo.', ar:'أمي فالدار.'},
        {ko:'오늘 학교에 가요.', rr:'oneul hakgyoe gayo.', ar:'اليوم كنمشي للمدرسة.'}
      ],
      grammar:['e','isseoyo'],
      exercise:{type:'order', prompt:'رتب: «أمي فالدار.»', answer:['어머니는','집에','있어요'], extra:['학교']},
      quiz:[
        {q:'«아버지» كتعني؟', options:['أب','أخ','جد'], a:0},
        {q:'«집» كتعني؟', options:['مدرسة','بيت','سوق'], a:1},
        {q:'«오늘» كتعني؟', options:['أمس','غدا','اليوم'], a:2},
        {q:'أشمن جملة فيها «فـ» (مكان)؟', options:['집에','집을','집은'], a:0}
      ]
    },
    {
      id:'l4', title:'الطعام والتسوق', icon:'🍚', level:'A1',
      paths:['teens','adults','seniors'],
      goal:'تطلب ماكلة وتسول على الثمن.',
      vocab:['food'],
      sentences:[
        {ko:'물 주세요.', rr:'mul juseyo.', ar:'عطيني الماء.'},
        {ko:'이거 얼마예요?', rr:'igeo eolmayeyo?', ar:'بشحال هادا؟'},
        {ko:'김치 맛있어요.', rr:'gimchi masisseoyo.', ar:'الكيمتشي بنين.'}
      ],
      grammar:['juseyo','eolmayeyo'],
      exercise:{type:'order', prompt:'رتب: «عطيني الماء.»', answer:['물','주세요'], extra:['밥']},
      quiz:[
        {q:'«얼마예요?» كتسول على؟', options:['الثمن','الوقت','الاسم'], a:0},
        {q:'«밥» كتعني؟', options:['خبز','أرز','ماء'], a:1},
        {q:'«맛있어요» كتعني؟', options:['بنين','حار','بارد'], a:0},
        {q:'«주세요» كتعني؟', options:['عطيني','خود','سير'], a:0}
      ]
    },
    {
      id:'l5', title:'السفر والمواصلات', icon:'✈️', level:'A1',
      paths:['teens','adults'],
      goal:'تلقى طريقك فكوريا.',
      vocab:['travel'],
      sentences:[
        {ko:'화장실 어디예요?', rr:'hwajangsil eodiyeyo?', ar:'فين الحمام؟'},
        {ko:'지하철역이 어디예요?', rr:'jihacheollyeogi eodiyeyo?', ar:'فين محطة المترو؟'},
        {ko:'공항까지 가주세요.', rr:'gonghangkkaji gajuseyo.', ar:'ديّني حتى للمطار.'}
      ],
      grammar:['eodiyeyo','kkaji'],
      exercise:{type:'order', prompt:'رتب: «فين الحمام؟»', answer:['화장실','어디예요'], extra:['공항']},
      quiz:[
        {q:'«어디예요?» كتعني؟', options:['فين','شنو','شحال'], a:0},
        {q:'«지하철» هو؟', options:['حافلة','مترو','طاكسي'], a:1},
        {q:'«공항» كتعني؟', options:['محطة','مطار','فندق'], a:1},
        {q:'«-까지» كتعني؟', options:['حتى / إلى','من','فـ'], a:0}
      ]
    },
    {
      id:'l6', title:'القواعد الأساسية: 은/는 و 이/가', icon:'🧩', level:'A1',
      paths:['teens','adults'],
      goal:'تفهم الفرق بين «الموضوع» و«الفاعل».',
      vocab:['daily'],
      sentences:[
        {ko:'저는 모로코 사람이에요.', rr:'jeoneun moroko saram-ieyo.', ar:'أنا مغربي.'},
        {ko:'이게 뭐예요?', rr:'ige mwoyeyo?', ar:'شنو هادا؟'},
        {ko:'친구가 와요.', rr:'chinguga wayo.', ar:'صاحبي كيجي.'}
      ],
      grammar:['eunneun','iga'],
      exercise:{type:'order', prompt:'رتب: «أنا مغربي.»', answer:['저는','모로코','사람이에요'], extra:['물']},
      quiz:[
        {q:'منين كتحط «은»؟', options:['من بعد حرف ساكن','من بعد حرف متحرك','فآخر الجملة'], a:0},
        {q:'«는» كتحط من بعد؟', options:['حرف متحرك','حرف ساكن','رقم'], a:0},
        {q:'«이/가» كتحدد؟', options:['الفاعل','المفعول','الزمان'], a:0},
        {q:'«저는 학생이에요» معناها؟', options:['أنا طالب','هو طالب','أنت طالب'], a:0}
      ]
    }
  ];

  const grammar = {
    joneun:{title:'저는 ... 이에요', body:'«저» = أنا (بالتواضع). «는» كتلحق الاسم كموضوع الجملة. «이에요» كتجيب معنى «هو/هي» فالحاضر. من بعد حرف ساكن كتقول «이에요»، ومن بعد حرف متحرك «예요».', ex:[{ko:'저는 학생이에요.', ar:'أنا طالب.'},{ko:'저는 미나예요.', ar:'أنا مينا.'}]},
    imnida:{title:'-입니다 (رسمي)', body:'«입니다» هي الصيغة الرسمية ديال «هو/هي». كتبان فالعرض والتعريف الرسمي. النفي ديالها «아닙니다».', ex:[{ko:'저는 학생입니다.', ar:'أنا طالب (رسمي).'},{ko:'학생이 아닙니다.', ar:'ماشي طالب.'}]},
    numbers:{title:'الأرقام: جوج أنظمة', body:'كاين الأرقام الكورية الأصلية (하나، 둘، 셋...) للعد ديال الأشياء والعمر، والأرقام الصينية-الكورية (일، 이، 삼...) للتواريخ والفلوس والدقايق. غالبا كيتستعملو الجوج فجملة واحدة.', ex:[{ko:'물 하나 주세요.', ar:'عطيني ماء واحد.'},{ko:'삼천 원이에요.', ar:'ثلاثة آلاف وون.'}]},
    e:{title:'-에 (فـ / إلى)', body:'«에» كتلحق اسم المكان: كتعني «فـ» ولا «إلى». «에서» كتعني «من» ولا «فـ» مع فعل كيوقع فالمكان.', ex:[{ko:'집에 있어요.', ar:'أنا فالدار.'},{ko:'학교에서 공부해요.', ar:'كنقرا فالمدرسة.'}]},
    isseoyo:{title:'있어요 / 없어요', body:'«있어요» = كاين / عندي. «없어요» = ماكاينش / ماعنديش. كيتستعملو للمكان وللملكية.', ex:[{ko:'물이 있어요.', ar:'كاين الماء.'},{ko:'시간이 없어요.', ar:'ما عنديش الوقت.'}]},
    juseyo:{title:'-주세요', body:'«주세요» كتعني «عطيني / دار لي». كتحطها من بعد الاسم باش تطلب حاجة بأدب.', ex:[{ko:'커피 주세요.', ar:'عطيني قهوة.'}]},
    eolmayeyo:{title:'얼마예요?', body:'«얼마» = شحال. «얼마예요?» هي السؤال على الثمن. «이거» = هادا.', ex:[{ko:'이거 얼마예요?', ar:'بشحال هادا؟'}]},
    eodiyeyo:{title:'어디예요?', body:'«어디» = فين. «어디예요?» = فين هو؟ كتحط اسم المكان قبلها.', ex:[{ko:'화장실 어디예요?', ar:'فين الحمام؟'}]},
    kkaji:{title:'-까지', body:'«까지» كتعني «حتى» ولا «إلى غاية». «부터» كتعني «من».', ex:[{ko:'서울까지 가요.', ar:'كنمشي حتى سيول.'}]},
    eunneun:{title:'은 / 는', body:'«은» من بعد حرف ساكن، «는» من بعد حرف متحرك. كتعلم على موضوع الجملة، وكتبان فالمقارنة والتبديل.', ex:[{ko:'저는 모로코 사람이에요.', ar:'أنا مغربي.'},{ko:'물은 있어요.', ar:'الماء كاين (أما حاجة أخرى لا).'}]},
    iga:{title:'이 / 가', body:'«이» من بعد حرف ساكن، «가» من بعد حرف متحرك. كتعلم على الفاعل، وغالبا كتجاوب على سؤال «شكون؟».', ex:[{ko:'친구가 와요.', ar:'صاحبي كيجي.'},{ko:'이게 뭐예요?', ar:'شنو هادا؟'}]}
  };

  const paths = [
    {id:'kids3', title:'الأطفال ⁦3–6⁩', icon:'🧸', color:'#ffb703',
     desc:'كلمات بالصور والأصوات، ألعاب قصيرة، بلا قراية ولا كتابة.',
     bullets:['كلمات بالصور والصوت','ألوان وحيوانات وأرقام','ألعاب وأناشيد','جلسات 5–10 دقايق'],
     mode:'kids', levels:['P1']},
    {id:'kids7', title:'الأطفال ⁦7–12⁩', icon:'🎒', color:'#4cc9f0',
     desc:'الأبجدية الكورية، مفردات، قراية وكتابة تدريجية، قصص وألعاب.',
     bullets:['الأبجدية (هانغول)','مفردات أساسية','قراية وكتابة','ألعاب ومسابقات'],
     mode:'kids', levels:['A0']},
    {id:'teens', title:'اليافعين ⁦13–17⁩', icon:'🎧', color:'#b5179e',
     desc:'قواعد، محادثات يومية، استماع وقراية، تحديات.',
     bullets:['قواعد اللغة','محادثات يومية','استماع وقراية','اختبارات تفاعلية'],
     mode:'adults', levels:['A0','A1']},
    {id:'adults', title:'الشباب والبالغين ⁦18–59⁩', icon:'💼', color:'#3a86ff',
     desc:'من الصفر، محادثة واقعية، دراسة وعمل وسفر، تحضير TOPIK.',
     bullets:['من الصفر','محادثة واقعية','قواعد متقدمة','تحضير TOPIK'],
     mode:'adults', levels:['A0','A1','A2']},
    {id:'seniors', title:'كبار السن ⁦60+⁩', icon:'🌿', color:'#2a9d8f',
     desc:'واجهة مبسطة، خط كبير، صوت بطيء، تكرار بلا ضغط.',
     bullets:['خط كبير وأزرار واضحة','صوت بطيء','تكرار الدروس','تمارين الذاكرة'],
     mode:'seniors', levels:['A0','A1']}
  ];

  const placement = [
    {id:'age', q:'شحال عندك من عام؟', options:[
      {t:'3 – 6 سنين', v:'kids3'},{t:'7 – 12 سنة', v:'kids7'},
      {t:'13 – 17 سنة', v:'teens'},{t:'18 – 59 سنة', v:'adults'},{t:'60 سنة ولا أكثر', v:'seniors'}]},
    {id:'hangul', q:'واش كتعرف الحروف الكورية (هانغول)؟', options:[
      {t:'لا، ما نعرف والو', v:0},{t:'شوية، كنعرف بعض الحروف', v:1},{t:'إيه، كنعرف نقرا', v:2}]},
    {id:'prior', q:'واش عندك شي معرفة سابقة بالكورية؟', options:[
      {t:'لا، بديت من الصفر', v:0},{t:'كنعرف كلمات بسيطة', v:1},{t:'قريت شي درس ولا جوج', v:2}]},
    {id:'goal', q:'علاش بغيت تتعلم الكورية؟', options:[
      {t:'للمتعة والثقافة', v:'fun'},{t:'للدراسة', v:'study'},
      {t:'للعمل', v:'work'},{t:'للسفر', v:'travel'},{t:'لاختبار TOPIK', v:'topik'}]}
  ];

  return {consonants, tense, vowels, compoundVowels, vocab, lessons, grammar, paths, placement,
    sources:[
      {t:'Hangul — أسماء الحروف والرومنة', u:'https://en.wikipedia.org/wiki/Hangul'},
      {t:'Revised Romanization of Korean', u:'https://en.wikipedia.org/wiki/Revised_Romanization_of_Korean'},
      {t:'Korean numerals — الأرقام الأصلية والصينية-الكورية', u:'https://en.wikipedia.org/wiki/Korean_numerals'}
    ]};
})();
