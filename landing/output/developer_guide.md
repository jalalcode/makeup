# دليل المطور: صفحات الهبوط الديناميكية

## نظرة عامة والقرارات المتخذة

| القرار | الاختيار | السبب |
|---|---|---|
| اللغات | العربية (افتراضية) والفرنسية والإنجليزية، للصفحات ولوحة الأدمين | طلب صاحبة المشروع |
| المنصة | ويب (متجاوب مع الهاتف) | صفحات هبوط |
| قاعدة البيانات | SQLite عبر SQLModel؛ PostgreSQL بتغيير `DATABASE_URL` فقط | الاستضافة لم تُحدَّد بعد |
| الدخول | أدمين واحد بكلمة مرور من `.env`، ورمز موقَّع HMAC صالح `TOKEN_HOURS` ساعة | لا حاجة لحسابات متعددة |
| زر التسجيل | نموذج يُحفظ في الأدمين + واتساب + رابط دفع خارجي، كلها اختيارية لكل صفحة | طلب صاحبة المشروع |
| الأقسام | الواجهة، فيديو، ماذا ستتعلمين، الوحدات، عدّاد، السعر، الآراء، الأسئلة، النموذج؛ قابلة للترتيب والإخفاء | — |
| الإحصاءات | جدول `event` (view/whatsapp/pay/lead) مع حقل `day` للتجميع اليومي | بسيط ولا يحتاج خدمة خارجية |
| الهدية مقابل البريد | `settings.form_mode = "gift"`، والبريد إلزامي، والرد على `POST /leads` يعيد `download_url` من `content[lang].gift_file` (وإلا ملف اللغة الافتراضية). لا يظهر `gift_file` في `GET /api/public/pages/{slug}` | الملف يُعطى بعد إرسال البريد فقط |
| الفيديو والـ PDF لكل لغة | `content[lang].video.url` و`content[lang].gift_file`. الحقلان القديمان `settings.video_url` و`settings.gift_file` يُقرآن كقيمة افتراضية للصفحات القديمة (`services/pages._content`)، ويُفرَّغان عند أول حفظ | فيديو وملف مختلف لكل لغة |
| النشر | FastAPI يقدّم ملفات `frontend/dist` وواجهة الـ API من خادم واحد | عملية نشر واحدة |

ملاحظات:
- مسارات الـ API دوال `def` عادية (FastAPI يشغّلها في thread pool) لأن جلسات SQLModel هنا متزامنة؛ هذا كافٍ لحجم صفحات الهبوط.
- Tailwind v4: الإعداد داخل `src/index.css` (`@theme` و`@utility`) ولا يوجد `tailwind.config.js`.
- واجهة الأدمين تتبع لغة المبدّل (محفوظة في `localStorage` باسم `admin_lang`). الصفحة العامة تستعمل لغة الزائرة عبر `useTranslation(..., { lng })` دون تغيير اللغة العامة.
- لغة الزائرة: `?lang=fr` في الرابط، وإلا اللغة الافتراضية للصفحة.

## خريطة العمل

```mermaid
flowchart LR
  subgraph Frontend
    LR[pages/LandingRoute] --> LP[components/landing/LandingPage]
    PE[pages/admin/PageEditor] --> LP
    PE --> HA[hooks/useAdmin]
    DB[pages/admin/Dashboard] --> HA
    LE[pages/admin/Leads] --> HA
    LR --> HP[hooks/usePublic]
    HA --> C[api/client.js]
    HP --> C
  end
  C -->|/api/public/*| PUB[app/api/public.py]
  C -->|/api/admin/* + Bearer| ADM[app/api/admin.py]
  PUB --> SP[services/pages.py]
  PUB --> SL[services/leads.py]
  ADM --> SP
  ADM --> SL
  SP --> D[(SQLite: page, lead, event)]
  SL --> D
```

## تشغيل بيئة التطوير

```bash
cd landing/backend
cp .env.example .env
uv sync
uv run uvicorn main:app --reload          # :8000
uv run pytest -q                          # الاختبارات

cd landing/frontend
npm install
npm run dev                               # :5173، يحوّل /api و /uploads إلى :8000
npm run check:locales                     # يتأكد أن ملفات الترجمة الثلاثة متطابقة المفاتيح
npm run build                             # ينتج dist/ الذي يقدّمه FastAPI
```

متغيرات `backend/.env`:

| المتغير | الدور | الافتراضي |
|---|---|---|
| `ADMIN_PASSWORD` | كلمة مرور الأدمين | `change-me` (غيّريها) |
| `SECRET_KEY` | توقيع رموز الدخول | قيمة تطوير (غيّريها) |
| `TOKEN_HOURS` | مدة صلاحية الدخول | 72 |
| `DATABASE_URL` | قاعدة البيانات | `sqlite:///backend/landing.db` |
| `CORS_ORIGINS` | أصول مسموح لها أثناء التطوير | `http://localhost:5173` |
| `UPLOAD_DIR` / `MAX_UPLOAD_MB` | مجلد الملفات المرفوعة (صور وPDF) وحدّ الحجم | `backend/uploads` / 10 |
| `FRONTEND_DIST` | مجلد الواجهة المبنية | `frontend/dist` |
| `SEED_DEMO` | إنشاء صفحة مثال عند أول تشغيل | `true` |

