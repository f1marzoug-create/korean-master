/* KOREAN MASTER — rule-based tutor (no AI API, no cost).
   It answers from a fixed rule base and corrects answers with written grammar rules.
   It does not understand free text beyond these rules, and says so when it cannot help. */
window.KM_TUTOR = (function () {
  const D = window.KM_DATA;

  function batchim(ch) {
    const code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return null;
    return (code - 0xAC00) % 28; // 0 = no final consonant
  }
  function hasBatchim(word) {
    const chars = Array.from(word).filter(c => /[\uAC00-\uD7A3]/.test(c));
    if (!chars.length) return null;
    return batchim(chars[chars.length - 1]) !== 0;
  }

  const topics = [
    {keys:['은','는','topic','موضوع'], rule:'eunneun'},
    {keys:['이/가','가','فاعل','subject'], rule:'iga'},
    {keys:['입니다','رسمي'], rule:'imnida'},
    {keys:['있어요','없어요'], rule:'isseoyo'},
    {keys:['주세요'], rule:'juseyo'},
    {keys:['얼마'], rule:'eolmayeyo'},
    {keys:['어디'], rule:'eodiyeyo'},
    {keys:['까지','부터'], rule:'kkaji'},
    {keys:['에 ','에서','مكان'], rule:'e'},
    {keys:['رقم','أرقام','عدد','하나','일'], rule:'numbers'},
    {keys:['저는','تعريف','أنا'], rule:'joneun'}
  ];

  function findRule(text) {
    const t = text.toLowerCase();
    for (const topic of topics) {
      if (topic.keys.some(k => t.includes(k.toLowerCase()))) return topic.rule;
    }
    return null;
  }

  function explain(key) {
    const g = D.grammar[key];
    if (!g) return null;
    return g;
  }

  function answer(text) {
    const rule = findRule(text);
    if (rule) {
      const g = D.grammar[rule];
      return {kind:'rule', title:g.title, body:g.body, ex:g.ex};
    }
    return {kind:'fallback',
      title:'ما لقيتش قاعدة على هاد السؤال',
      body:'هاد المعلم كيخدم بقواعد مكتوبة (بلا ذكاء اصطناعي)، وعندو غير القواعد اللي فالمنهج: 은/는، 이/가، 입니다، 있어요/없어요، -에، -에서، -까지، 주세요، 얼마예요، 어디예요، والأرقام. سول على واحدة منهم، ولا شوف الدروس.',
      ex:[]};
  }

  // Correct a typed Korean answer against an expected answer.
  function correct(input, expected) {
    const norm = s => (s || '').replace(/[\s.,!?؟]/g,'').trim();
    const a = norm(input), b = norm(expected);
    if (!a) return {ok:false, msg:'كتب شي حاجة عافاك.'};
    if (a === b) return {ok:true, msg:'صحيح! 👏'};
    const hints = [];
    // particle confusion 은/는 vs 이/가
    if (/은|는/.test(a) !== /은|는/.test(b)) {
      hints.push('شوف حرف الموضوع: «은» من بعد حرف ساكن، «는» من بعد حرف متحرك.');
    }
    // polite ending
    if (/요$/.test(b) && !/요$/.test(a)) hints.push('ناقصك «요» فآخر الجملة (صيغة مهذبة).');
    if (/입니다$/.test(b) && !/입니다$/.test(a)) hints.push('الصيغة الرسمية كتسالي بـ«-입니다».');
    // spacing
    if (norm(input) === norm(expected).replace(/\s/g,'') && norm(input) !== norm(expected)) hints.push('المسافات بين الكلمات خاصها تكون.');
    if (!hints.length) {
      hints.push('الجواب الصحيح: ' + expected);
      const hb = hasBatchim(expected.split(' ').pop() || '');
      if (hb === true) hints.push('آخر حرف فيه ساكن (batchim)، عليها كتزيد «이» ولا «은».');
      if (hb === false) hints.push('آخر حرف مفتوح بلا ساكن، عليها كتزيد «가» ولا «는» ولا «예요».');
    }
    return {ok:false, msg:hints.join(' ')};
  }

  function dailyTip(dayIndex) {
    const keys = Object.keys(D.grammar);
    const k = keys[dayIndex % keys.length];
    return D.grammar[k];
  }

  return {answer, explain, correct, hasBatchim, dailyTip};
})();
