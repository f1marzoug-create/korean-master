/* KOREAN MASTER — profile & settings, parents panel (PIN), achievements, CEFR sub-levels. */
(function () {
  const routes = window.KM_routes, D = window.KM_D, G = window.KM_G;
  const h = window.KM_h, card = window.KM_card, go = window.KM_go;
  const S = () => window.KM_S(), save = window.KM_SAVE, toast = window.KM_TOAST;

  // ---------- PIN (local, hashed) ----------
  function hex(buf){ return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join(''); }
  function fallbackHash(str){ let x=0; for(let i=0;i<str.length;i++){ x=(x*31+str.charCodeAt(i))|0; } return 'fb'+(x>>>0).toString(16); }
  async function hashPin(pin, salt){
    const data = salt + ':' + pin;
    try {
      if (window.crypto && crypto.subtle && crypto.subtle.digest) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
        return 'sha256:' + hex(buf);
      }
    } catch(e){}
    return fallbackHash(data);
  }
  function newSalt(){ try{ const a=new Uint8Array(8); crypto.getRandomValues(a); return hex(a.buffer); }catch(e){ return String(Date.now()); } }

  function pinSet(){ const s=S(); return !!(s.parentPin && s.parentPin.hash); }
  async function verifyPin(pin){
    const p = S().parentPin; if(!p) return false;
    const hv = await hashPin(pin, p.salt);
    return hv === p.hash;
  }

  // ---------- PROFILE ----------
  routes.profile = function(host){
    const s = S();
    const path = D.paths.find(p=>p.id===s.path) || D.paths[3];
    host.appendChild(h('h1',null,'ملفي وإعداداتي'));

    host.appendChild(card('<div class="row" style="justify-content:space-between"><div><div class="muted">المسار العمري</div><h3 style="margin:2px 0">'+path.icon+' '+path.title+'</h3></div><div class="center"><b style="font-size:1.4em">'+s.xp+'</b><div class="muted">XP</div></div></div>'+
      '<div class="row wrap" style="margin-top:8px"><span class="pill">المستوى '+s.level+'</span><span class="pill">'+({fun:'للمتعة',study:'للدراسة',work:'للعمل',travel:'للسفر',topik:'TOPIK'})[s.goal]+'</span><span class="pill">'+s.streak+' يوم</span></div>'+
      '<button class="btn ghost block" id="chPath" style="margin-top:10px">بدّل المسار العمري</button>'));
    host.querySelector('#chPath').onclick=()=>go('paths');

    // CEFR sub-levels (adults path only)
    if (s.path==='adults') {
      const lv = card('<h3 style="margin-top:0">المستوى داخل مسار البالغين</h3><p class="muted" style="margin-top:0">المسارات العمرية بقات هي المستوى الأول، وهاذي مستويات داخلية.</p>');
      const row = h('div','row wrap');
      ['A1','A2','B1','B2','C1','C2'].forEach(x=>{
        const b=h('button','pill'+(s.sublevel===x?' sel':''),x);
        b.onclick=()=>{ s.sublevel=x; save(); toast('المستوى: '+x); render(); };
        row.appendChild(b);
      });
      lv.appendChild(row);
      lv.appendChild(h('div','muted','المستوى الحالي: <b>'+(s.sublevel||'A1')+'</b>'));
      const rq = h('button','btn primary block','🧪 اختبار مراجعة للمستوى '+(s.sublevel||'A1'));
      rq.onclick=()=>go('review');
      lv.appendChild(rq);
      host.appendChild(lv);
    }

    // daily goal
    host.appendChild(card('<h3 style="margin-top:0">الهدف اليومي</h3><div class="row wrap" id="goalRow"></div>'));
    [5,10,15,20,30].forEach(m=>{
      const b=h('button','pill'+(s.dailyGoal===m?' sel':''),m+' دقايق');
      b.onclick=()=>{ s.dailyGoal=m; save(); toast('الهدف: '+m+' دقايق'); go('profile'); };
      host.querySelector('#goalRow').appendChild(b);
    });

    // audio
    host.appendChild(card('<h3 style="margin-top:0">سرعة الصوت</h3>'+
      '<label class="muted">السرعة: <b id="rv">'+s.audioRate.toFixed(2)+'</b></label>'+
      '<input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="'+s.audioRate+'" style="width:100%">'+
      '<button class="btn block" id="test">🔊 جرب النطق</button>'));
    host.querySelector('#rate').oninput=(e)=>{ s.audioRate=parseFloat(e.target.value); host.querySelector('#rv').textContent=s.audioRate.toFixed(2); save(); };
    host.querySelector('#test').onclick=()=>window.KM.speak('안녕하세요', s.audioRate);

    // font + theme + mode
    host.appendChild(card('<h3 style="margin-top:0">الخط والمظهر والواجهة</h3>'+
      '<div class="row wrap" style="gap:8px"><button class="btn" id="fs">حجم الخط ('+Math.round(s.fontScale*100)+'%)</button>'+
      '<button class="btn" id="lt">نهاري</button><button class="btn" id="dk">ليلي</button></div>'+
      '<div class="row wrap" style="gap:8px;margin-top:10px"><button class="btn" id="m1">بالغين</button><button class="btn" id="m2">أطفال</button><button class="btn" id="m3">كبار السن</button></div>'));
    host.querySelector('#fs').onclick=()=>{ const steps=[1,1.15,1.3,1.45]; const i=steps.indexOf(s.fontScale); s.fontScale=steps[(i+1)%steps.length]; save(); window.KM_APPLY(); go('profile'); };
    host.querySelector('#lt').onclick=()=>{ s.theme='light'; save(); window.KM_APPLY(); };
    host.querySelector('#dk').onclick=()=>{ s.theme='dark'; save(); window.KM_APPLY(); };
    host.querySelector('#m1').onclick=()=>{ s.mode='adults'; s.audioRate=0.9; save(); window.KM_APPLY(); toast('واجهة البالغين'); };
    host.querySelector('#m2').onclick=()=>{ s.mode='kids'; s.audioRate=0.85; save(); window.KM_APPLY(); toast('واجهة الأطفال'); };
    host.querySelector('#m3').onclick=()=>{ s.mode='seniors'; s.audioRate=0.7; save(); window.KM_APPLY(); toast('واجهة كبار السن'); };

    host.appendChild(card('<button class="btn block" id="ach">🏆 الإنجازات</button>'+
      '<button class="btn block" id="par" style="margin-top:8px">👨‍👩‍👧 لوحة الوالدين</button>'+
      '<button class="btn ghost block" id="pv" style="margin-top:8px">🔒 الخصوصية</button>'));
    host.querySelector('#ach').onclick=()=>go('achievements');
    host.querySelector('#par').onclick=()=>go('parents');
    host.querySelector('#pv').onclick=()=>go('privacy');
  };

  // ---------- ACHIEVEMENTS ----------
  const BADGES = [
    {id:'first', t:'أول درس', d:'كمّل درس واحد', ic:'book', test:s=>Object.keys(s.lessons).filter(k=>s.lessons[k].done).length>=1},
    {id:'three', t:'ثلاثة دروس', d:'كمّل 3 دروس', ic:'book', test:s=>Object.keys(s.lessons).filter(k=>s.lessons[k].done).length>=3},
    {id:'all', t:'كل الدروس', d:'كمّل الـ6 دروس', ic:'trophy', test:s=>Object.keys(s.lessons).filter(k=>s.lessons[k].done).length>=6},
    {id:'w10', t:'10 كلمات', d:'سمعت 10 كلمات', ic:'wave', test:s=>Object.keys(s.words).length>=10},
    {id:'w25', t:'25 كلمة', d:'سمعت 25 كلمة', ic:'wave', test:s=>Object.keys(s.words).length>=25},
    {id:'w50', t:'50 كلمة', d:'سمعت 50 كلمة', ic:'flame', test:s=>Object.keys(s.words).length>=50},
    {id:'streak3', t:'3 أيام متتالية', d:'تعلمت 3 أيام ورا بعضهم', ic:'flame', test:s=>s.streak>=3},
    {id:'streak7', t:'7 أيام متتالية', d:'أسبوع كامل', ic:'flame', test:s=>s.streak>=7},
    {id:'perfect', t:'اختبار كامل', d:'جاوبت على كل أسئلة اختبار درس', ic:'check', test:s=>Object.keys(s.lessons).some(k=>{const l=D.lessons.find(x=>x.id===k);return l&&s.lessons[k].score>=l.quiz.length;})},
    {id:'xp100', t:'100 XP', d:'جمعت 100 نقطة', ic:'chart', test:s=>s.xp>=100},
    {id:'xp500', t:'500 XP', d:'جمعت 500 نقطة', ic:'trophy', test:s=>s.xp>=500}
  ];

  routes.achievements = function(host){
    const s = S();
    host.appendChild(h('h1',null,'الإنجازات'));
    const got = BADGES.filter(b=>b.test(s)).length;
    host.appendChild(h('p','muted','ربحت '+got+' من '+BADGES.length+' شارات.'));
    const stats = h('div','grid3');
    [['XP',s.xp],['أيام',s.streak],['كلمات',Object.keys(s.words).length],['دروس',Object.keys(s.lessons).filter(k=>s.lessons[k].done).length],['دقايق',s.minutes||0],['شارات',got]].forEach(([k,v])=>{
      stats.appendChild(h('div','stat','<b>'+v+'</b><span>'+k+'</span>'));
    });
    host.appendChild(stats);
    const grid = h('div','grid2');
    BADGES.forEach(b=>{
      const on = b.test(s);
      const c = card('<div class="center"><div class="ic" style="display:inline-grid;place-items:center;width:52px;height:52px;border-radius:16px;background:'+(on?'var(--blue)':'var(--surface2)')+';color:'+(on?'#fff':'var(--muted)')+'">'+(window.I?window.I(b.ic,24):'')+'</div>'+
        '<h3 style="margin:8px 0 2px;font-size:.95em">'+b.t+'</h3><div class="muted" style="font-size:.8em">'+b.d+'</div>'+
        '<div style="margin-top:6px">'+(on?'<span class="pill good">مفتوحة</span>':'<span class="pill">مقفولة</span>')+'</div></div>');
      grid.appendChild(c);
    });
    host.appendChild(grid);
  };

  // ---------- REVIEW QUIZ (CEFR sub-level) ----------
  routes.review = function(host){
    const s = S(); const lvl = s.sublevel||'A1';
    host.appendChild(h('h1',null,'مراجعة المستوى '+lvl));
    host.appendChild(h('p','muted','اختبار مختلط من المفردات والقواعد. الأسئلة كتتبدل فكل مرة.'));
    const box = h('div'); host.appendChild(box);
    const pool = G.poolFor('adults');
    G.start('quiz', box, {path:'adults', onDone:(ok,total)=>{
      const st=S(); st.review = st.review||{}; st.review[lvl] = {ok:Math.max((st.review[lvl]||{}).ok||0,ok), total}; st.xp += ok*3; save();
      box.innerHTML='<div class="card center"><h3>'+ok+' / '+total+'</h3><p class="muted">'+(ok>=total-1?'مستوى '+lvl+' مزيان 👌':'عاود المراجعة باش تثبت')+'</p><button class="btn primary block" id="ag">عاود</button></div>';
      box.querySelector('#ag').onclick=()=>go('review');
    }});
  };

  // ---------- PARENTS PANEL ----------
  routes.parents = function(host){
    const s = S();
    host.appendChild(h('h1',null,'لوحة الوالدين'));

    if (!pinSet()) {
      host.appendChild(card('<h3 style="margin-top:0">أول مرة: حط رمز PIN ديال 4 أرقام</h3>'+
        '<p class="muted">الرمز كيتخزن فهاد الجهاز مشفّر (SHA-256). ما كيتصيفطش لحتى بلاصة. إلا نسيتيه، الحل الوحيد هو مسح بيانات التطبيق.</p>'+
        '<input id="p1" inputmode="numeric" maxlength="4" placeholder="••••" style="width:100%;font-size:1.6em;text-align:center;letter-spacing:.4em;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--text)">'+
        '<input id="p2" inputmode="numeric" maxlength="4" placeholder="عاود الرمز" style="width:100%;font-size:1.6em;text-align:center;letter-spacing:.4em;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--text);margin-top:8px">'+
        '<div id="msg" class="muted" style="margin-top:8px"></div>'+
        '<button class="btn primary block" id="save" style="margin-top:10px">حفظ الرمز</button>'));
      host.querySelector('#save').onclick=async()=>{
        const a=host.querySelector('#p1').value.trim(), b=host.querySelector('#p2').value.trim();
        const msg=host.querySelector('#msg');
        if(!/^\d{4}$/.test(a)) return msg.textContent='الرمز خاصو يكون 4 أرقام.';
        if(a!==b) return msg.textContent='الجوج رموز ماشي كيفكيف.';
        const salt=newSalt();
        s.parentPin={salt, hash: await hashPin(a, salt), setAt: new Date().toISOString()};
        save(); window.__kmParentUnlocked=true; toast('تسجل الرمز'); go('parents');
      };
      return;
    }

    // unlock
    if (!window.__kmParentUnlocked) {
      host.appendChild(card('<h3 style="margin-top:0">دخل رمز PIN</h3>'+
        '<input id="pin" inputmode="numeric" maxlength="4" placeholder="••••" style="width:100%;font-size:1.6em;text-align:center;letter-spacing:.4em;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--text)">'+
        '<div id="msg" class="muted" style="margin-top:8px"></div>'+
        '<button class="btn primary block" id="un" style="margin-top:10px">دخل</button>'));
      host.querySelector('#un').onclick=async()=>{
        const v=host.querySelector('#pin').value.trim();
        if(await verifyPin(v)){ window.__kmParentUnlocked=true; go('parents'); }
        else { host.querySelector('#msg').textContent='الرمز ماشي صحيح.'; }
      };
      return;
    }

    host.appendChild(h('div','banner info','🔒 كلشي كيبقى فهاد الجهاز: ما كاينش سيرفر، ما كاينش حساب، وما كاينش جمع بيانات.'));
    const st = S();
    const done = Object.keys(st.lessons).filter(k=>st.lessons[k].done).length;

    host.appendChild(card('<h3 style="margin-top:0">وقت الاستعمال اليومي</h3>'+
      '<p class="muted" style="margin-top:0">الحد الحالي: <b>'+(st.parentLimit? st.parentLimit+' دقايق':'بلا حد')+'</b></p>'+
      '<div class="row wrap" id="limRow"></div>'));
    [0,10,15,20,30].forEach(m=>{
      const b=h('button','pill'+(st.parentLimit===m?' sel':''),m?m+' د':'بلا حد');
      b.onclick=()=>{ st.parentLimit=m; save(); go('parents'); };
      host.querySelector('#limRow').appendChild(b);
    });

    host.appendChild(card('<h3 style="margin-top:0">تحكم</h3>'+
      '<div class="row" style="justify-content:space-between"><span>الميكروفون (تحدث الآن)</span><button class="btn" id="tMic">'+(st.micOff?'مطفي':'خدام')+'</button></div>'+
      '<div class="row" style="justify-content:space-between;margin-top:10px"><span>الألعاب</span><button class="btn" id="tGames">'+(st.gamesOff?'مطفية':'خدامة')+'</button></div>'+
      '<div class="row" style="justify-content:space-between;margin-top:10px"><span>دقايق اليوم</span><b>'+(st.minutesToday||0)+'</b></div>'));
    host.querySelector('#tMic').onclick=()=>{ st.micOff=!st.micOff; save(); go('parents'); };
    host.querySelector('#tGames').onclick=()=>{ st.gamesOff=!st.gamesOff; save(); go('parents'); };

    host.appendChild(card('<h3 style="margin-top:0">تقدم الطفل</h3>'+
      '<div class="row" style="justify-content:space-between"><span>الدروس المكتملة</span><b>'+done+' / '+D.lessons.length+'</b></div>'+
      '<div class="row" style="justify-content:space-between"><span>الكلمات</span><b>'+Object.keys(st.words).length+'</b></div>'+
      '<div class="row" style="justify-content:space-between"><span>XP</span><b>'+st.xp+'</b></div>'+
      '<div class="row" style="justify-content:space-between"><span>الأيام المتتالية</span><b>'+st.streak+'</b></div>'));

    host.appendChild(card('<h3 style="margin-top:0">حذف</h3>'+
      '<button class="btn red block" id="wipe">🗑️ امسح كل البيانات (وكيمسح الرمز)</button>'+
      '<p class="muted" style="margin-top:8px">هذا هو نفس مسار استعادة الرمز: إلا نسيتي PIN، امسح كلشي وكتبدا من جديد.</p>'));
    host.querySelector('#wipe').onclick=async()=>{
      if(!confirm('واش متأكد؟ غادي يتمسح كلشي، حتى رمز الوالدين.')) return;
      await window.KM_wipeAll(); location.reload();
    };

    const lo = card('<button class="btn ghost block" id="lock">🔒 سد اللوحة</button>');
    host.appendChild(lo);
    lo.querySelector('#lock').onclick=()=>{ window.__kmParentUnlocked=false; toast('تسدات اللوحة'); go('home'); };
  };

  // ---------- daily time limit enforcement ----------
  setInterval(()=>{
    const s = S();
    if (document.hidden) return;
    const t = new Date().toISOString().slice(0,10);
    if (s.minutesDay !== t) { s.minutesDay = t; s.minutesToday = 0; save(); }
    s.minutesToday = (s.minutesToday||0) + 1; s.minutes = (s.minutes||0) + 1; save();
    if (s.parentLimit && s.minutesToday >= s.parentLimit && !document.querySelector('#timelock')) {
      const d = document.createElement('div');
      d.id='timelock'; d.className='card'; d.style.cssText='position:fixed;inset:auto 12px 88px 12px;z-index:70;text-align:center';
      d.innerHTML='<h3 style="margin-top:0">وقت اليوم كمل</h3><p class="muted">وصلت للحد اللي حددو ولي الأمر ('+s.parentLimit+' دقايق).</p><button class="btn primary" id="unlock">فتح بلوحة الوالدين</button>';
      document.body.appendChild(d);
      d.querySelector('#unlock').onclick=()=>{ d.remove(); go('parents'); };
    }
  }, 60000);
})();