`frontend/.env`: `VITE_API_URL` فارغ في الإنتاج (نفس الأصل)؛ ضعي عنوان الخادم إن كانت الواجهة مستضافة منفصلة.

## مرجع الدوال والخدمات

| الملف | الدالة/المكوّن | الدور | المدخلات | المخرجات |
|---|---|---|---|---|
| `app/core/responses.py` | `ok` / `fail` / `install_handlers` | صيغة الرد الموحدة `{success,data,error,message}` | بيانات أو مفتاح خطأ | dict / HTTPException |
| `app/core/security.py` | `create_token`, `verify_token`, `require_admin` | دخول الأدمين | كلمة المرور / ترويسة Authorization | رمز / 401 |
| `app/schemas/__init__.py` | `LangContent`, `PageSettings`, `PageUpdate`, `LeadIn` | التحقق وملء الحقول الناقصة | JSON | نماذج Pydantic |
| `app/services/templates.py` | `starter_content` | محتوى البداية (قالب الدورة أو فارغ) | القالب، اللغات | `{lang: content}` |
| `app/services/pages.py` | `create`, `update`, `duplicate`, `delete`, `totals`, `daily`, `track` | منطق الصفحات والإحصاءات | Session + بيانات | Page / إحصاءات |
| `app/services/leads.py` | `create`, `listing`, `to_csv` | المسجّلات وتصدير CSV (مع BOM وحماية من حقن الصيغ) | Session + بيانات | Lead / نص CSV |
| `app/services/seed.py` | `seed_demo` | صفحة مثال منشورة على قاعدة فارغة | Session | — |
| `app/api/public.py` | `GET /api/public/default`, `GET /pages/{slug}`, `POST /pages/{slug}/events`, `POST /pages/{slug}/leads` | واجهة الزائرات | slug، JSON | رد موحد |
| `app/api/admin.py` | `POST /login`، CRUD `/pages`، `/pages/{id}/duplicate`، `/pages/{id}/stats`، `/leads`، `/leads.csv`، `/uploads` | واجهة الأدمين | Bearer + JSON | رد موحد |
| `src/api/client.js` | `api()` | عميل HTTP واحد يضيف الرمز ويفك الرد | مسار، خيارات | `data` أو `ApiError(key)` |
| `src/components/landing/LandingPage.jsx` | `LandingPage` | يرسم صفحة بلغة واحدة؛ يُستعمل في الصفحة العامة والمعاينة الحية | `page`, `lang`, `preview` | JSX |
| `src/components/landing/util.js` | `visibleSections` | يختار الأقسام المفعّلة التي لها محتوى | page, content | قائمة مفاتيح |
| `src/pages/admin/PageEditor.jsx` | `PageEditor` | تبويبات المحتوى/الأقسام/الإعدادات/الإحصاءات + معاينة حية | — | JSX |
| `src/components/admin/StatsPanel.jsx` | `StatsPanel` | بطاقات أرقام + رسم الزيارات اليومية + جدول | pageId | JSX |

## الدليل المجاني (Lead magnet)

- **المصدر:** `tools/lead_magnet/build.mjs`. محتواه مأخوذ من الدروس 2.1–2.4 و4.2 و4.4 و6.3، والرسوم من `images/`، والخط Tajawal (رخصة OFL) في `tools/lead_magnet/fonts/`.
- **إعادة البناء:** `NODE_PATH=$(npm root -g) node tools/lead_magnet/build.mjs [--url https://…]`. يحتاج Playwright وChromium.
  - ينتج `landing/backend/app/static/gifts/dalil-malamihi.pdf` وصورة الغلاف `dalil-malamihi-cover.jpg`، ويقدّمهما الخادم تحت `/gifts/`.
  - بدون `--url` تقول الصفحة الأخيرة «الرابط في البايو». مع `--url` تصبح زرًا قابلًا للنقر نحو صفحة الدورة.
  - يحذّر إن طال محتوى صفحة عن حدود A4.
- **قالب الصفحة:** `template="gift"` في `services/templates.py`. يضبط `form_mode` و`hero_image`، ويضع `gift_file` في محتوى كل لغة، ويفعّل أقسام hero وlearn وform وfaq فقط.
- **الرابط الحالي داخل الدليل:** `https://sayidat-al-jamal.onrender.com/sayidat-al-jamal`. أعيدي البناء بـ `--url` إن تغيّر النطاق.
- **التتبع:** حدث `download` في جدول `event`.

## نقاط التدخل اليدوي

