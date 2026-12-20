/* KOREAN MASTER — screens: lessons, hangul, games, progress, tutor, settings. */
(function () {
  const routes = window.KM_routes, D = window.KM_D, T = window.KM_T, G = window.KM_G;
  const h = window.KM_h, card = window.KM_card, go = window.KM_go;
  const S = () => window.KM_S(), save = window.KM_SAVE, toast = window.KM_TOAST;

  function wordRow(w, opts){
    const row = h('div','word','<div class="em">'+(w.emoji||'🔹')+'</div><div class="meta"><div class="ko">'+w.ko+'</div>'+
      '<div class="muted ko">'+w.rr+'</div><div class="ar">'+w.ar+'</div></div>'+
      '<button class="speak" title="سمع">🔊</button>');
    row.querySelector('.speak').onclick = ()=>{ if (window.KM.speak(w.ko)) { window.KM.learnWord(w.ko); } };
    return row;
  }

  // ---------- LESSONS LIST ----------
  routes.lessons = function(host){
    host.appendChild(h('h1',null,'الدروس'));
    host.appendChild(h('p','muted','6 دروس كاملة: مفردات، جمل، تمرين واختبار. كل درس كيتسجل فالتقدم ديالك.'));
    D.lessons.forEach(l=>{
      const st = S().lessons[l.id] || {};
      const c = card('<div class="row"><div style="font-size:1.6em">'+l.icon+'</div><div style="flex:1"><h3 style="margin:0">'+l.title+'</h3>'+
        '<div class="muted">'+l.goal+'</div></div>'+(st.done?'<span class="pill good">مكتمل</span>':'<span class="pill">'+l.level+'</span>')+'</div>');
      c.classList.add('tap'); c.onclick=()=>go('lesson', l.id);
      host.appendChild(c);
    });
    const c = card('<h3 style="margin-top:0">المعلم (قواعد)</h3><p class="muted">شرح القواعد وتصحيح الجمل بقواعد مكتوبة، بلا ذكاء اصطناعي.</p><button class="btn block" id="t">فتح المعلم</button>');
    host.appendChild(c); c.querySelector('#t').onclick=()=>go('tutor');
  };

  // ---------- ONE LESSON ----------
  routes.lesson = function(host, id){
    const l = D.lessons.find(x=>x.id===id);
    if (!l) { host.appendChild(card('الدرس ما كاينش')); return; }
    host.appendChild(h('h1',null,l.icon+' '+l.title));
    host.appendChild(h('p','muted',l.goal));

    // flashcards: big Korean word, romanization, Arabic, speaker + repeat/next
    host.appendChild(h('h2',null,'بطاقات'));
    const fcWords = [];
    l.vocab.forEach(v=>D.vocab[v].forEach(w=>fcWords.push(w)));
    window.KM_flashcards(fcWords.slice(0,10), host);
    const spk = card('<button class="btn primary block" id="spk">🎤 تحدث الآن (تمرين النطق)</button>');
    host.appendChild(spk); spk.querySelector('#spk').onclick=()=>go('speak');

    // vocab
    host.appendChild(h('h2',null,'المفردات'));
    l.vocab.forEach(v=>{
      D.vocab[v].forEach(w=>host.appendChild(wordRow(w)));
    });

    // sentences
    host.appendChild(h('h2',null,'جمل نموذجية'));
    l.sentences.forEach(s=>{
      const c = card('<div class="ko" style="font-size:1.15em;font-weight:700">'+s.ko+'</div><div class="muted ko">'+s.rr+'</div><div>'+s.ar+'</div>');
      const b = h('button','speak','🔊'); b.onclick=()=>window.KM.speak(s.ko);
      c.appendChild(b);
      host.appendChild(c);
    });

    // grammar
    host.appendChild(h('h2',null,'القاعدة'));
    (l.grammar||[]).forEach(k=>{
      const g = D.grammar[k]; if(!g) return;
      host.appendChild(card('<h3 style="margin-top:0">'+g.title+'</h3><p>'+g.body+'</p>'+
        g.ex.map(e=>'<div class="muted"><span class="ko">'+e.ko+'</span> — '+e.ar+'</div>').join('')));
    });

    // exercise
    host.appendChild(h('h2',null,'تمرين'));
    const ex = h('div'); host.appendChild(ex);
    G.start('order', ex, {path:S().path, onDone:(ok,total)=>{
      ex.innerHTML='<div class="card center"><h3>خلصت التمرين</h3><div class="pill '+(ok===total?'good':'warn')+'">'+N(ok,total)+'</div><button class="btn primary" id="nq">التالي: الاختبار</button></div>';
      ex.querySelector('#nq').onclick=()=>quizBox.scrollIntoView({behavior:'smooth'});
      record('order',ok,total);
    }});

    // quiz
    host.appendChild(h('h2',null,'اختبار قصير'));
    const quizBox = h('div'); host.appendChild(quizBox);
    runQuiz(quizBox, l);

    // complete
    const done = h('div'); host.appendChild(done);
    function renderDone(){
      const st = S().lessons[l.id]||{};
      done.innerHTML='';
      if (st.done) done.appendChild(card('<div class="row" style="justify-content:space-between"><span>✓ الدرس مكتمل</span><span class="pill good">'+N(st.score,l.quiz.length)+'</span></div>'));
      else done.appendChild(card('<div class="muted">كمّل الاختبار باش يتسجل الدرس.</div>'));
    }
    renderDone();
    host.addEventListener('lesson-done', renderDone);

    function record(kind, ok, total){
      const s = S(); s.scores[kind] = s.scores[kind]||{ok:0,total:0};
      s.scores[kind].ok += ok; s.scores[kind].total += total;
      s.xp += ok*5; save();
    }

    function runQuiz(box, lesson){
      let i=0, ok=0;
      function step(){
        box.innerHTML='';
        if (i>=lesson.quiz.length){
          const st = S().lessons[lesson.id] || {};
          st.score = Math.max(st.score||0, ok); st.done = true;
          S().lessons[lesson.id] = st; save();
          box.appendChild(card('<div class="center"><h3>نتيجة الاختبار: '+N(ok,lesson.quiz.length)+'</h3>'+
            '<p class="muted">'+ (ok>=lesson.quiz.length-1 ? 'مزيان بزاف 👏' : 'عاود الدرس ولا جرب الألعاب باش تثبت.') +'</p>'+
            '<button class="btn primary block" id="back">رجع للدروس</button></div>'));
          box.querySelector('#back').onclick=()=>go('lessons');
          host.dispatchEvent(new Event('lesson-done'));
          return;
        }
        const q = lesson.quiz[i];
        box.appendChild(card('<div class="pill">سؤال '+N(i+1,lesson.quiz.length)+'</div><h3>'+q.q+'</h3>'));
        const opts = h('div','opts');
        q.options.forEach((o,idx)=>{
          const b = h('button','opt', (o.indexOf('')>=0?'':'') + '<span class="ko">'+o+'</span>');
          b.onclick=()=>{
            opts.querySelectorAll('button').forEach(x=>x.disabled=true);
            if(idx===q.a){b.classList.add('ok');ok++;}else{b.classList.add('no');opts.children[q.a].classList.add('ok');}
            setTimeout(()=>{i++;step();},800);
          };
          opts.appendChild(b);
        });
        box.appendChild(opts);
      }
      step();
    }
  };

  // ---------- HANGUL ----------
  const SYLS = [
    {ko:'가',rr:'ga',parts:'ㄱ + ㅏ'},{ko:'나',rr:'na',parts:'ㄴ + ㅏ'},{ko:'다',rr:'da',parts:'ㄷ + ㅏ'},
    {ko:'라',rr:'ra',parts:'ㄹ + ㅏ'},{ko:'마',rr:'ma',parts:'ㅁ + ㅏ'},{ko:'바',rr:'ba',parts:'ㅂ + ㅏ'},
    {ko:'사',rr:'sa',parts:'ㅅ + ㅏ'},{ko:'아',rr:'a',parts:'ㅇ + ㅏ'},{ko:'자',rr:'ja',parts:'ㅈ + ㅏ'},
    {ko:'차',rr:'cha',parts:'ㅊ + ㅏ'},{ko:'카',rr:'ka',parts:'ㅋ + ㅏ'},{ko:'타',rr:'ta',parts:'ㅌ + ㅏ'},
    {ko:'파',rr:'pa',parts:'ㅍ + ㅏ'},{ko:'하',rr:'ha',parts:'ㅎ + ㅏ'},{ko:'고',rr:'go',parts:'ㄱ + ㅗ'},
    {ko:'누',rr:'nu',parts:'ㄴ + ㅜ'},{ko:'미',rr:'mi',parts:'ㅁ + ㅣ'},{ko:'밥',rr:'bap',parts:'ㅂ + ㅏ + ㅂ'},
    {ko:'집',rr:'jip',parts:'ㅈ + ㅣ + ㅂ'},{ko:'물',rr:'mul',parts:'ㅁ + ㅜ + ㄹ'},{ko:'한',rr:'han',parts:'ㅎ + ㅏ + ㄴ'},
    {ko:'글',rr:'geul',parts:'ㄱ + ㅡ + ㄹ'}
  ];

  function strokeBox(ch){
    const strokes = (window.KM_STROKES||{})[ch];
    if(!strokes || !strokes.length) return null;
    const box = h('div','card');
    box.innerHTML = '<div class="muted center">ترتيب الكتابة ('+strokes.length+' خطوات)</div>'+
      '<svg viewBox="0 0 100 100" width="180" height="180" style="display:block;margin:6px auto;background:var(--surface2);border-radius:14px">'+
      '<rect x="2" y="2" width="96" height="96" fill="none" stroke="var(--line)" stroke-width="1"/>'+
      '<line x1="50" y1="2" x2="50" y2="98" stroke="var(--line)" stroke-width=".7" stroke-dasharray="3 3"/>'+
      '<line x1="2" y1="50" x2="98" y2="50" stroke="var(--line)" stroke-width=".7" stroke-dasharray="3 3"/>'+
      strokes.map((d,i)=>'<path class="stk" data-i="'+i+'" d="'+d+'" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>').join('')+
      '</svg>'+
      '<div class="row" style="justify-content:center;gap:8px"><button class="btn" id="nextS">خطوة</button><button class="btn primary" id="allS">الكل</button><button class="btn ghost" id="resetS">عاود</button></div>'+
      '<div class="muted center" id="scount" style="margin-top:6px">0 / '+strokes.length+'</div>';
    let shown = 0;
    const paint = ()=>{ box.querySelectorAll('.stk').forEach(p=>{ p.setAttribute('opacity', (+p.dataset.i < shown) ? '1' : '0'); }); box.querySelector('#scount').textContent = shown+' / '+strokes.length; };
    box.querySelector('#nextS').onclick=()=>{ if(shown<strokes.length) shown++; paint(); };
    box.querySelector('#allS').onclick=()=>{ shown=strokes.length; paint(); };
    box.querySelector('#resetS').onclick=()=>{ shown=0; paint(); };
    return box;
  }

  routes.hangul = function(host){
    host.appendChild(h('h1',null,'الأبجدية الكورية (한글)'));
    host.appendChild(h('div','banner info','ملاحظة مهمة: «한» ماشي حرف، هي <b>مقطع</b> مركب من ㅎ + ㅏ + ㄴ. الحروف هي السواكن وحروف العلة لتحت، والمقاطع عندها قسم بوحدها.'));
    host.appendChild(h('p','muted','14 ساكن + 5 سواكن مشددة + 12 حرف علة. اضغط على أي حرف باش تشوف ترتيب الكتابة وتسمع النطق.'));

    const groups = [
      {t:'الحروف الساكنة (자음)', list:D.consonants},
      {t:'السواكن المشددة', list:D.tense},
      {t:'حروف العلة (모음)', list:D.vowels},
      {t:'حروف العلة المركبة', list:D.compoundVowels}
    ];
    groups.forEach(g=>{
      host.appendChild(h('h2',null,g.t));
      const grid = h('div','grid3');
      g.list.forEach(x=>{
        const b = h('button','letter','<span class="ko">'+x.ch+'</span><small>'+(x.rr||'')+'</small>');
        b.onclick=()=>openLetter(x);
        grid.appendChild(b);
      });
      host.appendChild(grid);
    });

    host.appendChild(h('h2',null,'المقاطع (음절)'));
    host.appendChild(h('p','muted','المقطع كيتكوّن من ساكن + حرف علة (+ ساكن فالنهاية). ما كتقراش الحروف بوحدها فالكلمة، كتقرا المقاطع.'));
    const syl = h('div','syl');
    SYLS.forEach(x=>{
      const b = h('button',null,'<span class="ko">'+x.ko+'</span><small class="muted" style="display:block;font-size:.38em">'+x.rr+'</small>');
      b.onclick=()=>{ window.KM.speak(x.ko); toast(x.parts); };
      syl.appendChild(b);
    });
    host.appendChild(syl);

    function openLetter(x){
      host.innerHTML='';
      const back = h('button','btn ghost','↩️ رجع للأبجدية');
      back.onclick=()=>go('hangul');
      host.appendChild(back);
      host.appendChild(h('h1',null,'<span class="ko">'+(x.name || x.ch)+'</span>'));
      const info = card('<div class="center"><div class="bigko ko">'+x.ch+'</div>'+
        (x.name?'<div class="ko" style="font-size:1.15em">'+x.name+'</div>':'')+
        (x.rr?'<div class="muted ko">'+x.rr+'</div>':'')+
        (x.sound?'<div>الصوت: '+x.sound+'</div>':'')+
        (x.ar?'<div>بالعربية: '+x.ar+'</div>':'')+
        (x.tip?'<div class="muted">'+x.tip+'</div>':'')+
        '<button class="btn primary" id="s" style="margin-top:10px">🔊 سمع النطق</button></div>');
      host.appendChild(info);
      info.querySelector('#s').onclick=()=>window.KM.speak(x.ch);
      const sb = strokeBox(x.ch);
      if (sb) host.appendChild(sb);
      else host.appendChild(card('<div class="muted">ترتيب الكتابة ماشي متوفر لهاد الحرف فهاد النسخة.</div>'));
      host.appendChild(card('<button class="btn primary block" id="pr">✍️ تمرين كتابة الحرف</button>'));
      host.querySelector('#pr').onclick=()=>{ const st=h('div'); host.appendChild(st); G.start('trace', st, {path:S().path, onDone:(o,t)=>{ st.innerHTML='<div class="card center"><h3>'+o+' / '+t+'</h3></div>'; }}); };
      window.KM.speak(x.ch);
    }
  };

  // ---------- GAMES ----------
  routes.games = function(host){
    host.appendChild(h('h1',null,'الألعاب'));
    host.appendChild(h('p','muted','5 أنواع. كل جولة 8 أسئلة وكتربح XP.'));
    const box = h('div'); 
    G.types.forEach(t=>{
      const c = card('<div class="row"><div style="font-size:1.5em">'+t.icon+'</div><div style="flex:1"><h3 style="margin:0">'+t.title+'</h3><div class="muted">'+t.desc+'</div></div><button class="btn primary">لعب</button></div>');
      c.querySelector('button').onclick=()=>startGame(t.id);
      host.appendChild(c);
    });
    host.appendChild(box);
    function startGame(id){
      box.innerHTML='';
      const stage = h('div'); box.appendChild(stage);
      box.scrollIntoView({behavior:'smooth'});
      G.start(id, stage, {path:S().path, onDone:(ok,total)=>{
        const s=S(); s.games[id]=s.games[id]||{ok:0,total:0}; s.games[id].ok+=ok; s.games[id].total+=total;
        s.xp += ok*4; save();
        stage.innerHTML='<div class="card center"><h3>خلصت الجولة</h3><div class="pill '+(ok===total?'good':'warn')+'">'+N(ok,total)+'</div>'+
          '<p class="muted">ربحت '+ok*4+' XP</p><button class="btn primary block" id="again">عاود</button><button class="btn ghost block" id="pr" style="margin-top:8px">شوف تقدمي</button></div>';
        stage.querySelector('#again').onclick=()=>startGame(id);
        stage.querySelector('#pr').onclick=()=>go('progress');
      }});
    }
  };

  // ---------- PROGRESS ----------
  routes.progress = function(host){
    const s = S();
    host.appendChild(h('h1',null,'تقدمي'));
    const done = Object.keys(s.lessons).filter(k=>s.lessons[k]&&s.lessons[k].done).length;
    const words = Object.keys(s.words).length;
    const pct = Math.round(done/D.lessons.length*100);
    const stats = h('div','grid3');
    [['المستوى',s.level],['XP',s.xp],['أيام متتالية',s.streak],['دروس',done+'/'+D.lessons.length],['كلمات',words],['دقايق',s.minutes]].forEach(([k,v])=>{
      stats.appendChild(h('div','stat','<b>'+v+'</b><span>'+k+'</span>'));
    });
    host.appendChild(stats);
    host.appendChild(card('<div class="row" style="justify-content:space-between"><span>نسبة التقدم فالمنهج</span><b>'+pct+'%</b></div><div class="bar" style="margin-top:6px"><i style="width:'+pct+'%"></i></div>'+
      '<div class="row" style="justify-content:space-between;margin-top:10px"><span>كلمات جديدة</span><b>'+words+'</b></div>'+
      '<button class="btn primary block" id="cont" style="margin-top:12px">▶️ كمّل الدرس</button>'));
    host.querySelector('#cont').onclick=()=>{
      const nx = D.lessons.find(l=>!(S().lessons[l.id]&&S().lessons[l.id].done)) || D.lessons[0];
      go('lesson', nx.id);
    };

    // strengths / weaknesses from scores
    const kinds = {quiz:'اختيار المعنى', listen:'الاستماع', match:'المطابقة', order:'ترتيب الجمل', trace:'كتابة الحروف'};
    const rows = Object.keys(kinds).map(k=>{
      const sc = s.scores[k]||s.games[k]||{ok:0,total:0};
      const p = sc.total? Math.round(sc.ok/sc.total*100) : null;
      return {k, p};
    });
    const withData = rows.filter(r=>r.p!==null);
    host.appendChild(h('h2',null,'القوة والضعف'));
    if (!withData.length) host.appendChild(card('<div class="muted">باقي ما لعبش حتى لعبة. جرب واحدة باش يبانو النقاط ديالك.</div>'));
    else {
      withData.sort((a,b)=>b.p-a.p).forEach(r=>{
        const cls = r.p>=70?'good':(r.p>=40?'warn':'bad');
        host.appendChild(card('<div class="row" style="justify-content:space-between"><span>'+kinds[r.k]+'</span><span class="pill '+cls+'">'+r.p+'%</span></div>'));
      });
      const weak = withData.filter(r=>r.p<60);
      host.appendChild(card('<div class="muted">'+(weak.length? 'خاصك تمرين فـ: '+weak.map(w=>kinds[w.k]).join('، ') : 'كل شي مزيان 👌')+'</div>'));
    }

    host.appendChild(h('h2',null,'خطة اليوم'));
    host.appendChild(card('<ul class="muted" style="margin:0;padding-inline-start:18px"><li>درس واحد ('+(D.lessons.find(l=>!(s.lessons[l.id]&&s.lessons[l.id].done))||D.lessons[0]).title+')</li><li>لعبة استماع 3 دقايق</li><li>مراجعة 5 كلمات</li></ul>'));

    const reset = card('<button class="btn ghost block" id="rst">مسح التقدم ديالي</button>');
    host.appendChild(reset);
    reset.querySelector('#rst').onclick=()=>{
      if(confirm('واش متأكد؟ غادي يتمسح كل التقدم من هاد الجهاز.')){
        localStorage.removeItem('km_state_v1'); location.reload();
      }
    };
  };

  // ---------- TUTOR ----------
  routes.tutor = function(host){
    host.appendChild(h('h1',null,'المعلم'));
    host.appendChild(h('div','banner info','هاد المعلم كيخدم بقواعد مكتوبة (بلا ذكاء اصطناعي، بلا API مدفوع). كيشرح القواعد اللي فالمنهج وكيصحح الجمل حسب قواعد ثابتة. ما كيديرش محادثة حرة.'));

    const chat = h('div','chat');
    host.appendChild(chat);
    function say(text, who){
      chat.appendChild(h('div','msg '+(who==='u'?'u':'t'), text));
      chat.scrollIntoView({behavior:'smooth',block:'end'});
    }
    say('سولني على شي قاعدة: 은/는، 이/가، 있습니다/입니다، 있어요، -에، -에서، -까지، 주세요، 얼마예요، 어디예요، ولا الأرقام.');

    const chips = h('div','row wrap');
    ['الفرق بين 은 و 는','إيمتى نستعمل 이/가','كيفاش نقول عندي','الأرقام الكورية'].forEach(q=>{
      const b = h('button','pill',q); b.onclick=()=>ask(q); chips.appendChild(b);
    });
    host.appendChild(chips);

    const form = h('div','row');
    form.innerHTML='<input id="q" placeholder="اكتب سؤالك…" style="flex:1;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--text);padding:0 12px;font-family:inherit">'+
      '<button class="btn primary" id="send">سول</button>';
    host.appendChild(form);
    form.querySelector('#send').onclick=()=>{ const v=form.querySelector('#q').value.trim(); if(v){ ask(v); form.querySelector('#q').value=''; } };
    form.querySelector('#q').addEventListener('keydown',e=>{ if(e.key==='Enter'){ form.querySelector('#send').click(); }});

    function ask(text){
      say(text,'u');
      const r = T.answer(text);
      let html = '<b>'+r.title+'</b><br>'+r.body;
      if (r.ex && r.ex.length) html += '<br><br>' + r.ex.map(e=>'<span class="ko">'+e.ko+'</span> — '+e.ar).join('<br>');
      say(html,'t');
    }

    // correction
    host.appendChild(h('h2',null,'صحح جملتي'));
    host.appendChild(h('p','muted','كتب جملة كورية وقلي واش فيها خطأ فالقواعد (الجزئيات، النهاية المهذبة، المسافات).'));
    const cf = h('div');
    cf.innerHTML='<textarea id="sent" rows="3" dir="ltr" placeholder="저는 학생이에요" style="width:100%;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--text);padding:10px;font-family:inherit;font-size:1em"></textarea>'+
      '<button class="btn primary block" id="chk" style="margin-top:8px">صحح</button><div id="res" style="margin-top:10px"></div>';
    host.appendChild(cf);
    cf.querySelector('#chk').onclick=()=>{
      const v = cf.querySelector('#sent').value.trim();
      const res = cf.querySelector('#res');
      if(!v){ res.innerHTML='<div class="muted">كتب شي جملة عافاك.</div>'; return; }
      res.innerHTML = checkSentence(v).map(x=>'<div class="card" style="margin:6px 0"><span class="pill '+(x.ok?'good':'warn')+'">'+(x.ok?'مزيان':'شوف')+'</span> '+x.msg+'</div>').join('');
    };

    function checkSentence(s){
      const out=[];
      const last = s.trim().split(/\s+/).pop()||'';
      const polite = /(요|입니다|이에요|예요|니다|까|세요)$/.test(last);
      out.push({ok:polite, msg: polite? 'النهاية مهذبة ✓' : 'النهاية ماشي مهذبة. زيد «-요» ولا استعمل «-입니다».'});
      // particles
      const words = s.trim().split(/\s+/);
      words.forEach(w=>{
        const m = w.match(/(은|는|이|가|을|를)$/);
        if(!m) return;
        const p = m[1];
        const stem = w.slice(0,-1);
        const hb = T.hasBatchim(stem);
        if (hb===null) return;
        if ((p==='은'||p==='이'||p==='을') && !hb) out.push({ok:false,msg:'«'+w+'»: «'+p+'» كتحط من بعد حرف ساكن، و«'+stem+'» سالا بحرف متحرك. خاصك '+(p==='은'?'는':p==='이'?'가':'를')+'.'});
        if ((p==='는'||p==='가'||p==='를') && hb) out.push({ok:false,msg:'«'+w+'»: «'+p+'» كتحط من بعد حرف متحرك، و«'+stem+'» سالا بحرف ساكن. خاصك '+(p==='는'?'은':p==='가'?'이':'을')+'.'});
        else if ((p==='은'&&hb)||(p==='는'&&!hb)||(p==='이'&&hb)||(p==='가'&&!hb)) out.push({ok:true,msg:'«'+w+'»: الجزئية صحيحة ✓'});
      });
      if (s.includes('저') && !/는|가/.test(s)) out.push({ok:false,msg:'مع «저» غالبا كتزيد «는» ولا «가» (저는 / 제가).'});
      if (/입니다$/.test(last) && /이에요$/.test(last)) out.push({ok:false,msg:'ما تجمعش بين «입니다» و«이에요».'});
      return out;
    }
  };

  // ---------- SETTINGS ----------
  routes.settings = function(host){
    const s = S();
    host.appendChild(h('h1',null,'الإعدادات'));
    host.appendChild(card('<h3 style="margin-top:0">الواجهة</h3>'+
      '<div class="row wrap"><button class="btn" id="m1">بالغين</button><button class="btn" id="m2">أطفال</button><button class="btn" id="m3">كبار السن</button></div>'+
      '<p class="muted">«كبار السن» = خط أكبر، أزرار أوسع، وصوت أبطأ بلا مؤقتات.</p>'));
    host.querySelector('#m1').onclick=()=>{s.mode='adults';s.audioRate=0.9;save();window.KM_APPLY();toast('واجهة البالغين');};
    host.querySelector('#m2').onclick=()=>{s.mode='kids';s.audioRate=0.85;save();window.KM_APPLY();toast('واجهة الأطفال');};
    host.querySelector('#m3').onclick=()=>{s.mode='seniors';s.audioRate=0.7;save();window.KM_APPLY();toast('واجهة كبار السن');};

    host.appendChild(card('<h3 style="margin-top:0">الصوت</h3>'+
      '<div id="voiceState" class="muted">كنقلب على صوت كوري…</div>'+
      '<label class="muted" style="display:block;margin-top:10px">سرعة الصوت: <b id="rv">'+s.audioRate.toFixed(2)+'</b></label>'+
      '<input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="'+s.audioRate+'" style="width:100%">'+
      '<div class="row" style="margin-top:8px"><button class="btn" id="test">🔊 جرب: 안녕하세요</button><button class="btn ghost" id="auto">'+(s.autoSpeak?'الصوت التلقائي: خدام':'الصوت التلقائي: مطفي')+'</button></div>'));
    host.querySelector('#rate').oninput=(e)=>{ s.audioRate=parseFloat(e.target.value); host.querySelector('#rv').textContent=s.audioRate.toFixed(2); save(); };
    host.querySelector('#test').onclick=()=>window.KM.speak('안녕하세요', s.audioRate);
    host.querySelector('#auto').onclick=(e)=>{ s.autoSpeak=!s.autoSpeak; save(); e.target.textContent = s.autoSpeak?'الصوت التلقائي: خدام':'الصوت التلقائي: مطفي'; };
    setTimeout(()=>{ const el=host.querySelector('#voiceState'); const a=window.KM.audio; if(el) el.textContent = a.ready? ('صوت كوري: '+a.ko.name) : 'ما كاينش صوت كوري فهاد الجهاز — الأزرار ديال 🔊 ما غاديش تخرج صوت.'; },300);

    host.appendChild(card('<h3 style="margin-top:0">المظهر</h3><div class="row wrap"><button class="btn" id="lt">نهاري</button><button class="btn" id="dk">ليلي</button><button class="btn" id="fs">حجم الخط ('+Math.round(s.fontScale*100)+'%)</button></div>'));
    host.querySelector('#lt').onclick=()=>{s.theme='light';save();window.KM_APPLY();};
    host.querySelector('#dk').onclick=()=>{s.theme='dark';save();window.KM_APPLY();};
    host.querySelector('#fs').onclick=()=>{ const steps=[1,1.15,1.3,1.45]; const i=steps.indexOf(s.fontScale); s.fontScale=steps[(i+1)%steps.length]; save(); window.KM_APPLY(); host.querySelector('#fs').textContent='حجم الخط ('+Math.round(s.fontScale*100)+'%)'; };

    host.appendChild(card('<h3 style="margin-top:0">حسابي</h3><p class="muted">التقدم محفوظ فهاد الجهاز فقط (localStorage). ما كاينش حساب ولا مزامنة فالنسخة الأولى.</p>'+
      '<button class="btn ghost block" id="re">عاود اختبار تحديد المستوى</button>'));
    host.querySelector('#re').onclick=()=>{ s.placed=false; save(); go('placement'); };

    host.appendChild(card('<h3 style="margin-top:0">حسابي</h3><button class="btn block" id="prof">👤 ملفي وإعداداتي</button><button class="btn block" id="ach" style="margin-top:8px">🏆 الإنجازات</button><button class="btn block" id="par" style="margin-top:8px">👨‍👩‍👧 لوحة الوالدين</button>'));
    host.querySelector('#prof').onclick=()=>go('profile');
    host.querySelector('#ach').onclick=()=>go('achievements');
    host.querySelector('#par').onclick=()=>go('parents');

    host.appendChild(card('<h3 style="margin-top:0">الخصوصية</h3><p class="muted" style="margin-top:0">ما كنجمعو حتى شي معلومة. كل التقدم فالجهاز بوحدو.</p>'+
      '<button class="btn block" id="pv">🔒 صفحة الخصوصية وإشعار ولي الأمر</button>'+
      '<button class="btn red block" id="wipe" style="margin-top:8px">🗑️ امسح كل البيانات</button>'));
    host.querySelector('#pv').onclick=()=>go('privacy');
    host.querySelector('#wipe').onclick=async()=>{
      if(!confirm('واش متأكد؟ غادي يتمسح كل التقدم من هاد الجهاز.')) return;
      await window.KM_wipeAll();
      toast('تمسح كلشي. غادي يعاود يحمّل…');
      setTimeout(()=>location.reload(),1200);
    };

    host.appendChild(card('<h3 style="margin-top:0">المصادر</h3>'+D.sources.map(x=>'<div class="src">• '+x.t+' — <a href="'+x.u+'" target="_blank" rel="noopener">'+x.u+'</a></div>').join('')));
    host.appendChild(card('<h3 style="margin-top:0">تثبيت التطبيق فالتيليفون</h3>'+
      '<p class="muted" style="margin-top:0"><b>أندرويد (Chrome):</b> منيو ⋮ → «إضافة إلى الشاشة الرئيسية» ولا «تثبيت التطبيق».</p>'+
      '<p class="muted"><b>آيفون (Safari):</b> زر المشاركة → «إضافة إلى الشاشة الرئيسية».</p>'+
      '<p class="muted">من بعد كيتفتح بحال تطبيق عادي، وكيخدم بلا إنترنت بعد أول مرة.</p>'));

    host.appendChild(card('<h3 style="margin-top:0">التكلفة</h3><p class="muted">0 درهم: استضافة ثابتة مجانية، بلا API، بلا قاعدة بيانات، بلا إعلانات. الصوت كيجي من المتصفح (Web Speech API).</p>'));
  };

  // settings route reachable from header long-press? add to nav-less access:
  window.KM_routes.settings = routes.settings;
})();
