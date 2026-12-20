/* KOREAN MASTER — privacy page, parental notice, delete-all-data. */
(function () {
  const routes = window.KM_routes;
  const h = window.KM_h, card = window.KM_card, go = window.KM_go;

  async function wipeAll(){
    try { localStorage.clear(); } catch(e){}
    try { sessionStorage.clear(); } catch(e){}
    try {
      if (window.caches && caches.keys) {
        const ks = await caches.keys();
        await Promise.all(ks.map(k=>caches.delete(k)));
      }
    } catch(e){}
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        const rs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(rs.map(r=>r.unregister()));
      }
    } catch(e){}
  }

  routes.privacy = function(host){
    host.appendChild(h('h1',null,'الخصوصية وحماية الأطفال'));
    host.appendChild(h('p','muted','هاد الصفحة كتقول بالضبط شنو كيتخزن وشنو لا. النسخة الأولى (v1) ما كتجمع حتى شي معلومة.'));

    host.appendChild(card('<h2 style="margin-top:0">شنو ما كناخدوش</h2>'+
      '<ul class="muted" style="margin:0;padding-inline-start:18px">'+
      '<li>ما كاينش حساب، ما كاينش تسجيل، ما كناخدو لا اسم ولا بريد ولا تيليفون.</li>'+
      '<li>ما كاينش تحليلات (analytics) ولا تتبع ولا إعلانات.</li>'+
      '<li>ما كاينش أي سكريبت ولا خدمة من برا (no third-party scripts).</li>'+
      '<li>ما كنخزنو حتى تسجيل صوتي، وما كنرفعو حتى صوت.</li>'+
      '<li>ما كاينش أي مفتاح API فالتطبيق.</li>'+
      '</ul>'));

    host.appendChild(card('<h2 style="margin-top:0">شنو كيتخزن (فالجهاز فقط)</h2>'+
      '<p class="muted" style="margin-top:0">التقدم ديالك كيتخزن فـ localStorage ديال المتصفح فهاد الجهاز بوحدو: المسار، المستوى، الدروس اللي كملت، الكلمات اللي سمعت، النقاط XP، الأيام المتتالية، وإعدادات الواجهة والصوت. ما كيمشيش حتى لسيرفر.</p>'+
      '<p class="muted">إلا مسحت التطبيق ولا مسحت البيانات ديال المتصفح، كلشي كيتسحا نهائيا. ما كاين حتى نسخة عندنا.</p>'));

    host.appendChild(card('<h2 style="margin-top:0">الصوت والميكروفون</h2>'+
      '<p class="muted" style="margin-top:0">النطق (🔊) كيتم فالمتصفح ديالك (Web Speech API) بالنظام ديال الجهاز.</p>'+
      '<p class="muted">تمرين «تحدث الآن» كيستعمل التعرف على الصوت اللي كيديرو المتصفح فجهازك. التطبيق كيقارن النتيجة بالكلمة المتوقعة وكيعطي صحيح/قريب/عاود. ما كنسجلوش الصوت، ما كنحفظوه، وما كنرفعوه لحتى بلاصة. إلا كان المتصفح ما كيدعمش الكورية، الخاصة كتختفي وكتبان رسالة صادقة بدل نتيجة مزيفة.</p>'));

    host.appendChild(card('<h2 style="margin-top:0">إشعار لولي الأمر</h2>'+
      '<p class="muted" style="margin-top:0">هاد التطبيق ما كيديرش حسابات للأطفال وما كيجمعش معلومات عليهم. كل شي كيبقى فالجهاز.</p>'+
      '<p class="muted">باش تمسح كلشي: استعمل الزر لتحت، ولا من إعدادات المتصفح مسح بيانات الموقع (Clear site data). ما كاين حتى حساب خاص يتسد، حيت ما كاينش حساب من الأصل.</p>'+
      '<p class="muted">ما كاينش محادثة مفتوحة مع ناس مجهولين فـv1، والمعلم قواعد مكتوبة فقط (بلا ذكاء اصطناعي)، وعليه ما كاينش خطر محتوى غير مناسب من نموذج لغوي.</p>'));

    const del = card('<h2 style="margin-top:0">حذف كل البيانات</h2><p class="muted" style="margin-top:0">هاد الزر كيمسح التقدم والإعدادات وذاكرة التخزين المؤقت ديال التطبيق من هاد الجهاز. ما كيتسناو حتى شي حاجة ترجع.</p>'+
      '<button class="btn red block" id="del">🗑️ امسح كل البيانات من هاد الجهاز</button><div id="delres" style="margin-top:10px"></div>');
    host.appendChild(del);
    del.querySelector('#del').onclick=async()=>{
      if(!confirm('واش متأكد؟ غادي يتمسح كل التقدم من هاد الجهاز نهائيا.')) return;
      await wipeAll();
      del.querySelector('#delres').innerHTML='<div class="pill good">تمسح كلشي ✓</div><div class="muted">ما بقى حتى شي معلومة فهاد الجهاز. إلا عاودت دخلت للتطبيق غادي تبدا من الصفر.</div>';
      setTimeout(()=>location.reload(), 1800);
    };

    host.appendChild(card('<h2 style="margin-top:0">الأمان فـv1</h2>'+
      '<p class="muted" style="margin-top:0">التطبيق ملفات ثابتة (HTML/CSS/JS) بلا سيرفر وبلا قاعدة بيانات، وعليه ما كاينش حقول إدخال كترسل للسيرفر، ولا جلسات، ولا كلمات سر. الصفحة كتخدم غير على HTTPS، وفيها Content-Security-Policy صارم كيمنع أي كود ولا اتصال من برا.</p>'+
      '<p class="muted">ملاحظة صادقة: الحماية الكاملة (حسابات، Argon2id، MFA، RBAC، rate limiting، نسخ احتياطي مشفر، لوحة أمان) ما كتقدرش تتحقق فـv1 بلا سيرفر. كاينة مكتوبة فخطة v2 فالريبو، ومعاها شنو ما كيتوفرش فـالخطة المجانية.</p>'));

    host.appendChild(card('<button class="btn ghost block" id="bk">↩️ رجع</button>'));
    host.querySelector('#bk').onclick=()=>go('home');
  };

  // expose wipe for settings reuse
  window.KM_wipeAll = wipeAll;
})();
