# برومبتات توليد الفيديو: شخصيات طبيعية واحترافية (الوحدة الأولى)

هذه البرومبتات مكتوبة **بالإنجليزية** لأن مولدات الفيديو (Veo وKling وSora وRunway وHailuo وغيرها) تفهمها أدق. الشرح بالعربية.
كل برومبت يقابل مشهداً من `scripts/ar/unit1_rows.json` (عمود «النوع» = عرض توضيحي، أو لقطات مساعدة B-roll للشرائح).

## 1. قواعد ثابتة تضاف إلى كل برومبت

**أسلوب التصوير (Style block):** انسخيه في نهاية كل برومبت كما هو.
```
Photorealistic, natural documentary-style beauty tutorial footage. Soft daylight from a large window, warm neutral color grade, shallow depth of field, 50mm lens look, gentle handheld stability. Real skin texture with visible pores and natural tone variation, no beauty filter, no plastic skin, no heavy retouching. Modest, elegant clothing. Calm, confident, kind expressions. Clean minimal interior: cream walls, wooden vanity, a round mirror, a few plants. 4K, 24fps.
```

**ما يُستبعد (Negative prompt):** للمولدات التي تقبله.
```
plastic skin, airbrushed face, uncanny eyes, extra fingers, deformed hands, distorted lips, asymmetrical eyes, cartoon, anime, over-saturated makeup, glitter overload, revealing clothing, logos, brand names, readable text, watermark, subtitles
```

**قواعد للفريق:**
- لا تضعي نصاً عربياً داخل الفيديو المولَّد، فالمولدات تكتبه خاطئاً. النصوص والعناوين تضاف في المونتاج.
- لا شعارات ولا أسماء ماركات على المنتجات (عبوات بيضاء أو ذهبية بسيطة).
- لا تقليد لشخص حقيقي أو مشهورة. الشخصيات أدناه متخيَّلة.
- راجعي اليدين والعينين والشفتين في كل لقطة قبل اعتمادها، فهي أكثر ما يتشوه.
- لثبات الشخصية بين المشاهد: ولّدي أولاً **صورة مرجعية** لكل شخصية (انظري `image-prompts.md`، القسم 1)، ثم استعملي ميزة «صورة إلى فيديو» (Image-to-video) أو «مرجع الشخصية» (Character reference) في المولد.
- المدة: أغلب المولدات تعطي 5 إلى 10 ثوانٍ في اللقطة. ولّدي لقطتين أو ثلاثاً لكل مشهد، ثم ركّبيها على صوت السيناريو.

## 2. بطاقات الشخصيات (Character bible)

انسخي وصف الشخصية في بداية كل برومبت يظهر فيه.

| الشخصية | الدور | الوصف الثابت (بالإنجليزية) |
|---|---|---|
| المدرّبة ليلى | مقدّمة السلسلة | `LAYLA: a warm Arab makeup instructor in her late 30s, light olive skin with warm undertone, soft oval face, defined brows, wearing an elegant dusty-rose hijab wrapped softly around the face and a cream long-sleeved blouse, natural polished makeup with rose-nude lips` |
| سلمى | الدرس 1.1 | `SALMA: a 21-year-old Arab university student, medium wheat-toned skin, round face, large dark eyes, very defined Cupid's bow, long dark-brown hair tied back in a low ponytail, wearing a simple navy sweater` |
| خديجة | الدرس 1.2 | `KHADIJA: a 30-year-old Arab schoolteacher, light skin with cool undertone, heart-shaped face, clearly defined Cupid's bow with sharp peaks, wearing a soft grey hijab and a white blouse` |
| نور | الدرس 1.3 | `NOUR: a 26-year-old Arab office employee, tan skin with neutral undertone, almond eyes with a narrow mobile lid and a wide brow bone, shoulder-length wavy black hair, wearing a beige blazer` |
| زينب | الدرس 1.4 | `ZAINAB: a 35-year-old Arab homemaker, medium-deep brown skin with warm undertone, square face, natural full brows slightly short at the tail, wearing an olive-green hijab and a cream dress` |
| أمينة | الدرس 1.5 | `AMINA: a 40-year-old Arab businesswoman, deep brown skin with warm undertone, oval-diamond face with high cheekbones, wearing a burgundy hijab, a camel long cardigan and small gold earrings hidden by the hijab` |

تنوع لون البشرة والحجاب مقصود: السلسلة لكل النساء.

## 3. برومبتات المشاهد

### الدرس 1.1 مدخل: لماذا تتعلمين خريطة وجهك؟
**المشهد 1 (الخطاف):**
```
SALMA sits at a wooden vanity covered with many makeup products. She is wearing heavy black kohl, dark burgundy lipstick and strong blush. She looks into the round mirror, tilts her head and frowns slightly, unsure and tired. Slow push-in from over her shoulder to her reflection. [Style block]
```
**المشهد 7 (المثال: قبل وبعد):**
```
Shot A: SALMA stands by a large window in soft daylight, bare face, holding her phone at arm's length and taking a front-facing photo. Calm and curious expression.
Shot B: Close-up of SALMA's lips, her fingertip gently tracing her clearly defined Cupid's bow.
Shot C: SALMA after: a thin soft eyeliner, natural skin, clear rose-red lipstick that highlights her Cupid's bow; she smiles confidently at the mirror. Smooth match cut from before to after. [Style block]
```
**لقطات مساعدة للشرائح (B-roll):**
```
LAYLA speaks warmly to camera, medium shot, seated by a window, hands gently gesturing as if explaining. [Style block]
Macro shot: a soft brush places a touch of luminous highlighter on a cheekbone, light catching the skin; then a matte brown contour shade blended softly under the cheekbone. [Style block]
```

