/* KOREAN MASTER — games. Each game renders into a host element and reports score via onDone(correct,total). */
window.KM_GAMES = (function () {
  const D = window.KM_DATA;
  function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
  function pick(arr,n){return shuffle(arr).slice(0,n);}

  function poolFor(pathId){
    const seen={}, out=[];
    const add=(arr)=>{arr.forEach(w=>{const k=w.ko+'|'+w.ar;if(!seen[k]){seen[k]=1;out.push(w);}});};
    if(pathId==='kids3'){add(D.vocab.animals);add(D.vocab.colors);add(D.vocab.numbersNative);}
    else if(pathId==='kids7'){add(D.vocab.animals);add(D.vocab.colors);add(D.vocab.greetings);add(D.vocab.numbersNative);add(D.vocab.family);}
    else {add(D.vocab.greetings);add(D.vocab.food);add(D.vocab.family);add(D.vocab.travel);add(D.vocab.daily);add(D.vocab.colors);add(D.vocab.numbersSino);add(D.vocab.numbersNative);}
    return out;
  }

  function header(host,title,sub){
    host.innerHTML='';
    const h=el('div','row','<div><h2 style="margin:0">'+title+'</h2><div class="muted">'+sub+'</div></div>');
    host.appendChild(h);
    return host;
  }

  // ---------- 1. meaning quiz ----------
  function quiz(host,pool,onDone){
    const rounds=pick(pool,8); let i=0,ok=0;
    header(host,'اختبار سريع','اختار المعنى الصحيح');
    const stage=el('div'); host.appendChild(stage);
    function step(){
      if(i>=rounds.length) return onDone(ok,rounds.length);
      const w=rounds[i];
      const wrong=pick(pool.filter(x=>x.ar!==w.ar),2);
      const opts=shuffle([w,...wrong]);
      stage.innerHTML='<div class="card center"><div class="pill">سؤال '+N(i+1,rounds.length)+'</div>'+
        '<div class="bigko ko" style="margin:14px 0">'+w.ko+'</div>'+
        '<div class="muted ko">'+w.rr+'</div><button class="btn ghost" id="sp">🔊 سمع</button></div>';
      const box=el('div','opts'); stage.appendChild(box);
      opts.forEach(o=>{
        const b=el('button','opt',o.emoji+' '+o.ar);
        b.onclick=()=>{
          box.querySelectorAll('button').forEach(x=>x.disabled=true);
          if(o.ar===w.ar){b.classList.add('ok');ok++;}else{b.classList.add('no');[...box.children].forEach(c=>{if(c.textContent.includes(w.ar))c.classList.add('ok');});}
          setTimeout(()=>{i++;step();},700);
        };
        box.appendChild(b);
      });
      stage.querySelector('#sp').onclick=()=>window.KM.speak(w.ko);
      if(window.KM.autoSpeak) window.KM.speak(w.ko);
    }
    step();
  }

  // ---------- 2. listening ----------
  function listen(host,pool,onDone){
    const rounds=pick(pool,8); let i=0,ok=0;
    header(host,'الاستماع','سمع الكلمة واختار الكتابة الصحيحة');
    const stage=el('div'); host.appendChild(stage);
    function step(){
      if(i>=rounds.length) return onDone(ok,rounds.length);
      const w=rounds[i];
      const opts=shuffle([w,...pick(pool.filter(x=>x.ko!==w.ko),2)]);
      stage.innerHTML='<div class="card center"><div class="pill">سؤال '+N(i+1,rounds.length)+'</div>'+
        '<button class="btn primary" id="play" style="margin:16px 0;font-size:1.2em">🔊 سمع الكلمة</button>'+
        '<div class="muted" id="hint">اضغط باش تسمع</div></div>';
      const box=el('div','opts'); stage.appendChild(box);
      opts.forEach(o=>{
        const b=el('button','opt','<span class="ko">'+o.ko+'</span>');
        b.onclick=()=>{
          box.querySelectorAll('button').forEach(x=>x.disabled=true);
          if(o.ko===w.ko){b.classList.add('ok');ok++;}else{b.classList.add('no');[...box.children].forEach(c=>{if(c.textContent.trim()===w.ko)c.classList.add('ok');});}
          setTimeout(()=>{i++;step();},800);
        };
        box.appendChild(b);
      });
      stage.querySelector('#play').onclick=()=>window.KM.speak(w.ko);
      window.KM.speak(w.ko);
    }
    step();
  }

  // ---------- 3. matching ----------
  function match(host,pool,onDone){
    const words=pick(pool,5);
    const tiles=shuffle(words.flatMap(w=>[{k:w.ko,id:w.ko,type:'ko'},{k:w.ar,id:w.ko,type:'ar'}]));
    header(host,'المطابقة','وصّل الكلمة الكورية بمعناها');
    const grid=el('div','tiles'); host.appendChild(grid);
    const info=el('div','muted center',''); host.appendChild(info);
    let sel=null,found=0,tries=0;
    tiles.forEach(t=>{
      const b=el('button','tile','<span class="k '+(t.type==='ko'?'ko':'')+'">'+t.k+'</span>');
      b.onclick=()=>{
        if(b.disabled) return;
        if(!sel){sel=b;b.classList.add('sel');if(t.type==='ko')window.KM.speak(t.k);return;}
        if(sel===b){b.classList.remove('sel');sel=null;return;}
        tries++;
        // compare by word id
        const aId=sel.dataset.id, bId=b.dataset.id;
        if(aId===bId && sel.dataset.type!==b.dataset.type){
          sel.classList.remove('sel');sel.classList.add('ok');b.classList.add('ok');
          sel.disabled=true;b.disabled=true;sel=null;found++;
          info.textContent='لقيت '+found+' من '+words.length;
          if(found===words.length) setTimeout(()=>onDone(Math.max(0,words.length-Math.max(0,tries-words.length)),words.length),500);
        }else{
          b.classList.add('no');const s=sel;sel=null;
          setTimeout(()=>{b.classList.remove('no');s.classList.remove('sel');},500);
        }
      };
      b.dataset.id=t.id; b.dataset.type=t.type;
      grid.appendChild(b);
    });
    info.textContent='لقيت 0 من '+words.length;
  }

  // ---------- 4. word order ----------
  function order(host,onDone){
    const items=D.lessons.map(l=>({s:l.sentences[0],l:l})).filter(x=>x.s);
    let i=0,ok=0; const rounds=pick(items,4);
    header(host,'ترتيب الجملة','رتب الكلمات باش تصح الجملة');
    const stage=el('div'); host.appendChild(stage);
    function step(){
      if(i>=rounds.length) return onDone(ok,rounds.length);
      const s=rounds[i].s;
      const target=s.ko.replace(/[.!?]/g,'').trim();
      const words=target.split(/\s+/);
      const bank=shuffle(words);
      const chosen=[];
      stage.innerHTML='<div class="card"><div class="pill">جملة '+N(i+1,rounds.length)+'</div>'+
        '<div class="muted" style="margin:6px 0">'+s.ar+'</div>'+
        '<div id="line" class="card" style="min-height:56px;background:var(--surface2);text-align:center;font-size:1.2em"></div>'+
        '<div id="bank" class="row wrap" style="margin-top:10px"></div>'+
        '<div class="row" style="margin-top:10px"><button class="btn ghost" id="clr">مسح</button><button class="btn primary" id="chk" disabled>تحقق</button></div>'+
        '<div id="fb" class="muted" style="margin-top:8px"></div></div>';
      const line=stage.querySelector('#line'), bankEl=stage.querySelector('#bank'), chk=stage.querySelector('#chk');
      function draw(){
        line.innerHTML=''; chosen.forEach((w,idx)=>{const b=el('button','btn','<span class="ko">'+w+'</span>');b.onclick=()=>{chosen.splice(idx,1);bank.push(w);draw();};line.appendChild(b);});
        bankEl.innerHTML=''; bank.forEach((w,idx)=>{const b=el('button','btn','<span class="ko">'+w+'</span>');b.onclick=()=>{bank.splice(idx,1);chosen.push(w);draw();};bankEl.appendChild(b);});
        chk.disabled=bank.length>0;
        line.style.direction='ltr';
      }
      stage.querySelector('#clr').onclick=()=>{while(chosen.length)bank.push(chosen.pop());draw();};
      chk.onclick=()=>{
        const got=chosen.join(' ');
        const fb=stage.querySelector('#fb');
        if(got===target){fb.innerHTML='<span class="pill good">صحيح ✓</span> <span class="ko">'+target+'</span>';ok++;window.KM.speak(target);setTimeout(()=>{i++;step();},900);}
        else{fb.innerHTML='<span class="pill bad">ماشي هيّا</span> الجواب: <span class="ko">'+target+'</span>';window.KM.speak(target);setTimeout(()=>{i++;step();},1600);}
      };
      draw();
    }
    step();
  }

  // ---------- 5. trace a letter ----------
  function trace(host,onDone){
    const letters=[...D.consonants,...D.vowels].map(x=>x.ch);
    let i=0,ok=0; const rounds=pick(letters,3);
    header(host,'كتابة الحرف','تبّع الحرف بالإصبع داخل الإطار');
    const stage=el('div'); host.appendChild(stage);
    function step(){
      if(i>=rounds.length) return onDone(ok,rounds.length);
      const ch=rounds[i];
      stage.innerHTML='<div class="card"><div class="pill">حرف '+N(i+1,rounds.length)+'</div>'+
        '<div class="center" style="position:relative"><div class="bigko ko" style="position:absolute;inset:0;display:grid;place-items:center;opacity:.13">'+ch+'</div>'+
        '<canvas class="trace" id="cv"></canvas></div>'+
        '<div class="row" style="margin-top:10px"><button class="btn ghost" id="clr">مسح</button><button class="btn primary" id="nx">التالي</button></div>'+
        '<div class="muted" style="margin-top:6px">الرسم هنا للتمرين فقط، ما كاينش تصحيح آلي للخط.</div></div>';
      const cv=stage.querySelector('#cv');
      const ctx=cv.getContext('2d');
      function size(){const r=cv.getBoundingClientRect();cv.width=r.width*2;cv.height=r.height*2;ctx.scale(2,2);ctx.lineWidth=8;ctx.lineCap='round';ctx.strokeStyle=getComputedStyle(document.body).color;}
      size();
      let drawing=false, strokes=0;
      const pos=e=>{const r=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return {x:t.clientX-r.left,y:t.clientY-r.top};};
      cv.addEventListener('pointerdown',e=>{drawing=true;strokes++;const p=pos(e);ctx.beginPath();ctx.moveTo(p.x,p.y);cv.setPointerCapture(e.pointerId);});
      cv.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);ctx.lineTo(p.x,p.y);ctx.stroke();});
      cv.addEventListener('pointerup',()=>{drawing=false;});
      cv.addEventListener('pointercancel',()=>{drawing=false;});
      stage.querySelector('#clr').onclick=()=>{ctx.clearRect(0,0,cv.width,cv.height);strokes=0;};
      stage.querySelector('#nx').onclick=()=>{if(strokes>0)ok++;i++;step();};
      window.KM.speak(ch);
    }
    step();
  }

  const types=[
    {id:'quiz',title:'اختبار المعنى',icon:'✅',desc:'اختار المعنى الصحيح',fn:quiz},
    {id:'listen',title:'الاستماع',icon:'🎧',desc:'سمع واختار الكتابة',fn:listen},
    {id:'match',title:'المطابقة',icon:'🔗',desc:'وصّل الكلمة بمعناها',fn:match},
    {id:'order',title:'ترتيب الجملة',icon:'🧩',desc:'رتب كلمات الجملة',fn:order},
    {id:'trace',title:'كتابة الحروف',icon:'✍️',desc:'تمرين كتابة الهانغول',fn:trace}
  ];

  function start(type,host,opts){
    const g=types.find(t=>t.id===type); if(!g) return;
    const pool=poolFor((opts&&opts.path)||'adults');
    if(type==='order'||type==='trace') g.fn(host,opts&&opts.onDone);
    else g.fn(host,pool,opts&&opts.onDone);
  }
  return {types,start,poolFor};
})();
