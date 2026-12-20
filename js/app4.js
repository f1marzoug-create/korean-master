/* KOREAN MASTER — age picker, flashcards, speaking (Web Speech recognition), picture matching. */
(function () {
  const routes = window.KM_routes, D = window.KM_D;
  const h = window.KM_h, card = window.KM_card, go = window.KM_go;
  const S = () => window.KM_S(), save = window.KM_SAVE, toast = window.KM_TOAST;

  // ---------- AGE PICKER (first step of placement) ----------
  const AGES = [
    {id:'kids3', t:'الأطفال', sub:'من 3 إلى 6 سنوات', icon:'🧸', color:'#f4a261'},
    {id:'kids7', t:'الأطفال', sub:'من 7 إلى 12 سنة', icon:'🎒', color:'#4cc9f0'},
    {id:'teens', t:'المراهقون', sub:'من 13 إلى 17 سنة', icon:'🎧', color:'#b5179e'},
    {id:'adults', t:'الشباب والبالغون', sub:'من 18 إلى 59 سنة', icon:'💼', color:'#3a86ff'},
    {id:'seniors', t:'كبار السن', sub:'60 سنة فما فوق', icon:'🌿', color:'#2a9d8f'}
  ];

  routes.placement = function(host){
    let step = 0; const ans = {};
    function draw(){
      host.innerHTML='';
      if (step===0) return agePicker();
      const q = D.placement[step];
      if (!q) return finish();
      host.appendChild(card('<div class="pill">سؤال '+step+' من 3</div><h2>'+q.q+'</h2>'));
      const box = h('div','opts');
      q.options.forEach(o=>{ const b=h('button','opt',o.t); b.onclick=()=>{ans[q.id]=o.v; step++; draw();}; box.appendChild(b); });
      host.appendChild(box);
      const back = h('button','btn ghost block','↩️ رجع');
      back.onclick=()=>{ step--; draw(); };
      host.appendChild(back);
    }
    function agePicker(){
      host.appendChild(h('h1',null,'اختار فئتك العمرية'));
      host.appendChild(h('p','muted','كل فئة عندها مسار وواجهة خاصة بها.'));
      AGES.forEach(a=>{
        const c = h('button','xtile','<span class="ic" style="background:'+a.color+'">'+a.icon+'</span><span class="lb">'+a.t+'</span><span class="sb">'+a.sub+'</span>');
        c.style.minHeight='88px'; c.style.flexDirection='row'; c.style.justifyContent='flex-start'; c.style.gap='14px'; c.style.padding='14px 16px'; c.style.textAlign='right';
        c.onclick=()=>{ ans.age=a.id; step=1; draw(); };
        host.appendChild(c);
      });
      host.appendChild(h('div','muted center','يمكن تبدل المسار من بعد من الإعدادات.'));
    }
    function finish(){
      const pathId = ans.age || 'adults';
      const level = (ans.hangul===2 && ans.prior===2) ? 'A1' : (ans.hangul>=1 || ans.prior>=1) ? 'A0+' : 'A0';
      const s = S(); s.path=pathId; s.level=level; s.goal=ans.goal||'fun'; s.placed=true;
      const p = D.paths.find(x=>x.id===pathId);
      s.mode=p.mode; s.audioRate = p.mode==='seniors'?0.7:(p.mode==='kids'?0.85:0.9);
      save(); window.KM_APPLY();
      host.innerHTML='';
      host.appendChild(card('<h1 style="margin-top:0">مسارك جاهز</h1><div class="center" style="font-size:2.4em">'+p.icon+'</div>'+
        '<h2 class="center">'+p.title+'</h2><p class="center"><span class="pill">المستوى '+level+'</span></p><p class="muted">'+p.desc+'</p>'+
        '<button class="btn primary block" id="go">▶️ يلا نبداو</button>'));
      host.querySelector('#go').onclick=()=>go('home');
    }
    draw();
  };

  // ---------- FLASHCARDS (lesson viewer) ----------
  window.KM_flashcards = function(words, host){
    let i=0;
    const box = h('div','card');
    function draw(){
      const w = words[i];
      box.innerHTML='<div class="muted center">بطاقة '+(i+1)+' من '+words.length+'</div>'+
        '<div class="bigko ko">'+w.ko+'</div>'+
        '<div class="center ko muted">'+w.rr+'</div>'+
        '<div class="center" style="font-size:1.2em;font-weight:700;margin-top:6px">'+w.ar+'</div>'+
        '<div class="row center" style="justify-content:center;gap:12px;margin-top:14px">'+
          '<button class="btn" id="rep" title="عاود">🔁 عاود</button>'+
          '<button class="btn primary" id="sp">🔊 سمع</button>'+
          '<button class="btn" id="nx">التالي ➡️</button>'+
        '</div>';
      box.querySelector('#sp').onclick=()=>window.KM.speak(w.ko);
      box.querySelector('#rep').onclick=()=>window.KM.speak(w.ko, Math.max(0.5, S().audioRate-0.15));
      box.querySelector('#nx').onclick=()=>{ i=(i+1)%words.length; draw(); };
      window.KM.learnWord(w.ko);
    }
    host.appendChild(box);
    draw();
    return box;
  };

  // ---------- SPEAKING (on-device recognition) ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function norm(t){ return (t||'').replace(/[\s.,!?~？！؟]/g,'').trim(); }
  function lev(a,b){
    a=Array.from(a); b=Array.from(b);
    const m=a.length,n=b.length, d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
    for(let j=0;j<=n;j++) d[0][j]=j;
    for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    return d[m][n];
  }

  routes.speak = function(host){
    host.appendChild(h('h1',null,'تحدث الآن'));
    if (S().micOff) { host.appendChild(h('div','banner','الميكروفون مطفي من لوحة الوالدين.')); return; }
    host.appendChild(h('p','muted','سمع الكلمة، عاودها بصوتك، والتطبيق كيقارن نطقك بالكلمة الكورية.'));
    host.appendChild(h('div','banner info','🔒 التعرف على الصوت كيتم فجهازك. ما كنسجلوش الصوت، ما كنحفظوه، وما كنرفعوه لحتى بلاصة.'));
    if (!SR) {
      host.appendChild(h('div','banner','⚠️ هاد المتصفح ما فيهش التعرف على الصوت (Web Speech Recognition). الخاصية ما غاديش تبان. جرب Chrome ولا Edge على أندرويد/الحاسوب.'));
      host.appendChild(card('<button class="btn primary block" id="lk">🎧 عوضها بتمرين الاستماع</button>'));
      host.querySelector('#lk').onclick=()=>go('listen');
      return;
    }
    const words = [...D.vocab.greetings, ...D.vocab.food, ...D.vocab.travel, ...D.vocab.colors].slice(0,8);
    let i=0, ok=0;
    const box = h('div'); host.appendChild(box);
    function draw(){
      const w = words[i];
      box.innerHTML='';
      const c = card('<div class="center"><div class="pill">'+N(i+1,words.length)+'</div>'+
        '<div class="bigko ko">'+w.ko+'</div><div class="ko muted">'+w.rr+'</div><div style="font-weight:700;margin-top:4px">'+w.ar+'</div>'+
        '<button class="btn" id="sp" style="margin-top:10px">🔊 سمع</button>'+
        '<div class="center" style="margin-top:16px"><button class="btn red" id="mic" style="width:110px;height:110px;border-radius:50%;font-size:1em">🎤<br>تحدث الآن</button></div>'+
        '<div id="res" class="center" style="margin-top:12px;min-height:48px"></div>'+
        '<div class="row" style="justify-content:center;gap:10px;margin-top:8px"><button class="btn ghost" id="skip">تخطى</button><button class="btn primary" id="nx" disabled>التالي</button></div></div>');
      box.appendChild(c);
      const res = c.querySelector('#res'), mic = c.querySelector('#mic'), nx = c.querySelector('#nx');
      c.querySelector('#sp').onclick=()=>window.KM.speak(w.ko);
      c.querySelector('#skip').onclick=()=>{ i++; if(i>=words.length) return done(); draw(); };
      nx.onclick=()=>{ i++; if(i>=words.length) return done(); draw(); };
      window.KM.speak(w.ko);

      let rec=null, listening=false;
      mic.onclick=()=>{
        if(listening){ try{rec.stop();}catch(e){} return; }
        try {
          rec = new SR();
          rec.lang='ko-KR'; rec.interimResults=false; rec.maxAlternatives=5; rec.continuous=false;
        } catch(e){ res.innerHTML='<div class="pill bad">ما قدرتش نشغل التعرف على الصوت</div>'; return; }
        listening=true; mic.textContent='⏹'; res.innerHTML='<div class="muted">كنسمع… هضر دابا</div>';
        rec.onresult=(ev)=>{
          const alts=[]; for(let k=0;k<ev.results[0].length;k++) alts.push(ev.results[0][k].transcript);
          const target=norm(w.ko);
          let best={t:alts[0]||'',d:999};
          alts.forEach(t=>{ const d=lev(norm(t),target); if(d<best.d) best={t,d}; });
          const heard=best.t;
          if(best.d===0){ ok++; res.innerHTML='<div class="pill good">صحيح ✓</div><div class="muted">سمعت: <span class="ko">'+heard+'</span></div>'; nx.disabled=false; }
          else if(best.d<=1){ res.innerHTML='<div class="pill warn">قريب</div><div class="muted">سمعت: <span class="ko">'+heard+'</span> — عاود شوية بالشوية.</div>'; nx.disabled=false; }
          else { res.innerHTML='<div class="pill bad">عاود</div><div class="muted">سمعت: <span class="ko">'+(heard||'…')+'</span> — جرب تسمع الكلمة وعاود.</div>'; }
          const s=S(); s.scores.speaking=s.scores.speaking||{ok:0,total:0}; s.scores.speaking.total++; if(best.d===0)s.scores.speaking.ok++; s.xp+=best.d===0?5:0; save();
        };
        rec.onerror=(e)=>{
          listening=false; mic.textContent='🎤';
          if(e.error==='language-not-supported' || e.error==='not-allowed' || e.error==='service-not-allowed'){
            res.innerHTML='<div class="pill bad">التعرف على الكورية ما متوفرش فهاد المتصفح</div><div class="muted">الخاصية ما غاديش تعطي نتيجة مزيفة. جرب Chrome ولا Edge.</div>';
            mic.disabled=true;
          } else if(e.error==='no-speech'){ res.innerHTML='<div class="pill warn">ما سمعتش والو</div>'; }
          else { res.innerHTML='<div class="pill bad">خطأ: '+e.error+'</div>'; }
        };
        rec.onend=()=>{ listening=false; mic.textContent='🎤'; };
        try{ rec.start(); } catch(e){ res.innerHTML='<div class="pill bad">ما قدرتش نبدا التسجيل</div>'; listening=false; mic.textContent='🎤'; }
      };
    }
    function done(){
      box.innerHTML='';
      const c = card('<div class="center"><h3>خلصت تمرين النطق</h3><div class="pill '+(ok?'good':'warn')+'">'+N(ok,words.length)+' دقيق</div>'+
        '<button class="btn primary block" id="ag" style="margin-top:10px">عاود</button><button class="btn ghost block" id="pr" style="margin-top:8px">شوف تقدمي</button></div>');
      box.appendChild(c);
      c.querySelector('#ag').onclick=()=>{ i=0;ok=0; draw(); };
      c.querySelector('#pr').onclick=()=>go('progress');
    }
    draw();
  };

  // ---------- PICTURE MATCHING GAME ----------
  window.KM_picmatch = function(host, pool, onDone){
    const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
    const rounds = shuffle(pool).slice(0,8);
    let i=0, ok=0;
    function draw(){
      host.innerHTML='';
      if(i>=rounds.length) return onDone(ok,rounds.length);
      const w = rounds[i];
      const opts = shuffle([w, ...shuffle(pool.filter(x=>x.emoji!==w.emoji)).slice(0,3)]);
      host.appendChild(h('div','card center','<div class="pill">'+N(i+1,rounds.length)+'</div>'+
        '<div class="bigko ko">'+w.ko+'</div><div class="ko muted">'+w.rr+'</div>'+
        '<button class="btn" id="sp" style="margin-top:8px">🔊 سمع</button>'));
      const grid = h('div','tiles'); host.appendChild(grid);
      opts.forEach(o=>{
        const b = h('button','tile','<span class="e">'+o.emoji+'</span><span class="muted" style="font-size:.7em">'+o.ar+'</span>');
        b.onclick=()=>{
          grid.querySelectorAll('button').forEach(x=>x.disabled=true);
          if(o.emoji===w.emoji){ b.classList.add('ok'); ok++; }
          else { b.classList.add('no'); [...grid.children].forEach(c=>{ if(c.querySelector('.e').textContent===w.emoji) c.classList.add('ok'); }); }
          setTimeout(()=>{ i++; draw(); }, 800);
        };
        grid.appendChild(b);
      });
      host.querySelector('#sp').onclick=()=>window.KM.speak(w.ko);
      window.KM.speak(w.ko);
    }
    draw();
  };

  // register the new game type
  function emojiSupported(){
    try{
      const c=document.createElement('canvas'); c.width=c.height=24; const x=c.getContext('2d');
      x.font='18px sans-serif'; x.textBaseline='top';
      x.fillText('\u{1F431}',0,0); const a=c.toDataURL();
      x.clearRect(0,0,24,24); x.fillText('\u{10FFFD}',0,0); const b=c.toDataURL();
      return a!==b;
    }catch(e){ return false; }
  }
  if (emojiSupported()) {
    window.KM_G.types.push({id:'picmatch', title:'مطابقة الصور', icon:'🖼️', desc:'سمع الكلمة واختار الصورة', fn:null});
  }
  const _start = window.KM_G.start;
  window.KM_G.start = function(type, host, opts){
    if(type==='picmatch'){
      const pool = window.KM_G.poolFor((opts&&opts.path)||'adults').filter(w=>w.emoji);
      return window.KM_picmatch(host, pool, opts&&opts.onDone);
    }
    return _start(type, host, opts);
  };
})();
