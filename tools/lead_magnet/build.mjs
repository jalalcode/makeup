// Builds the free lead-magnet PDF «اكتشفي ملامحكِ في 15 دقيقة» from the course content.
// Usage: node tools/lead_magnet/build.mjs [--url https://your-site/sayidat-al-jamal] [--out path.pdf]
// Content is drawn from lessons 2.1–2.4, 4.2, 4.4 and 6.3 (lessons/ar). Diagrams come from images/.
import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '../..')
const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > -1 ? process.argv[i + 1] : def
}
const COURSE_URL = arg('url', '')
const OUT = resolve(arg('out', join(repo, 'landing/backend/app/static/gifts/dalil-malamihi.pdf')))

const img = (name) => pathToFileURL(join(repo, 'images', `${name}.png`)).href
const font = (sub, w) => pathToFileURL(join(here, 'fonts', `tajawal-${sub}-${w}-normal.woff2`)).href
const fontFaces = [400, 500, 700, 800]
  .flatMap((w) => [
    `@font-face{font-family:Tajawal;font-weight:${w};src:url(${font('arabic', w)}) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F,U+060C,U+061B,U+061F;}`,
    `@font-face{font-family:Tajawal;font-weight:${w};src:url(${font('latin', w)}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F,U+2190-21FF;}`,
  ])
  .join('\n')

const TOTAL = 10
const footer = (n) => `<footer><span>سيدة الجمال · دليل مجاني</span><span>صفحة ${n} من ${TOTAL}</span></footer>`
const step = (n, title, sub) => `<div class="step"><span class="num">${n}</span><div><div class="kicker">الخطوة ${n} من 4</div><h2>${title}</h2>${sub ? `<p class="lead">${sub}</p>` : ''}</div></div>`
const table = (head, rows) =>
  `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody></table>`
const box = (title, items, cls = '') => `<div class="box ${cls}"><h3>${title}</h3><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`
const check = (label, options) => `<div class="field"><div class="flabel">${label}</div><div class="opts">${options.map((o) => `<span class="opt"><i></i>${o}</span>`).join('')}</div></div>`