| ماذا | أين بالضبط | متى | مثال |
|---|---|---|---|
| كلمة مرور الأدمين ومفتاح التوقيع | `backend/.env`: `ADMIN_PASSWORD`, `SECRET_KEY` | قبل أي نشر | `python -c "import secrets;print(secrets.token_hex(32))"` |
| قاعدة البيانات | `backend/.env`: `DATABASE_URL` | عند الانتقال إلى PostgreSQL | `postgresql+psycopg://user:pass@host/db` ثم `uv add psycopg[binary]` |
| CORS | `backend/.env`: `CORS_ORIGINS` | فقط إن استُضيفت الواجهة على نطاق آخر | `https://pages.example.com` |
| حفظ الصور وقاعدة SQLite | `backend/uploads/` و`backend/landing.db` | على الاستضافة: يجب أن يكونا على قرص دائم (Volume) | Render Disk / Railway Volume |
| السعر وآراء المتعلّمات | محتوى الصفحة من الأدمين | قبل نشر أي صفحة | قالب الدورة يضع 299 درهمًا وآراء مثال يجب استبدالها |
| محتوى قالب الدورة | `app/services/templates.py` → `COURSE` | عند تغيير محتوى الدورة | — |
| إضافة لون/خط | `frontend/src/index.css` (`@theme`) و`index.html` (Google Fonts) | تغيير الهوية | — |
| رابط الدورة داخل الدليل | `node tools/lead_magnet/build.mjs --url …` | بعد معرفة الرابط النهائي للموقع | `--url https://sayidat-al-jamal.onrender.com/sayidat-al-jamal` |
| إرسال الدليل بالبريد تلقائيًا | غير موجود: التحميل فوري في الصفحة | إن أردتِ تسلسل رسائل | تصدير CSV إلى Mailchimp/Brevo، أو ربط API لاحقًا |
| تحديد عدد محاولات الدخول | غير موجود حاليًا | إن نُشر الموقع للعموم بكلمة مرور ضعيفة | يُستحسن وضع الخادم خلف Cloudflare أو إضافة rate limit |

## إضافة ميزة جديدة

مثال: قسم «المدرّبة».
1. **Schema:** أضيفي `trainer: Simple = Simple()` إلى `LangContent`، والمفتاح `"trainer"` إلى `SECTION_KEYS` في `app/schemas/__init__.py`.
2. **القالب:** أضيفي محتواه للغات الثلاث في `COURSE` (`app/services/templates.py`).
3. **الواجهة:** مكوّن جديد في `components/landing/Sections.jsx`، ثم أضيفيه إلى `render` في `LandingPage.jsx` وإلى `has` في `util.js`.
4. **المحرّر:** أضيفي حقوله إلى `blocks` في `ContentEditor` (`PageEditor.jsx`).
5. **الترجمة:** `sections.trainer` في ملفات `public/locales/*/translation.json`، ثم `npm run check:locales`.
6. **اختبار:** حالة في `backend/tests/` ثم `uv run pytest`.

الصفحات القديمة لا تحتاج ترحيلًا: الحقول الناقصة تُملأ بقيم افتراضية، والأقسام الناقصة تُضاف مخفية.

## إضافة لغة جديدة

1. أضيفي رمزها إلى `LANGS` في `app/schemas/__init__.py` وإلى `COURSE` في `templates.py` (يتحقق `assert` من التطابق).
2. أضيفيها إلى `LANGS` في `frontend/src/i18n.js` (وإلى `RTL` إن كانت من اليمين لليسار)، وإلى `LANG_NAMES` في `LandingPage.jsx` والمبدّل في `AdminLayout.jsx`.
3. انسخي `public/locales/en/translation.json` إلى مجلد اللغة وترجميه، وأضيفي `langs.<code>` في كل الملفات، ثم `npm run check:locales`.

## النشر (خيارات)

- **Render (جاهز):** `render.yaml` في جذر المستودع يبني `landing/Dockerfile`. في الصورة: `PRODUCTION=true`، وقاعدة البيانات `/data/landing.db`، والصور في `/data/uploads`. الخادم يرفض البدء إن بقيت `ADMIN_PASSWORD` أو `SECRET_KEY` على القيم الافتراضية. الخطة المجانية بلا قرص، فالبيانات تُمسح عند كل نشر. للإنتاج: `plan: starter` مع كتلة `disk` على `/data`.
- **Docker على أي خادم:** `docker build -t landing landing/` ثم `docker run -p 8000:8000 -e ADMIN_PASSWORD=… -e SECRET_KEY=… -v landing-data:/data landing`.
- **بدون Docker (أي VPS أو Railway):** أمر البناء `cd landing/frontend && npm ci && npm run build && cd ../backend && uv sync --frozen`، وأمر التشغيل `cd landing/backend && uv run uvicorn main:app --host 0.0.0.0 --port $PORT`. اربطي قرصًا دائمًا بمجلد `backend/` (أو استعملي PostgreSQL ومجلد رفع على القرص الدائم).
- لا تنشري بكلمة المرور الافتراضية: الخادم يعمل بها، لكنها معروفة.
