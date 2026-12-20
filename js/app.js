/* KOREAN MASTER — app core: state, audio, router, screens. Vanilla JS, no build step. */
(function () {
  const D = window.KM_DATA, T = window.KM_TUTOR, G = window.KM_GAMES;
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const KEY = 'km_state_v1';

  const defaults = {path:'adults', level:'A0', placed:false, theme:'light', fontScale:1, mode:'adults',
    audioRate:0.9, autoSpeak:true, xp:0, streak:0, lastDay:'', minutes:0,
    words:{}, lessons:{}, scores:{}, games:{}, goal:'fun', name:''};

  let S = load();
  function load(){ try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY)||'{}')); } catch(e){ return Object.assign({},defaults); } }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

  function today(){ return new Date().toISOString().slice(0,10); }
  function touchDay(){
    const t = today();
    if (S.lastDay !== t) {
      const y = new Date(Date.now()-864e5).toISOString().slice(0,10);
      S.streak = (S.lastDay === y) ? S.streak+1 : 1;
      S.lastDay = t; save();
    }
  }
  function addXp(n){ S.xp += n; save(); }
  function learnWord(ko){ S.words[ko] = (S.words[ko]||0)+1; save(); }

  // ---------- audio ----------
  const audio = {voices:[], ko:null, ready:false};
  function loadVoices(){
    if(!('speechSynthesis' in window)) return;
    audio.voices = window.speechSynthesis.getVoices() || [];
    audio.ko = audio.voices.find(v=>/ko(-|_)?KR/i.test(v.lang)) || audio.voices.find(v=>/^ko/i.test(v.lang)) || null;
    audio.ready = !!audio.ko;
    const banner = document.getElementById('voiceState');
    if (banner) banner.textContent = audio.ready ? ('صوت كوري: ' + audio.ko.name) : 'ما كاينش صوت كوري فهاد الجهاز';
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  function speak(text, rate){
    if (!('speechSynthesis' in window)) { toast('الجهاز ما كيدعمش النطق'); return false; }
    if (!audio.ko) loadVoices();
    if (!audio.ko) { toast('ما كاينش صوت كوري فهاد الجهاز. النص مكتوب والرومنة كافية للتمرين.'); return false; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR'; u.voice = audio.ko;
      u.rate = rate || S.audioRate; u.pitch = 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch(e){ toast('النطق ما خدامش فهاد المتصفح'); return false; }
  }

  function toast(msg){
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(()=>t.classList.remove('show'), 2600);
  }

  // ---------- emoji -> inline SVG (UI chrome must not depend on an emoji font) ----------
  const EMO = {'🔊':'speaker','🔁':'repeat','🎤':'mic','🌙':'moon','☀️':'sun','🎛️':'gear','⚙️':'gear',
    '🏠':'home','📚':'book','🎮':'gamepad','📈':'chart','▶️':'play','▶':'play','➡️':'next','↩️':'back',
    '🔒':'lock','🗑️':'trash','✅':'check','🖼️':'image','✍️':'pencil','🎧':'headphones','🏆':'trophy',
    '🔢':'numbers','👋':'wave','👨‍👩‍👧':'family','🍚':'food','✈️':'travel','🧩':'puzzle','🧸':'child',
    '🎒':'backpack','💼':'briefcase','🌿':'leaf','💬':'chat','🔗':'link','🔥':'flame','⚠️':'warn','🗣️':'speaker'};
  const EMO_KEYS = Object.keys(EMO);
  const EMO_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]\u{FE0F}?/gu;
  function swapEmoji(root){
    if(!root || !window.I) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes=[]; let n; while((n=walker.nextNode())) nodes.push(n);
    nodes.forEach(node=>{
      const val = node.nodeValue;
      if(!val) return;
      if(!EMO_KEYS.some(k=>val.indexOf(k)>=0)) return;
      if(node.parentElement && node.parentElement.closest('.em,.e,[data-keep-emoji],.ic-svg')) return;
      const frag = document.createDocumentFragment();
      let buf = '';
      const parts = val.match(/[\s\S]/gu) || [];
      let i=0;
      while(i<parts.length){
        let ch = parts[i];
        if(ch === '\uFE0F'){ i++; continue; }
        const two = ch + (parts[i+1]==='\uFE0F' ? '\uFE0F' : '');
        const key = EMO[two] || EMO[ch];
        if(key){
          if(buf){ frag.appendChild(document.createTextNode(buf)); buf=''; }
          const sp=document.createElement('span'); sp.className='ic-svg'; sp.innerHTML=window.I(key,18);
          frag.appendChild(sp);
          i += (EMO[two]?2:1);
        } else { buf += ch; i++; }
      }
      if(buf) frag.appendChild(document.createTextNode(buf.replace(/\uFE0F/g,'')));
      node.parentNode.replaceChild(frag, node);
      // second pass: drop stray variation selectors left in sibling text
      const sib = node.parentNode ? node.parentNode.childNodes : [];
      for (const c of sib) { if (c.nodeType===3 && /\uFE0F/.test(c.nodeValue)) c.nodeValue = c.nodeValue.replace(/\uFE0F/g,''); }
    });
  }

  // ---------- theme / mode ----------
  function applyChrome(){
    document.documentElement.dataset.theme = S.theme;
    document.documentElement.dataset.mode = S.mode;
    document.documentElement.style.setProperty('--fs', (16*S.fontScale).toFixed(1)+'px');
    const bt = $('#btnTheme'); if(bt && window.I) bt.innerHTML = window.I(S.theme==='dark'?'sun':'moon',18);
    const bm = $('#btnMode'); if(bm && window.I) bm.innerHTML = window.I('sliders',18);
  }
  function cycleFont(){
    const steps=[1,1.15,1.3,1.45]; let i=steps.indexOf(S.fontScale);
    if(i<0) i=0; S.fontScale=steps[(i+1)%steps.length]; save(); applyChrome(); toast('حجم الخط: '+Math.round(S.fontScale*100)+'%');
  }
  function cycleMode(){
    const modes=['adults','kids','seniors']; let i=modes.indexOf(S.mode);
    S.mode=modes[(i+1)%modes.length];
    if(S.mode==='seniors') S.audioRate=0.7;
    if(S.mode==='kids') S.audioRate=0.85;
    save(); applyChrome(); toast('الواجهة: '+({adults:'بالغين',kids:'أطفال',seniors:'كبار السن'})[S.mode]); render();
  }

  // ---------- router ----------
  const routes = {};
  let current = 'home';
  function go(r, param){ const t = '#/' + r + (param?'/'+param:''); current = r; if(location.hash === t){ render(); } else { location.hash = t; } }
  function render(){
    const h = location.hash.replace(/^#\//,'');
    const [r, param] = h.split('/');
    const route = routes[r] || routes.home;
    current = routes[r] ? r : 'home';
    document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on', b.dataset.r===current || (current==='lesson'&&b.dataset.r==='lessons') || (current==='tutor'&&b.dataset.r==='home')));
    app.innerHTML = '';
    try { route(app, param); } catch(e){ app.innerHTML = '<div class="card">وقع خطأ: '+e.message+'</div>'; console.error(e); }
    swapEmoji(app);
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange', render);

  function h(tag, cls, html){ const e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; }
  function card(html){ return h('div','card',html); }

  // ---------- HOME ----------
  routes.home = function(host){
    touchDay();
    const path = D.paths.find(p=>p.id===S.path) || D.paths[3];
    const doneLessons = Object.keys(S.lessons).filter(k=>S.lessons[k]&&S.lessons[k].done).length;
    const totalLessons = D.lessons.length;
    const wordsCount = Object.keys(S.words).length;

    if (!S.placed) {
      host.appendChild(card('<h1 style="margin-top:0">مرحبا فـ KOREAN MASTER</h1>'+
        '<p>منصة عربية لتعلم الكورية من 3 سنين حتى كبار السن. جاوب على 4 أسئلة ونحددو ليك المسار والمستوى.</p>'+
        '<button class="btn primary block" id="startPlace">بدا اختبار تحديد المستوى</button>'));
      host.querySelector('#startPlace').onclick = ()=>go('placement');
      host.appendChild(card('<h3 style="margin-top:0">شنو كاين فالنسخة الأولى</h3>'+
        '<p class="muted">5 مسارات · اختبار تحديد المستوى · الأبجدية الكورية بالنطق · 6 دروس كاملة · 5 ألعاب · تقدم محفوظ فالجهاز · 3 واجهات (أطفال/بالغين/كبار السن) · معلم قواعد بلا ذكاء اصطناعي.</p>'));
      return;
    }

    host.appendChild(card(
      '<div class="row wrap" style="justify-content:space-between">'+
        '<div><div class="muted">المسار الحالي</div><h2 style="margin:2px 0">'+path.icon+' '+path.title+'</h2>'+
        '<div class="pill">المستوى '+S.level+'</div></div>'+
        '<div class="center"><div style="font-size:1.8em">🔥</div><div class="muted">'+S.streak+' يوم</div></div>'+
      '</div>'+
      '<div class="hr"></div>'+
      '<div class="row" style="justify-content:space-between"><span>الدروس</span><b>'+N(doneLessons,totalLessons)+'</b></div>'+
      '<div class="bar" style="margin-top:6px"><i style="width:'+Math.round(doneLessons/totalLessons*100)+'%"></i></div>'+
      '<div class="row" style="justify-content:space-between;margin-top:10px"><span>كلمات مكتسبة</span><b>'+wordsCount+'</b></div>'+
      '<div class="row" style="justify-content:space-between"><span>نقاط XP</span><b>'+S.xp+'</b></div>'));

    const plan = h('div','grid2');
    const nextLesson = D.lessons.find(l=>!(S.lessons[l.id]&&S.lessons[l.id].done)) || D.lessons[0];
    plan.appendChild(card('<div class="muted">درس اليوم</div><h3 style="margin:4px 0">'+nextLesson.icon+' '+nextLesson.title+'</h3><button class="btn primary block" id="goLesson">فتح الدرس</button>'));
    plan.appendChild(card('<div class="muted">تمرين سريع</div><h3 style="margin:4px 0">🎮 لعبة 2 دقايق</h3><button class="btn block" id="goGame">لعب</button>'));
    host.appendChild(plan);
    host.querySelector('#goLesson').onclick=()=>go('lesson', nextLesson.id);
    host.querySelector('#goGame').onclick=()=>go('games');

    host.appendChild(card('<div class="muted">نصيحة اليوم</div><h3 style="margin:4px 0">'+T.dailyTip(new Date().getDate()).title+'</h3><p class="muted">'+T.dailyTip(new Date().getDate()).body.slice(0,110)+'…</p><button class="btn ghost" id="goTutor">سول المعلم</button>'));
    host.querySelector('#goTutor').onclick=()=>go('tutor');

    if (!audio.ready) host.appendChild(h('div','banner','⚠️ ما لقيتش صوت كوري فهاد الجهاز، عليها الأزرار ديال 🔊 ما غاديش تخرج صوت. النص والرومنة والنطق التقريبي بالعربية كافي باش تبدا.'));
    host.appendChild(card('<div class="muted">المصادر</div>'+D.sources.map(s=>'<div class="src">• '+s.t+' — <a href="'+s.u+'" target="_blank" rel="noopener">'+s.u+'</a></div>').join('')));
  };

  // ---------- PLACEMENT ----------
  routes.placement = function(host){
    let step = 0; const ans = {};
    function draw(){
      host.innerHTML='';
      if (step >= D.placement.length) return finish();
      const q = D.placement[step];
      host.appendChild(card('<div class="pill">سؤال '+(step+1)+' من '+D.placement.length+'</div><h2>'+q.q+'</h2>'));
      const box = h('div','opts');
      q.options.forEach(o=>{
        const b = h('button','opt',o.t);
        b.onclick = ()=>{ ans[q.id]=o.v; step++; draw(); };
        box.appendChild(b);
      });
      host.appendChild(box);
      host.appendChild(h('div','muted center','هذا الاختبار كيحدد المسار والمستوى، ماشي علامة.'));
    }
    function finish(){
      const pathId = ans.age || 'adults';
      const level = (ans.hangul===2 && ans.prior===2) ? 'A1' : (ans.hangul>=1 || ans.prior>=1) ? 'A0+' : 'A0';
      S.path = pathId; S.level = level; S.goal = ans.goal || 'fun'; S.placed = true;
      const p = D.paths.find(x=>x.id===pathId);
      S.mode = p.mode; S.audioRate = p.mode==='seniors' ? 0.7 : (p.mode==='kids' ? 0.85 : 0.9);
      save(); applyChrome();
      host.innerHTML='';
      host.appendChild(card('<h1 style="margin-top:0">مسارك جاهز</h1>'+
        '<div class="center" style="font-size:2.4em">'+p.icon+'</div>'+
        '<h2 class="center">'+p.title+'</h2>'+
        '<p class="center"><span class="pill">المستوى '+level+'</span> <span class="pill">'+({fun:'للمتعة',study:'للدراسة',work:'للعمل',travel:'للسفر',topik:'TOPIK'})[S.goal]+'</span></p>'+
        '<p class="muted">'+p.desc+'</p>'+
        '<button class="btn primary block" id="go">يلا نبداو</button>'));
      host.querySelector('#go').onclick=()=>go('home');
    }
    draw();
  };

  // ---------- PATHS ----------
  routes.paths = function(host){
    host.appendChild(h('h1',null,'المسارات'));
    D.paths.forEach(p=>{
      const c = card('<div class="row"><div style="font-size:1.8em">'+p.icon+'</div><div style="flex:1"><h3 style="margin:0">'+p.title+'</h3><div class="muted">'+p.desc+'</div></div>'+(S.path===p.id?'<span class="pill good">مسارك</span>':'')+'</div>'+
        '<ul class="muted" style="margin:8px 0 0;padding-inline-start:18px">'+p.bullets.map(b=>'<li>'+b+'</li>').join('')+'</ul>');
      c.classList.add('tap');
      c.onclick = ()=>{ S.path=p.id; S.mode=p.mode; save(); applyChrome(); toast('تبدل المسار: '+p.title); render(); };
      host.appendChild(c);
    });
  };

  // expose
  window.KM = {
    speak, toast, get state(){ return S; }, save, addXp, learnWord,
    setRate(r){ S.audioRate=r; save(); },
    get audio(){ return audio; },
    get autoSpeak(){ return S.autoSpeak; },
    render
  };
  // continue in app2.js
  window.KM_routes = routes; window.KM_host = app; window.KM_go = go; window.KM_h = h; window.KM_card = card; window.KM_D = D; window.KM_T = T; window.KM_G = G;
  window.KM_S = ()=>S; window.KM_SAVE = save; window.KM_APPLY = applyChrome; window.KM_TOAST = toast;
  document.addEventListener('DOMContentLoaded', init);
  function watchEmoji(){
    if(!window.MutationObserver) return;
    const obs = new MutationObserver(muts=>{
      muts.forEach(m=>{ m.addedNodes && m.addedNodes.forEach(nd=>{ if(nd.nodeType===1 && !nd.classList.contains('ic-svg')) swapEmoji(nd); }); });
    });
    obs.observe(app, {childList:true, subtree:true});
  }
  function init(){
    applyChrome(); render(); loadVoices(); watchEmoji();
    document.querySelectorAll('#nav [data-ic]').forEach(el=>{ if(window.I) el.innerHTML = window.I(el.dataset.ic,20); });
    $('#btnTheme').onclick=()=>{ S.theme = S.theme==='dark'?'light':'dark'; save(); applyChrome(); };
    $('#btnFont').onclick=cycleFont;
    $('#btnMode').onclick=cycleMode;
    document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.r));
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
})();
