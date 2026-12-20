/* KOREAN MASTER — landing (poster hero), six-tile home, vocab / dialogues / reading / listening / challenges. */
(function () {
  const routes = window.KM_routes, D = window.KM_D, G = window.KM_G;
  const h = window.KM_h, card = window.KM_card, go = window.KM_go;
  const S = () => window.KM_S(), save = window.KM_SAVE, toast = window.KM_TOAST;

  const TILES = [
    {id:'hangul',   lb:'الحروف الكورية',  sb:'한글', ic:'가', color:'#0047a0'},
    {id:'vocab',    lb:'مفردات أساسية',   sb:'단어', ic:'📚', color:'#2a9d8f'},
    {id:'convos',   lb:'محادثات يومية',   sb:'대화', ic:'💬', color:'#3a86ff'},
    {id:'readwrite',lb:'قراءة وكتابة',    sb:'읽기·쓰기', ic:'✍️', color:'#cd2e3a'},
    {id:'listen',   lb:'استماع ونطق سليم', sb:'듣기', ic:'🎧', color:'#6a4c93'},
    {id:'challenges',lb:'اختبارات وتحديات', sb:'시험', ic:'🏆', color:'#b26a00'}
  ];

  // ---------- LANDING ----------
  routes.welcome = function(host){
    host.appendChild(h('div','hero','<img src="img/hero.jpg" alt="KOREAN MASTER"><div class="fade"></div>'));
    host.appendChild(h('div','tagline','<b>تعلّم اللغة الكورية بكل سهولة</b><span>من الصفر إلى الطلاقة · باللغة العربية · لكل الأعمار من 3 سنين إلى كبار السن</span>'));
    const b = h('button','btn primary block','▶️ ابدأ الآن');
    b.style.fontSize='1.1em'; b.style.minHeight='56px';
    b.onclick=()=>go('placement');
    host.appendChild(b);
    const g2 = h('div','grid2');
    g2.appendChild(card('<div class="muted">5 مسارات</div><h3 style="margin:2px 0">أطفال · يافعين · بالغين · كبار السن</h3>'));
    g2.appendChild(card('<div class="muted">بلا فلوس</div><h3 style="margin:2px 0">مجاني كامل، بلا إعلانات</h3>'));
    host.appendChild(g2);
    host.appendChild(card('<h3 style="margin-top:0">شنو كاين فالنسخة الأولى</h3><p class="muted">اختبار تحديد المستوى · الأبجدية بالنطق · مفردات · محادثات · قراءة وكتابة · استماع · 6 دروس كاملة · 5 ألعاب · تقدم محفوظ فالجهاز · 3 واجهات.</p>'+
      '<button class="btn ghost block" id="skip">عندي مسار من قبل — دخل مباشرة</button>'));
    host.querySelector('#skip').onclick=()=>{ const s=S(); s.placed=true; save(); go('home'); };
  };

  // ---------- HOME (six tiles) ----------
  routes.home = function(host){
    const s = S();
    if (!s.placed) { routes.welcome(host); return; }

    const path = D.paths.find(p=>p.id===s.path) || D.paths[3];
    const done = Object.keys(s.lessons).filter(k=>s.lessons[k]&&s.lessons[k].done).length;
    const words = Object.keys(s.words).length;

    host.appendChild(card('<div class="row" style="justify-content:space-between">'+
      '<div><div class="muted">'+path.title+'</div><h2 style="margin:2px 0">مرحبا'+(s.name?' '+s.name:'')+'</h2>'+
      '<span class="pill">المستوى '+s.level+'</span> <span class="pill">🔥 '+s.streak+' يوم</span></div>'+
      '<div class="center"><div style="font-size:1.6em">'+s.xp+'</div><div class="muted">XP</div></div></div>'));

    const grid = h('div','tilegrid');
    TILES.filter(t=>!(S().gamesOff && (t.id==='challenges')) && !(S().micOff && t.id==='listen')).forEach(t=>{
      const b = h('button','xtile','<span class="ic" style="background:'+t.color+'">'+t.ic+'</span><span class="lb">'+t.lb+'</span><span class="sb">'+t.sb+'</span>');
      b.onclick=()=>go(t.id);
      grid.appendChild(b);
    });
    host.appendChild(grid);

    const pctL = Math.round(done/D.lessons.length*100);
    const p = card('<div class="row" style="justify-content:space-between"><span>الدروس المكتملة</span><b>'+N(done,D.lessons.length)+'</b></div>'+
      '<div class="bar" style="margin:6px 0 4px"><i style="width:'+pctL+'%"></i></div>'+
      '<div class="muted" style="font-size:.78em;margin-bottom:10px">'+pctL+'% من الدروس</div>'+
      '<div class="row" style="justify-content:space-between"><span>كلمات مكتسبة</span><b>'+words+'</b></div>');
    host.appendChild(p);

    const next = D.lessons.find(l=>!(s.lessons[l.id]&&s.lessons[l.id].done)) || D.lessons[0];
    const nc = card('<div class="muted">درس اليوم</div><h3 style="margin:2px 0">'+next.icon+' '+next.title+'</h3><button class="btn primary block" id="nl">فتح الدرس</button>');
    host.appendChild(nc); nc.querySelector('#nl').onclick=()=>go('lesson', next.id);

    if (!window.KM.audio.ready) host.appendChild(h('div','banner','⚠️ ما لقيتش صوت كوري فهاد الجهاز، عليها أزرار 🔊 ما غاديش تخرج صوت. النص والرومنة والنطق التقريبي بالعربية كافيين باش تبدا.'));
    host.appendChild(card('<div class="row wrap" style="gap:8px"><button class="btn ghost" id="set" style="flex:1">⚙️ الإعدادات</button><button class="btn ghost" id="ach2" style="flex:1">🏆 الإنجازات</button></div>'+
      '<button class="btn ghost block" id="pv2" style="margin-top:8px">🔒 الخصوصية · لوحة الوالدين</button>'));
    host.querySelector('#pv2').onclick=()=>go('privacy');
    host.querySelector('#ach2').onclick=()=>go('achievements');
    host.querySelector('#set').onclick=()=>go('profile');
    host.querySelector('#set').onclick=()=>go('settings');
  };

  // ---------- VOCAB ----------
  routes.vocab = function(host){
    host.appendChild(h('h1',null,'مفردات أساسية'));
    host.appendChild(h('p','muted','اضغط 🔊 باش تسمع الكلمة. الكلمات اللي كتسمعها كتتسجل فالتقدم.'));
    const cats = [
      ['greetings','التحيات'],['family','العائلة'],['colors','الألوان'],['animals','الحيوانات'],
      ['numbersNative','الأرقام الأصلية'],['numbersSino','الأرقام الصينية-الكورية'],['food','الماكلة'],['travel','السفر'],['daily','النهار']
    ];
    const chips = h('div','row wrap'); const list = h('div');
    let active='greetings';
    function draw(){
      list.innerHTML='';
      D.vocab[active].forEach(w=>{
        const row = h('div','word','<div class="em">'+w.emoji+'</div><div class="meta"><div class="ko">'+w.ko+'</div><div class="muted ko">'+w.rr+'</div><div class="ar">'+w.ar+'</div></div><button class="speak">🔊</button>');
        row.querySelector('.speak').onclick=()=>{ if(window.KM.speak(w.ko)) window.KM.learnWord(w.ko); };
        list.appendChild(row);
      });
    }
    cats.forEach(([id,label])=>{
      const b = h('button','pill',label);
      b.onclick=()=>{ active=id; [...chips.children].forEach(c=>c.classList.remove('sel')); b.classList.add('sel'); draw(); };
      if(id===active) b.classList.add('sel');
      chips.appendChild(b);
    });
    host.appendChild(chips); host.appendChild(list); draw();
    host.appendChild(card('<button class="btn primary block" id="g">🎮 جرب لعبة على المفردات</button>'));
    host.querySelector('#g').onclick=()=>go('challenges');
  };

  // ---------- DIALOGUES ----------
  const DIALOGUES = [
    {title:'التعارف', icon:'👋', lines:[
      {who:'a', ko:'안녕하세요.', rr:'annyeonghaseyo.', ar:'مرحبا.'},
      {who:'b', ko:'안녕하세요. 만나서 반갑습니다.', rr:'annyeonghaseyo. mannaseo bangapseumnida.', ar:'مرحبا. متشرف بمعرفتك.'},
      {who:'a', ko:'이름이 뭐예요?', rr:'ireumi mwoyeyo?', ar:'شنو اسمك؟'},
      {who:'b', ko:'저는 유나예요. 이름이 뭐예요?', rr:'jeoneun yuna-yeyo. ireumi mwoyeyo?', ar:'أنا يونا. وانت شنو اسمك؟'},
      {who:'a', ko:'저는 학생이에요.', rr:'jeoneun haksaeng-ieyo.', ar:'أنا طالب.'},
      {who:'b', ko:'반갑습니다.', rr:'bangapseumnida.', ar:'متشرف.'}
    ]},
    {title:'فالمقهى', icon:'☕', lines:[
      {who:'a', ko:'어서 오세요.', rr:'eoseo oseyo.', ar:'أهلا، تفضل.'},
      {who:'b', ko:'커피 하나 주세요.', rr:'keopi hana juseyo.', ar:'قهوة واحدة عافاك.'},
      {who:'a', ko:'네, 여기 있어요.', rr:'ne, yeogi isseoyo.', ar:'واخا، ها هي.'},
      {who:'b', ko:'얼마예요?', rr:'eolmayeyo?', ar:'بشحال؟'},
      {who:'a', ko:'삼천 원이에요.', rr:'samcheon won-ieyo.', ar:'3000 وون.'},
      {who:'b', ko:'감사합니다.', rr:'gamsahamnida.', ar:'شكرا.'}
    ]},
    {title:'السؤال على الطريق', icon:'🧭', lines:[
      {who:'a', ko:'실례합니다. 화장실 어디예요?', rr:'sillyehamnida. hwajangsil eodiyeyo?', ar:'عفوا. فين الحمام؟'},
      {who:'b', ko:'저쪽에 있어요.', rr:'jeojjoge isseoyo.', ar:'فذلك الجيهة.'},
      {who:'a', ko:'감사합니다.', rr:'gamsahamnida.', ar:'شكرا.'},
      {who:'b', ko:'천만에요.', rr:'cheonmaneyo.', ar:'بلا جميل.'}
    ]},
    {title:'فالمطار', icon:'✈️', lines:[
      {who:'a', ko:'공항까지 가주세요.', rr:'gonghangkkaji gajuseyo.', ar:'ديّني حتى للمطار.'},
      {who:'b', ko:'네, 알겠습니다.', rr:'ne, algesseumnida.', ar:'واخا، فهمت.'},
      {who:'a', ko:'얼마나 걸려요?', rr:'eolmana geollyeoyo?', ar:'شحال كياخد الوقت؟'},
      {who:'b', ko:'삼십 분 걸려요.', rr:'samsip bun geollyeoyo.', ar:'نص ساعة.'}
    ]}
  ];

  routes.convos = function(host){
    host.appendChild(h('h1',null,'محادثات يومية'));
    host.appendChild(h('p','muted','4 محادثات قصيرة. اضغط على أي سطر باش تسمعو، ولا سمع المحادثة كاملة.'));
    DIALOGUES.forEach(d=>{
      const c = card('<div class="row" style="justify-content:space-between"><h3 style="margin:0">'+d.icon+' '+d.title+'</h3><button class="btn" id="all">🔊 الكل</button></div>');
      const box = h('div','dlg');
      d.lines.forEach((ln,i)=>{
        const row = h('div','line '+ln.who,'<div class="bub"><div class="ko" style="font-weight:700">'+ln.ko+'</div><div class="muted ko" style="font-size:.85em">'+ln.rr+'</div><div>'+ln.ar+'</div></div><button class="speak">🔊</button>');
        row.querySelector('.speak').onclick=()=>window.KM.speak(ln.ko);
        box.appendChild(row);
      });
      c.appendChild(box);
      c.querySelector('#all').onclick=()=>{
        if(!window.KM.audio.ready) return window.KM.speak(d.lines[0].ko);
        d.lines.forEach((ln,i)=>setTimeout(()=>window.KM.speak(ln.ko), i*2600));
      };
      host.appendChild(c);
    });
  };

  // ---------- READING & WRITING ----------
  const SYLS = [
    {ko:'가',rr:'ga'},{ko:'나',rr:'na'},{ko:'다',rr:'da'},{ko:'라',rr:'ra'},{ko:'마',rr:'ma'},
    {ko:'바',rr:'ba'},{ko:'사',rr:'sa'},{ko:'아',rr:'a'},{ko:'자',rr:'ja'},{ko:'차',rr:'cha'},
    {ko:'카',rr:'ka'},{ko:'타',rr:'ta'},{ko:'파',rr:'pa'},{ko:'하',rr:'ha'},{ko:'고',rr:'go'},{ko:'누',rr:'nu'},
    {ko:'미',rr:'mi'},{ko:'밥',rr:'bap'},{ko:'집',rr:'jip'},{ko:'물',rr:'mul'}
  ];

  routes.readwrite = function(host){
    host.appendChild(h('h1',null,'قراءة وكتابة'));
    host.appendChild(h('p','muted','قراية المقاطع الكورية، من بعد تمرين الكتابة بالإصبع.'));
    host.appendChild(h('h2',null,'المقاطع'));
    const grid = h('div','syl');
    SYLS.forEach(s=>{
      const b = h('button',null,'<span class="ko">'+s.ko+'</span><small class="muted" style="display:block;font-size:.4em">'+s.rr+'</small>');
      b.onclick=()=>window.KM.speak(s.ko);
      grid.appendChild(b);
    });
    host.appendChild(grid);

    host.appendChild(h('h2',null,'تمرين قراءة'));
    const qbox = h('div'); host.appendChild(qbox);
    let i=0, ok=0;
    const rounds = SYLS.slice().sort(()=>Math.random()-.5).slice(0,6);
    function step(){
      qbox.innerHTML='';
      if(i>=rounds.length){
        qbox.appendChild(card('<div class="center"><h3>'+N(ok,rounds.length)+'</h3><button class="btn primary block" id="again">عاود</button></div>'));
        qbox.querySelector('#again').onclick=()=>{ i=0;ok=0; step(); };
        const s=S(); s.scores.reading = s.scores.reading||{ok:0,total:0}; s.scores.reading.ok+=ok; s.scores.reading.total+=rounds.length; s.xp+=ok*3; save();
        return;
      }
      const r = rounds[i];
      const wrong = SYLS.filter(x=>x.rr!==r.rr).sort(()=>Math.random()-.5).slice(0,2);
      const opts = [r,...wrong].sort(()=>Math.random()-.5);
      qbox.appendChild(card('<div class="pill">'+N(i+1,rounds.length)+'</div><div class="bigko ko">'+r.ko+'</div><div class="muted center">شنو النطق ديال هاد المقطع؟</div>'));
      const box = h('div','opts');
      opts.forEach(o=>{
        const b = h('button','opt','<span class="ko">'+o.rr+'</span>');
        b.onclick=()=>{
          box.querySelectorAll('button').forEach(x=>x.disabled=true);
          if(o.rr===r.rr){b.classList.add('ok');ok++;window.KM.speak(r.ko);}else{b.classList.add('no');[...box.children].forEach(c=>{if(c.textContent.trim()===r.rr)c.classList.add('ok');});}
          setTimeout(()=>{i++;step();},700);
        };
        box.appendChild(b);
      });
      qbox.appendChild(box);
    }
    step();

    host.appendChild(h('h2',null,'الكتابة'));
    host.appendChild(card('<p class="muted" style="margin-top:0">تمرين كتابة الحروف بالإصبع فوق النموذج.</p><button class="btn primary block" id="tr">✍️ ابدأ تمرين الكتابة</button>'));
    host.querySelector('#tr').onclick=()=>{
      const st = h('div'); host.appendChild(st); st.scrollIntoView({behavior:'smooth'});
      G.start('trace', st, {path:S().path, onDone:(o,t)=>{
        st.innerHTML='<div class="card center"><h3>خلصت الكتابة</h3><div class="pill">'+N(o,t)+'</div></div>';
        const s=S(); s.xp+=o*3; save();
      }});
    };
  };

  // ---------- LISTENING ----------
  routes.listen = function(host){
    host.appendChild(h('h1',null,'استماع ونطق سليم'));
    const micAllowed = !S().micOff;
    host.appendChild(h('p','muted','سمع الكلمة، عاودها بصوت عالي، من بعد شوف الكتابة. سرعة الصوت كتبدلها من الإعدادات.'));
    const words = [...D.vocab.greetings, ...D.vocab.food, ...D.vocab.travel, ...D.vocab.daily];
    const box = h('div');
    words.slice(0,8).forEach(w=>{
      const c = card('<div class="row"><button class="btn" id="p">🔊</button><div style="flex:1"><div class="ko" id="hidden" style="font-size:1.2em;font-weight:800;filter:blur(6px)">'+w.ko+'</div><div class="muted" id="hid2" style="filter:blur(6px)">'+w.ar+'</div></div><button class="btn ghost" id="sh">شوف</button></div>');
      c.querySelector('#p').onclick=()=>window.KM.speak(w.ko);
      c.querySelector('#sh').onclick=()=>{ c.querySelector('#hidden').style.filter='none'; c.querySelector('#hid2').style.filter='none'; window.KM.learnWord(w.ko); };
      box.appendChild(c);
    });
    host.appendChild(box);
    host.appendChild(card('<div class="row wrap"><button class="btn primary" id="slow">🐢 نطق بطيء</button><button class="btn" id="norm">🚶 نطق عادي</button></div><div class="muted" style="margin-top:8px">النطق البطيء مفيد لكبار السن والمبتدئين.</div>'));
    host.querySelector('#slow').onclick=()=>{ window.KM.setRate(0.6); toast('سرعة الصوت: 0.6'); };
    host.querySelector('#norm').onclick=()=>{ window.KM.setRate(0.9); toast('سرعة الصوت: 0.9'); };
    host.appendChild(card('<div class="row wrap"><button class="btn primary" id="lg">🎧 لعبة الاستماع</button>'+(micAllowed?'<button class="btn red" id="sk">🎤 تحدث الآن</button>':'<span class="pill">الميكروفون مطفي من لوحة الوالدين</span>')+'</div>'));
    if (micAllowed) host.querySelector('#sk').onclick=()=>go('speak');
    host.querySelector('#lg').onclick=()=>{
      const st=h('div'); host.appendChild(st); st.scrollIntoView({behavior:'smooth'});
      G.start('listen', st, {path:S().path, onDone:(o,t)=>{
        st.innerHTML='<div class="card center"><h3>'+N(o,t)+'</h3><button class="btn primary block" id="ag">عاود</button></div>';
        st.querySelector('#ag').onclick=()=>{ st.innerHTML=''; G.start('listen', st, {path:S().path, onDone:()=>{}}); };
        const s=S(); s.games.listen=s.games.listen||{ok:0,total:0}; s.games.listen.ok+=o; s.games.listen.total+=t; s.xp+=o*4; save();
      }});
    };
  };

  // ---------- CHALLENGES ----------
  routes.challenges = function(host){
    if (S().gamesOff) { host.appendChild(h('h1',null,'اختبارات وتحديات')); host.appendChild(h('div','banner','الألعاب مطفية من لوحة الوالدين.')); return; }
    host.appendChild(h('h1',null,'اختبارات وتحديات'));
    host.appendChild(h('p','muted','5 أنواع من التمارين. كل جولة كتسجل فالتقدم وكتربح XP.'));
    const st = h('div'); 
    G.types.forEach(t=>{
      const c = card('<div class="row"><div style="font-size:1.5em">'+t.icon+'</div><div style="flex:1"><h3 style="margin:0">'+t.title+'</h3><div class="muted">'+t.desc+'</div></div><button class="btn primary">لعب</button></div>');
      c.querySelector('button').onclick=()=>run(t.id);
      host.appendChild(c);
    });
    host.appendChild(st);
    host.appendChild(card('<div class="row" style="justify-content:space-between"><span>اختبارات الدروس</span><b>'+D.lessons.length+'</b></div><div class="muted">كل درس فيه اختبار قصير من 4 أسئلة.</div><button class="btn ghost block" id="ls" style="margin-top:8px">شوف الدروس</button>'));
    host.querySelector('#ls').onclick=()=>go('lessons');
    function run(id){
      st.innerHTML='';
      const stage=h('div'); st.appendChild(stage); stage.scrollIntoView({behavior:'smooth'});
      G.start(id, stage, {path:S().path, onDone:(ok,total)=>{
        const s=S(); s.games[id]=s.games[id]||{ok:0,total:0}; s.games[id].ok+=ok; s.games[id].total+=total; s.xp+=ok*4; save();
        stage.innerHTML='<div class="card center"><h3>'+N(ok,total)+'</h3><p class="muted">+'+ok*4+' XP</p><button class="btn primary block" id="ag">عاود</button></div>';
        stage.querySelector('#ag').onclick=()=>run(id);
      }});
    }
  };
})();