### الدرس 1.2 الشفتان: قوس كيوبيد والميزاب وحافة الشفة
**المشهد 1 (الخطاف):**
```
Extreme close-up of KHADIJA's lower face in soft daylight, no lipstick. Her index finger starts under the nose, slides slowly down the philtrum groove and stops at the dip of her Cupid's bow, then traces the two peaks. Very shallow depth of field, slow motion. [Style block]
```
**المشهد 7 (المثال):**
```
Shot A: KHADIJA sits at a vanity, takes a close-up photo of her lips with her phone.
Shot B: Close-up: she lines her Cupid's bow precisely with a pink lip liner, short careful strokes.
Shot C: She fills her lips with rose-pink lipstick, then taps a tiny dot of highlighter above each peak with her fingertip. She checks the mirror and smiles softly. [Style block]
```
**B-roll:**
```
Macro, clean beauty shot of natural lips with a clearly visible Cupid's bow and vermilion border, neutral skin tone, soft daylight, no lipstick, slight smile. [Style block]
```

### الدرس 1.3 العينان: الجفن والثنية والموق واللحاظ
**المشهد 1 (الخطاف):**
```
Split-screen style sequence: left, a close-up of NOUR's eye with one flat eyeshadow color covering the whole lid up to the brow, the eye looks smaller; right, the same eye with a light shade on the brow bone, a medium soft shade in the crease and a light touch on the inner corner, the eye looks larger and brighter. [Style block]
```
**المشهد 7 (المثال):**
```
Shot A: NOUR looks straight ahead into the mirror, eyes open; slow push-in to the visible crease of her upper lid.
Shot B: She closes her eyes gently; the camera shows the mobile lid between lash line and crease.
Shot C: With a small fluffy brush she sweeps a soft taupe shade only in the crease, then dabs a light champagne shade on the inner corner. She opens her eyes, which look wider. [Style block]
```
**B-roll:**
```
Macro eye close-up, open then gently closed, showing brow bone, crease, mobile lid, lash line, inner and outer corners, natural lashes, soft daylight. [Style block]
```

### الدرس 1.4 الحاجبان والجبهة والأنف
**المشهد 1 (الخطاف):**
```
ZAINAB faces the mirror and holds a long thin makeup pencil vertically from the side of her nostril up to the start of her eyebrow, then tilts it toward the outer corner of her eye to show where the brow should end. Close-up, steady, instructional. [Style block]
```
**المشهد 7 (المثال):**
```
Shot A: ZAINAB aligns the pencil from the nostril through the outer edge of the iris to the brow arch and marks a tiny dot with a brow pencil.
Shot B: She aligns the pencil from the nostril to the outer corner of her eye and marks the tail point, slightly beyond where her brow ends.
Shot C: With light hair-like strokes she extends the tail of her brow to the dot, then repeats on the other brow. Her face looks more balanced; she nods with satisfaction. [Style block]
```
**B-roll:**
```
Slow pan over a calm face in profile and front view, soft light revealing the forehead, the smooth area between the brows, the temples, the nasal bridge and the nose tip. No makeup labels, no text. [Style block]
```

### الدرس 1.5 الخدّان والفك والعنق، ومشروع خريطة وجهي
**المشهد 1 (الخطاف):**
```
AMINA touches her face in front of the mirror: her fingertips feel the cheekbone from under the eye toward the ear, then she gently sucks in her cheeks to reveal the hollow, then smiles warmly so the apples of her cheeks rise. Medium close-up, soft daylight. [Style block]
```
**المشهد 7 (المثال):**
```
Shot A: AMINA at a wooden desk with a large printed front-facing photo of herself and a fine pen.
Shot B: Overhead close-up: her hand writes small neat labels with arrows around the printed face (labels unreadable, blurred), pointing to lips, eyes, brows, nose, cheeks, jaw and neck.
Shot C: She holds up the finished face map next to her face, proud and smiling, near a mirror. [Style block]
```
**B-roll ختامي للوحدة:**
```
LAYLA smiles to camera and gives a small congratulating gesture; behind her, softly out of focus, a wall with five printed face maps pinned neatly. [Style block]
```

## 4. ترتيب العمل المقترح
1. ولّدي الصور المرجعية للشخصيات الست، واعتمديها.
2. ولّدي لقطات كل درس من الصور المرجعية (صورة إلى فيديو).
3. سجّلي الصوت من عمود «النص المنطوق»، ثم ركّبي اللقطات على الصوت.
4. أضيفي الشرائح والرسوم من `images/` والنصوص العربية في المونتاج.
5. ضعي في الوصف وفي زاوية الفيديو: «مشاهد مولَّدة بالذكاء الاصطناعي لأغراض التوضيح».