const pages = [
  // 1. cover
  `<section class="page cover">
    <div class="blob b1"></div><div class="blob b2"></div>
    <div class="cover-in">
      <div class="badge">دليل مجاني · من دورة «سيدة الجمال»</div>
      <h1>اكتشفي ملامحكِ<br>في 15 دقيقة</h1>
      <p class="cover-sub">شكل وجهكِ، ودرجة بشرتكِ، ونوعها، وشكل عينيكِ: أربع خطوات بمرآة وضوء النهار، ثم بطاقة ملامحكِ ونصائح المكياج التي تناسبكِ.</p>
      <img class="cover-img" src="${img('face-shapes')}" alt="">
    </div>
    <div class="cover-foot">سيدة الجمال: المكياج والأناقة حسب ملامحكِ</div>
  </section>`,

  // 2. before you start
  `<section class="page">
    <h2 class="title">قبل أن تبدئي</h2>
    <p class="lead">أغلب نصائح المكياج كُتبت لوجه معيّن. حين تعرفين ملامحكِ، تعرفين أي نصيحة تخصّكِ وأيها لا تخصّكِ. هذا الدليل يأخذ منكِ ربع ساعة، ويبقى معكِ دائمًا.</p>
    <div class="grid2">
      ${box('ماذا ستكتشفين؟', ['<b>شكل وجهكِ</b> من ستة أشكال', '<b>درجة بشرتكِ التحتية:</b> دافئة أو باردة أو محايدة', '<b>نوع بشرتكِ:</b> عادية أو جافة أو دهنية أو مختلطة', '<b>شكل عينيكِ</b> بثلاثة أسئلة', '<b>نصائح جاهزة:</b> الكونتور والبلاشر والألوان التي تناسبكِ'])}
      ${box('ما تحتاجينه', ['مرآة قرب نافذة، في <b>ضوء النهار</b>', 'شريط قياس من القماش، أو خيط ومسطرة', 'قطعة ذهبية وقطعة فضية (خاتم أو سلسلة)', 'قماش أبيض ناصع وقماش أبيض عاجي', 'منديل ورقي، وقلم مستقيم', 'هاتف لالتقاط صورة لوجهكِ'], 'soft')}
    </div>
    ${box('ثلاث قواعد لنتيجة صحيحة', ['<b>وجه بلا مكياج،</b> وشعر مرفوع بعيدًا عن الجبهة والفك.', '<b>ضوء النهار دائمًا:</b> الإضاءة الصفراء داخل البيت تغيّر النتيجة.', '<b>انظري مباشرة إلى المرآة،</b> دون أن ترفعي ذقنكِ أو تخفضيه.'], 'rule')}
    <p class="note">في الصفحة 9 بطاقة «ملامحي». اطبعيها أو املئيها على الهاتف وأنتِ تتقدّمين في الخطوات.</p>
    ${footer(2)}
  </section>`,

  // 3. face shape: measure
  `<section class="page">
    ${step(1, 'شكل وجهكِ', 'نعرف شكل الوجه بمقارنة أربعة قياسات، لا بالنظر وحده.')}
    <img class="fig" src="${img('face-measure')}" alt="">
    <ol class="steps">
      <li><b>عرض الجبهة:</b> أعرض نقطة في الجبهة.</li>
      <li><b>عرض الوجنتين:</b> من بروز عظم الوجنة إلى الآخر.</li>
      <li><b>عرض الفك:</b> من زاوية الفك إلى الأخرى.</li>
      <li><b>طول الوجه:</b> من منبت الشعر إلى أسفل الذقن.</li>
    </ol>
    <div class="tip"><b>طريقة سهلة:</b> التقطي صورة أمامية لوجهكِ، وارسمي عليها الخطوط الأربعة بإصبعكِ أو بأداة الرسم في الهاتف، ثم قارني أطوالها.</div>
    ${footer(3)}
  </section>`,

  // 4. face shapes
  `<section class="page">
    <h2 class="title">أيّ الأشكال الستة يشبه وجهكِ؟</h2>
    <p class="lead">اسألي نفسكِ سؤالين: <b>هل الطول أكبر من العرض بوضوح؟</b> ثم: <b>كيف يبدو الفك والذقن، زاويًا أم ناعمًا أم مدببًا؟</b></p>
    ${table(['الشكل', 'الطول والعرض', 'أعرض جزء', 'الفك والذقن'], [
      ['بيضاوي', 'الطول أكبر من العرض', 'الوجنتان بقليل', 'فك أضيق من الجبهة، منحنيات ناعمة'],
      ['دائري', 'الطول قريب من العرض', 'الوجنتان', 'فك ناعم مستدير'],
      ['مربع', 'الطول قريب من العرض', 'العروض الثلاثة متقاربة', 'فك زاوي واضح'],
      ['قلب', 'الطول أكبر من العرض', 'الجبهة', 'فك ضيق وذقن مدبب'],
      ['مستطيل', 'الطول أكبر بوضوح', 'العروض الثلاثة متقاربة', 'فك مستقيم'],
      ['ماسي', 'الطول أكبر من العرض', 'الوجنتان بوضوح', 'جبهة وفك ضيقان، ذقن مدبب'],
    ])}
    <div class="tip"><b>وجهكِ بين شكلين؟</b> هذا طبيعي جدًا، مثل «بيضاوي يميل إلى القلب». اختاري الأقرب، وخذي من نصائح الشكلين. لا يوجد شكل أجمل من شكل؛ لكل شكل طريقة إبرازه.</div>
    ${footer(4)}
  </section>`,

  // 5. undertone
  `<section class="page">
    ${step(2, 'درجة بشرتكِ التحتية', 'لون البشرة هو الظاهر (فاتح، قمحي، أسمر…). أما الدرجة التحتية فهي اللون الخفيف تحت الجلد، وهي التي تحدد الألوان التي تناسبكِ.')}
    <img class="fig sm" src="${img('undertone')}" alt="">
    <ol class="steps">
      <li><b>اختبار العروق:</b> انظري إلى عروق باطن المعصم في ضوء النهار. مخضرّة: <b>دافئة</b>. زرقاء أو بنفسجية: <b>باردة</b>. بين اللونين: <b>محايدة</b>.</li>
      <li><b>اختبار المعدن:</b> قرّبي الذهبي ثم الفضي من وجهكِ. الذهبي أجمل: <b>دافئة</b>. الفضي أجمل: <b>باردة</b>. الاثنان: <b>محايدة</b>.</li>
      <li><b>اختبار القماش:</b> ضعي الأبيض الناصع ثم العاجي تحت وجهكِ. الناصع أجمل: تميلين إلى <b>البرودة</b>. العاجي أجمل: تميلين إلى <b>الدفء</b>.</li>
    </ol>
    <div class="tip"><b>قاعدة الحكم:</b> الاختبارات تقريبية، فاعتمدي النتيجة التي تتكرر في اختبارين من ثلاثة. ويذكر بعض الخبراء درجة رابعة هي <b>الزيتونية</b> (ميل أخضر خفيف)، وهي شائعة في منطقة البحر المتوسط.</div>
    ${footer(5)}
  </section>`,

  // 6. skin type
  `<section class="page">
    ${step(3, 'نوع بشرتكِ', 'نوع البشرة يصف الدهون والرطوبة، وهو مختلف عن لونها. ومنه تعرفين قوام كريم الأساس والبلاشر المناسب.')}
    <h3 class="sub">اختبار الغسل والانتظار</h3>
    <ol class="steps">
      <li>اغسلي وجهكِ بغسول لطيف، وجففيه بالتربيت.</li>
      <li>لا تضعي أي منتج، وانتظري <b>30 دقيقة</b>.</li>
      <li>اضغطي منديلًا ورقيًا على الجبهة والأنف ثم الخدين، ولاحظي الدهون والشعور بالشد.</li>
    </ol>
    ${table(['النوع', 'العلامة بعد 30 دقيقة', 'القوام المناسب غالبًا'], [
      ['عادية', 'لا شد ولا لمعان واضح', 'أغلب القوامات'],
      ['جافة', 'شد، أو قشور، أو ملمس خشن', 'كريمي ومرطب، غير بودري'],
      ['دهنية', 'لمعان في الوجه كله ومسام واضحة', 'خفيف، مطفي، خالٍ من الزيوت'],
      ['مختلطة', 'لمعان في الجبهة والأنف والذقن (منطقة T)، وخدان عاديان أو جافان', 'قوام متوازن، وبودرة على منطقة T فقط'],
      ['حساسة', 'احمرار أو حكة أو لسع مع بعض المنتجات', 'منتجات قليلة المكونات، بلا عطر، مع اختبار حساسية'],
    ])}
    <div class="tip"><b>انتبهي:</b> الحساسية صفة قد تجتمع مع أي نوع. ونوع البشرة يتغير مع الفصول والهرمونات والعمر، فأعيدي الاختبار كل بضعة أشهر. وإذا كان عندكِ احمرار أو حبوب مستمرة، فاستشيري طبيب جلد.</div>
    ${footer(6)}
  </section>`,

  // 7. eye shape
  `<section class="page">
    ${step(4, 'شكل عينيكِ', 'انظري إلى المرآة مباشرة، بعين مفتوحة ووجه مسترخٍ، وأجيبي عن ثلاثة أسئلة.')}
    <img class="fig sm" src="${img('eye-shapes')}" alt="">
    <ol class="steps">
      <li><b>هل ترين ثنية الجفن والجفن المتحرك؟</b> لا تظهر الثنية: <b>أحادية الجفن</b>. طية جلد تغطي الجفن المتحرك: <b>جفن مغطّى</b>.</li>
      <li><b>هل يظهر بياض العين فوق القزحية أو تحتها؟</b> نعم: <b>مستديرة</b>. لا: <b>لوزية</b> غالبًا.</li>
      <li><b>ضعي قلمًا أفقيًا على زاوية العين الداخلية (الموق): أين تقع الزاوية الخارجية (اللحاظ)؟</b> أعلى بوضوح: <b>مرفوعة الطرف</b>. أخفض: <b>منحدرة الطرف</b>.</li>
    </ol>
    <div class="tip"><b>الصفات تجتمع:</b> قد تكون العين لوزية ومنحدرة الطرف، أو مستديرة وذات جفن مغطّى. اكتبي كل صفة تنطبق عليكِ. وإذا كان الكحل يختفي حين تفتحين عينكِ، فالسبب غالبًا جفن مغطّى، لا قلة مهارتكِ.</div>
    ${footer(7)}
  </section>`,

  // 8. tips by face shape + colors
  `<section class="page">
    <h2 class="title">نصائح جاهزة لملامحكِ</h2>
    <p class="lead">القاعدة الذهبية هي <b>التوازن</b>: الظل يُبعد ويُصغّر، والضوء يُقرّب ويُبرز. ابدئي دائمًا بكمية قليلة، وادمجي حتى لا يبقى خط واضح.</p>
    ${table(['شكل الوجه', 'الكونتور (الظل)', 'البلاشر'], [
      ['بيضاوي', 'خفيف تحت الوجنتين، ولمسة على الصدغين', 'على تفاحة الخد، ممتد قليلًا نحو الصدغ'],
      ['دائري', 'مائل تحت الوجنتين، وعلى جانبي الجبهة والفك', 'فوق التفاحة، مائل نحو الصدغ'],
      ['مربع', 'على زوايا الجبهة وزوايا الفك', 'على التفاحة، بحركة دائرية'],
      ['قلب', 'على جانبي الجبهة والصدغين، ولمسة على طرف الذقن', 'على التفاحة، منخفض وأفقي قليلًا'],
      ['مستطيل', 'أفقي على منبت الشعر وتحت الذقن', 'من التفاحة نحو الأذن، أفقي'],
      ['ماسي', 'على أعرض نقطة في الوجنتين، ولمسة على جانبي الذقن', 'وسط الخد، دائري خفيف'],
    ])}
    <h3 class="sub">ألوانكِ حسب الدرجة التحتية</h3>
    ${table(['الدرجة', 'المعدن', 'البلاشر', 'أحمر الشفاه'], [
      ['دافئة', 'الذهبي', 'خوخي، مرجاني، مشمشي', 'خوخي، مرجاني، طوبي، أحمر برتقالي، نحاسي'],
      ['باردة', 'الفضي', 'وردي، توتي، وردي بنفسجي', 'وردي، توتي، برقوقي، أحمر مزرق'],
      ['محايدة', 'الاثنان', 'وردي ترابي، خوخي وردي', 'وردي ترابي، ماوف، أحمر كلاسيكي'],
    ])}
    <div class="tip"><b>العمق حسب لون البشرة:</b> البشرة الفاتحة تناسبها الدرجات الخفيفة والمتوسطة، والسمراء والداكنة تناسبها الألوان الغنية، لأن الألوان الفاتحة تبدو عليها رمادية. واجعلي البلاشر من عائلة لون الشفاه نفسها.</div>
    ${footer(8)}
  </section>`,

  // 9. worksheet
  `<section class="page">
    <h2 class="title">بطاقة ملامحي</h2>
    <p class="lead">ضعي علامة على ما ينطبق عليكِ. احتفظي بالبطاقة: سترجعين إليها كلما اشتريتِ منتجًا أو جرّبتِ إطلالة.</p>
    <div class="card-sheet">
      <div class="field"><div class="flabel">الاسم والتاريخ</div><div class="line"></div></div>
      <div class="field"><div class="flabel">قياساتي (سم)</div><div class="opts measures"><span>الجبهة: ____</span><span>الوجنتان: ____</span><span>الفك: ____</span><span>الطول: ____</span></div></div>
      ${check('شكل وجهي', ['بيضاوي', 'دائري', 'مربع', 'قلب', 'مستطيل', 'ماسي'])}
      ${check('لون بشرتي', ['فاتح', 'قمحي', 'حنطي', 'أسمر', 'داكن'])}
      ${check('درجتي التحتية', ['دافئة', 'باردة', 'محايدة', 'زيتونية'])}
      ${check('نوع بشرتي', ['عادية', 'جافة', 'دهنية', 'مختلطة', 'وحساسة أيضًا'])}
      ${check('شكل عينيّ', ['لوزية', 'مستديرة', 'جفن مغطّى', 'أحادية الجفن', 'مرفوعة الطرف', 'منحدرة الطرف'])}
      ${check('المسافة بين عينيّ', ['متقاربتان', 'عادية', 'متباعدتان'])}
      <div class="field"><div class="flabel">ألواني المفضلة للبلاشر وأحمر الشفاه</div><div class="line"></div></div>
      <div class="field"><div class="flabel">ملمح أحب أن أبرزه</div><div class="line"></div></div>
    </div>
    ${footer(9)}
  </section>`,

  // 10. next step (CTA)
  `<section class="page cta">
    <h2 class="title">عرفتِ ملامحكِ… والآن؟</h2>
    <p class="lead">هذه البطاقة هي الخطوة الأولى. في دورة <b>«سيدة الجمال: المكياج والأناقة حسب ملامحكِ»</b> نستعملها في كل درس، لتضعي مكياجًا ولباسًا يناسبان وجهكِ أنتِ، لا وجه عارضة في فيديو.</p>
    <ol class="units">
      <li>خريطة الوجه: المصطلحات التي تحتاجينها</li>
      <li>اكتشفي ملامحكِ وخصائصكِ</li>
      <li>الأساس: بشرة موحدة وصحية</li>
      <li>النحت والإشراقة</li>
      <li>العينان والحاجبان</li>
      <li>الشفتان: سرّ الأنوثة</li>
      <li>إطلالات كاملة: يومية، عمل، سهرة، عروس</li>
      <li>اللباس والأناقة: الألوان، والقصّات، ولفّات الحجاب</li>
    </ol>
    <div class="cta-box">
      <div class="cta-num">8 وحدات · 43 درسًا · من الصفر</div>
      ${COURSE_URL ? `<a href="${COURSE_URL}">اكتشفي الدورة كاملة ←</a><div class="url">${COURSE_URL.replace(/^https?:\/\//, '')}</div>` : '<div class="cta-text">اكتشفي الدورة كاملة: الرابط في البايو</div>'}
    </div>
    <p class="note">هذا الدليل مجاني، ويمكنكِ مشاركته مع صديقاتكِ كما هو. أشكال الوجه والعيون تصنيفات تقريبية يستعملها فنانو المكياج، وليست تصنيفًا طبيًا. وكل الملامح جميلة.</p>
    ${footer(10)}
  </section>`,
]

const css = `
${fontFaces}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
:root { --brand: #b8336a; --ink: #2a1b24; --muted: #6f5d67; --cream: #fdf7f4; --blush: #f7e6ea; --line: #ead7dd; }
html { direction: rtl; }
body { font-family: Tajawal, sans-serif; color: var(--ink); font-size: 12.2pt; line-height: 1.75; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
b { font-weight: 700; }
.page { width: 210mm; height: 297mm; padding: 17mm 17mm 20mm; position: relative; overflow: hidden; background: var(--cream); page-break-after: always; display: flex; flex-direction: column; gap: 5mm; }
.page:last-child { page-break-after: auto; }
footer { position: absolute; bottom: 9mm; left: 17mm; right: 17mm; display: flex; justify-content: space-between; font-size: 9pt; color: var(--muted); border-top: 1px solid var(--line); padding-top: 2.5mm; }
h2.title { font-size: 25pt; font-weight: 800; line-height: 1.3; color: var(--brand); }
h3.sub { font-size: 14pt; font-weight: 800; margin-bottom: -2mm; }
.lead { font-size: 12.5pt; color: var(--muted); }
.step { display: flex; gap: 5mm; align-items: flex-start; }
.step .num { flex: none; width: 17mm; height: 17mm; border-radius: 5mm; background: var(--brand); color: #fff; font-size: 26pt; font-weight: 800; display: grid; place-items: center; line-height: 1; }
.step .kicker { font-size: 10pt; font-weight: 700; color: var(--brand); }
.step h2 { font-size: 23pt; font-weight: 800; line-height: 1.25; }
.step .lead { margin-top: 1mm; }
.fig { width: 100%; border-radius: 4mm; background: #fff; }
.fig.sm { width: 88%; align-self: center; }
ol.steps { list-style: none; counter-reset: s; display: flex; flex-direction: column; gap: 2.2mm; }
ol.steps li { counter-increment: s; position: relative; padding-inline-start: 10mm; }
ol.steps li::before { content: counter(s); position: absolute; inset-inline-start: 0; top: .5mm; width: 6.5mm; height: 6.5mm; border-radius: 50%; background: var(--blush); color: var(--brand); font-weight: 800; font-size: 10pt; display: grid; place-items: center; line-height: 1; }
.tip { background: #fff; border-inline-start: 4px solid var(--brand); border-radius: 3mm; padding: 3.5mm 5mm; font-size: 11.5pt; }
.note { font-size: 10.5pt; color: var(--muted); }
table { width: 100%; border-collapse: separate; border-spacing: 0; background: #fff; border-radius: 3mm; overflow: hidden; font-size: 10.8pt; line-height: 1.55; }
thead th { background: var(--brand); color: #fff; font-weight: 700; text-align: start; padding: 2.4mm 3mm; }
tbody th { text-align: start; font-weight: 800; color: var(--brand); white-space: nowrap; padding: 2.2mm 3mm; }
tbody td { padding: 2.2mm 3mm; }
tbody tr:nth-child(even) { background: #fbf3f5; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.box { background: #fff; border-radius: 4mm; padding: 5mm 6mm; }
.box.soft { background: var(--blush); }
.box.rule { background: #fff; border: 1.5px dashed var(--brand); }
.box h3 { font-size: 14pt; font-weight: 800; margin-bottom: 2mm; color: var(--brand); }
.box ul { list-style: none; display: flex; flex-direction: column; gap: 1.6mm; }
.box li { position: relative; padding-inline-start: 6mm; font-size: 11.5pt; }
.box li::before { content: ""; position: absolute; inset-inline-start: 0; top: 2.6mm; width: 2.4mm; height: 2.4mm; border-radius: 50%; background: var(--brand); }
/* cover */
.cover { background: var(--blush); padding: 0; justify-content: space-between; }
.cover .blob { position: absolute; border-radius: 50%; background: var(--brand); }
.cover .b1 { width: 120mm; height: 120mm; top: -45mm; left: -40mm; opacity: .16; }
.cover .b2 { width: 90mm; height: 90mm; bottom: -30mm; right: -25mm; opacity: .12; }
.cover-in { position: relative; padding: 24mm 20mm 0; display: flex; flex-direction: column; gap: 6mm; }
.badge { align-self: flex-start; background: #fff; color: var(--brand); font-weight: 700; font-size: 11pt; border-radius: 99px; padding: 1.5mm 5mm; }
.cover h1 { font-size: 46pt; font-weight: 800; line-height: 1.25; }
.cover-sub { font-size: 14pt; color: var(--muted); max-width: 160mm; }
.cover-img { width: 74%; align-self: center; border-radius: 6mm; box-shadow: 0 6mm 14mm rgba(120, 30, 70, .18); margin-top: 3mm; }
.cover-foot { position: relative; background: var(--brand); color: #fff; font-weight: 700; font-size: 13pt; padding: 7mm 20mm; }
/* worksheet */
.card-sheet { background: #fff; border-radius: 4mm; padding: 6mm 7mm; display: flex; flex-direction: column; gap: 4.4mm; border: 1.5px solid var(--line); }
.field .flabel { font-weight: 800; font-size: 12pt; margin-bottom: 1.6mm; }
.opts { display: flex; flex-wrap: wrap; gap: 2mm 6mm; font-size: 11.5pt; }
.opt { display: inline-flex; align-items: center; gap: 2mm; }
.opt i { width: 4.4mm; height: 4.4mm; border: 1.5px solid var(--brand); border-radius: 1.2mm; display: inline-block; }
.measures span { min-width: 34mm; }
.line { border-bottom: 1.5px dotted var(--muted); height: 7mm; }
/* cta */
ol.units { list-style: none; counter-reset: u; display: grid; grid-template-columns: 1fr 1fr; gap: 2.5mm 5mm; }
ol.units li { counter-increment: u; background: #fff; border-radius: 3mm; padding: 3mm 4mm; display: flex; gap: 3mm; align-items: center; font-weight: 500; font-size: 11pt; line-height: 1.45; }
ol.units li::before { content: counter(u); flex: none; width: 8mm; height: 8mm; border-radius: 2.5mm; background: var(--brand); color: #fff; font-weight: 800; display: grid; place-items: center; line-height: 1; }
.cta-box { background: var(--brand); color: #fff; border-radius: 5mm; padding: 7mm; text-align: center; display: flex; flex-direction: column; gap: 2mm; }
.cta-num { font-size: 12pt; opacity: .9; }
.cta-box a, .cta-text { color: #fff; font-size: 20pt; font-weight: 800; text-decoration: none; }
.cta-box .url { direction: ltr; font-size: 11pt; opacity: .9; }
`

const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>اكتشفي ملامحكِ في 15 دقيقة</title><style>${css}</style></head><body>${pages.join('\n')}</body></html>`

if (pages.length !== TOTAL) throw new Error(`expected ${TOTAL} pages, got ${pages.length}`)
const tmpHtml = join(here, '.build.html')
writeFileSync(tmpHtml, html)
mkdirSync(dirname(OUT), { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(pathToFileURL(tmpHtml).href, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
const fontsOk = await page.evaluate(() => document.fonts.check('16px Tajawal', 'سيدة'))
if (!fontsOk) throw new Error('Tajawal font did not load')
// fail if any page content overflows its A4 box
const overflow = await page.evaluate(() =>
  [...document.querySelectorAll('.page')].map((p, i) => {
    const limit = p.getBoundingClientRect().bottom - 18 * 3.78 // keep clear of the footer
    const last = [...p.children].filter((c) => c.tagName !== 'FOOTER' && !c.classList.contains('blob') && !c.classList.contains('cover-foot')).pop()
    return last && last.getBoundingClientRect().bottom > limit ? i + 1 : null
  }).filter(Boolean),
)
if (overflow.length) console.warn('WARNING: content too long on page(s):', overflow.join(', '))
await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true })
// cover image for the landing page hero (same folder, .jpg)
const COVER = OUT.replace(/\.pdf$/, '-cover.jpg')
await page.setViewportSize({ width: 794, height: 1123 })
await page.locator('.page.cover').screenshot({ path: COVER, type: 'jpeg', quality: 86 })
await page.close()
await browser.close()
console.log(`Cover written: ${COVER}`)
console.log(`PDF written: ${OUT}${COURSE_URL ? ` (link: ${COURSE_URL})` : ' (no link: "الرابط في البايو")'}`)
