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

## 5. الوحدة الثانية: الشخصيات والمشاهد

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| مريم | 2.1 | `MARYAM: a 28-year-old Arab engineer, light-medium skin, oval face, dark hair pulled back fully from the forehead, wearing a light blue shirt` |
| حنان | 2.2 | `HANAN: a 33-year-old Arab pharmacist, medium golden skin with warm undertone, wearing a soft mustard hijab and a white blouse` |
| كوثر | 2.3 | `KAWTHAR: a 19-year-old Arab student, light wheat skin with a slightly shiny T-zone, curly dark hair in a bun, wearing a grey hoodie` |
| بشرى | 2.4 | `BUSHRA: a 31-year-old Arab designer, tan skin, almond eyes with hooded lids, wearing a black turtleneck and a light taupe hijab` |
| رجاء | 2.5 | `RAJAA: a 37-year-old Arab accountant, medium brown skin, thin upper lip with a clearly defined Cupid's bow, wearing a navy hijab` |
| هاجر | 2.6 | `HAJAR: a 29-year-old Arab teacher, light skin with warm undertone, round face, round eyes, full lips, short dark bob haircut, wearing a coral cardigan` |

**2.1 (المثال):**
```
Shot A: MARYAM stands by a window, hair pulled back, holding her phone straight at eye level and taking a front-facing photo.
Shot B: Overhead close-up: a printed photo of her face on a desk; her hand lays a small transparent ruler across the forehead, the cheekbones and the jaw, then vertically from hairline to chin, writing small numbers (unreadable).
Shot C: She traces the outline of her reflection on a mirror with a kohl pencil, steps back and nods: an oval shape. [Style block]
```
**2.2 (المثال):**
```
Shot A: Close-up of HANAN's inner wrist in daylight by a window, greenish veins visible.
Shot B: She holds a gold bracelet, then a silver one, next to her cheek, comparing in the mirror; the gold makes her skin glow.
Shot C: She drapes an ivory scarf, then a bright white scarf, under her chin; she smiles at the ivory one. [Style block]
```
**2.3 (المثال):**
```
Shot A: KAWTHAR washes her face with a gentle cleanser at a bathroom sink, pats it dry with a soft towel.
Shot B: A wall clock or phone timer suggests thirty minutes passing (no readable numbers).
Shot C: Close-up: she presses a white tissue on her forehead and nose, the tissue shows a light oily mark; then on her cheek, the tissue stays clean. [Style block]
```
**2.4 (المثال):**
```
Shot A: Close-up of BUSHRA looking straight ahead into a mirror, eyes open, her hooded lid covering most of the mobile lid; a freshly drawn eyeliner disappears under the fold.
Shot B: She holds a thin pencil horizontally across the inner corner of her eye to compare the outer corner level.
Shot C: She writes a short note in a notebook (unreadable) and nods with understanding. [Style block]
```
**2.5 (المثال):**
```
Shot A: Overhead: a printed close-up photo of RAJAA's lips; her hand draws a horizontal line where the lips meet and measures each lip with a small ruler.
Shot B: Close-up of RAJAA applying a medium rose lipstick, then tapping a tiny highlight above her Cupid's bow; her upper lip now looks balanced. [Style block]
```
**2.6 (المثال):**
```
Shot A: HAJAR at a sunny desk opens a notebook and writes a title at the top of a page (unreadable), then fills a neat table of eight rows.
Shot B: She glues small printed diagrams of face shapes and eye shapes beside the table and circles one in each.
Shot C: In a store aisle, she checks a note on her phone, then confidently picks one unbranded foundation bottle. [Style block]
```

## 6. الوحدة الثالثة: الشخصيات والمشاهد

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| أسماء | 3.1 | `ASMAA: a 29-year-old Arab office employee, light-medium skin with an oily T-zone, wearing a lilac hijab and a white shirt` |
| زهرة | 3.2 | `ZAHRA: a 20-year-old Arab student, wheat-tan skin with olive undertone, long dark hair in a braid, wearing a denim jacket` |
| فاطمة الزهراء | 3.3 | `FATIMA: a 36-year-old Arab mother, light skin, soft bluish under-eye circles and mild redness beside the nose, wearing a sage-green hijab` |
| سهام | 3.4 | `SIHAM: a 25-year-old Arab bride-to-be, deep brown skin with combination type, wearing an ivory satin robe and a soft white headscarf` |
| أمل | 3.5 | `AMAL: a 42-year-old Arab seamstress, medium skin, a few small blemishes on the cheeks, wearing a teal hijab and a cardigan, in a bright home sewing corner` |

**3.1 (المثال):**
```
Shot A: ASMAA washes her face at a sink with a gentle cleanser, pats dry.
Shot B: She replaces a heavy cream jar with a light gel moisturizer (unbranded), applies it, then a light sunscreen; she waits, glancing at the window light.
Shot C: She taps a mattifying primer only on her nose and forehead, then applies foundation that stays smooth. [Style block]
```
**3.2 (المثال):**
```
Shot A: In a bright store near the entrance, ZAHRA swatches three unbranded foundation shades as stripes along her jawline, from cheek to neck.
Shot B: She steps into daylight by the door and looks in a hand mirror; one stripe disappears completely into her skin.
Shot C: At home she dots foundation on forehead, cheeks, nose and chin and blends outward with a damp sponge down to the neck; no visible line. [Style block]
```
**3.3 (المثال):**
```
Shot A: Close-up: FATIMA after foundation, the redness beside her nose is already gone, but a grey-blue shadow remains under the inner eye.
Shot B: Macro: she taps a tiny amount of peach corrector only on the darkest area near the inner corner of the eye.
Shot C: She dots a concealer one shade lighter on top and taps it with her ring finger; her eyes look fresh and rested. [Style block]
```
**3.4 (المثال):**
```
Shot A: SIHAM looks at a trial photo on a phone screen showing white patches under her eyes (blurred, no readable UI).
Shot B: She presses a skin-toned loose powder with a soft brush only on her T-zone, a very light touch under the eyes.
Shot C: Eyes closed, she mists a setting spray from arm's length; then a friend takes a flash photo and they smile at the result. [Style block]
```
**3.5 (المثال):**
```
Shot A: AMAL washes makeup brushes under lukewarm water, bristles pointing down, with gentle soap, until the water runs clear.
Shot B: The brushes lie flat to dry on a clean towel; she sets a reminder on her phone (no readable text).
Shot C: She throws away an old dried mascara, then dabs a small amount of a new product on her inner forearm for a patch test. [Style block]
```

## 7. الوحدة الرابعة: الشخصيات والمشاهد

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| صفاء | 4.1 | `SAFAA: a 32-year-old Arab office employee, wheat-tan skin with warm undertone, wearing a camel hijab and a navy blazer` |
| منى | 4.2 | `MONA: a 34-year-old Arab teacher, round face, light-medium skin, wearing a soft blue hijab and a grey cardigan` |
| ريم | 4.3 | `REEM: a 22-year-old Arab student, wheat skin with combination type, a clearly defined Cupid's bow, dark wavy hair tied back, wearing a cream sweater` |
| سناء | 4.4 | `SANAA: a 38-year-old Arab lawyer, long oblong face, fair skin with cool undertone, wearing a burgundy hijab and a black suit jacket` |
| إلهام | 4.5 | `ILHAM: a 27-year-old Arab nurse, heart-shaped face, medium skin with warm undertone and dry type, wearing a mint hijab and a white top` |

**4.1 (المثال):**
```
Shot A: SAFAA looks in a mirror; an orange shimmering bronzer under her cheekbones reads as a flat patch of color.
Shot B: She swatches a matte neutral-brown contour stick on her jawline beside a window and compares it with the bronzer; the matte shade melts into a soft shadow.
Shot C: She sculpts under the cheekbones with the matte shade and sweeps a light bronzer on the top of her forehead and cheeks; a natural, warm result. [Style block]
```
**4.2 (المثال):**
```
Shot A: MONA presses two fingertips under her cheekbone to find the hollow.
Shot B: She draws an angled contour line from the top of her ear toward the corner of her mouth, stopping below the middle of the eye, then touches the sides of the forehead and jaw.
Shot C: She blends upward and outward with a clean sponge, adds a vertical highlight down the center of the forehead, nose and chin; her face looks gently longer. [Style block]
```
**4.3 (المثال):**
```
Shot A: Macro: REEM taps a champagne satin highlighter on the top of her cheekbone with a fingertip.
Shot B: A tiny dot on the inner eye corner and a thin line down the bridge of the nose; her forehead stays bare.
Shot C: Extreme close-up: two tiny dots of highlight just above the peaks of her Cupid's bow; the lip line catches the window light. [Style block]
```
**4.4 (المثال):**
```
Shot A: SANAA, mid-shot, with blush swept diagonally toward the temple, making her long face look longer.
Shot B: She smiles to find the apple of her cheek and dabs a dusty-rose blush on it with a fluffy brush.
Shot C: She blends horizontally toward the ear, not upward; side-by-side feel of a more balanced face with a natural flush. [Style block]
```
**4.5 (المثال):**
```
Shot A: ILHAM applies a hydrating foundation and under-eye concealer, then cream contour on the sides of her forehead and temples, and a tiny touch on the chin tip.
Shot B: She dabs a peach cream blush low and slightly horizontal on her cheeks, sets with a light veil of translucent powder, and adds satin highlight on the cheekbones and above the Cupid's bow.
Shot C: She stands by a window turning her face left and right, notices a faint line under her left cheekbone, and blends it away with small circular motions. [Style block]
```

## 8. الوحدة الخامسة: الشخصيات والمشاهد

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| خولة | 5.1 | `KHAWLA: a 23-year-old Arab student, round face, light-medium skin, short straight dark brows, wearing a mustard hijab and a denim shirt` |
| رقية | 5.2 | `RUQAYYA: a 30-year-old Arab photographer, black hair, warm medium skin, brows sparse at the tail, wearing a dark green hijab and a utility vest` |
| لمياء | 5.3 | `LAMYAA: a 33-year-old Arab teacher, brown eyes, medium lids, wheat skin, wearing a coral hijab and a beige blouse` |
| بشرى | 5.4 | نفس وصف `BUSHRA` في القسم 5 (الدرس 2.4)، مع صورتها المرجعية نفسها |
| نادية | 5.5 | `NADIA: a 31-year-old Arab nurse, downturned eyes, tan skin, wearing a navy hijab and light-blue scrubs` |
| منار | 5.6 | `MANAR: a 24-year-old Arab student, straight lashes and hooded lids, fair skin, long dark hair in a low ponytail, wearing a lavender sweater` |

**تنبيه خاص بالكحل (5.5):** لا تُظهري في الفيديو كحلاً تقليدياً بعلامة أو عبوة معروفة. استعملي عبوة سوق عامة بلا كتابة، وقلماً بلا علامة تجارية.

**5.1 (المثال):**
```
Shot A: KHAWLA holds a slim pencil vertically from the side of her nostril up to the start of her brow in a mirror.
Shot B: She angles the pencil across the outer edge of her iris and marks a tiny dot for the arch, then angles it through the outer eye corner; her short tail ends before the line.
Shot C: She lightly sketches a higher arch with a soft angle with a brow pencil, connecting the three dots; no tweezers in sight. [Style block]
```
**5.2 (المثال):**
```
Shot A: Close-up: RUQAYYA's harsh black-pencil brows; she wipes them off with a cotton pad.
Shot B: She brushes the hairs upward with a spoolie, then draws short hair-like strokes in a dark brown pencil along the sparse tail.
Shot C: Light upward strokes at the brow head only, a quick blend with the spoolie, then clear brow gel; soft, natural brows in daylight. [Style block]
```
**5.3 (المثال):**
```
Shot A: Macro: LAMYAA sweeps a matte medium-brown shade into her crease with a fluffy brush in windshield-wiper motions.
Shot B: She pats a golden shade onto the mobile lid with a fingertip, then presses a deep brown into the outer V and blends toward the crease.
Shot C: A beige shade on the brow bone and inner corner; she opens her eyes to the window light, showing soft depth with no harsh edges. [Style block]
```
**5.4 (المثال):**
```
Shot A: BUSHRA, eyes open looking straight into the mirror, places a tiny pencil dot just above her hooded fold.
Shot B: Eyes closed, she blends a transition shade up to that dot, above her natural crease, and lifts a deeper shade at the outer corner.
Shot C: She opens her eyes: the depth stays visible above the fold, and a light shimmer on the lid catches the light as she blinks. [Style block]
```
**5.5 (المثال):**
```
Shot A: NADIA sets aside an unlabeled market kohl pot and picks up a plain, unbranded eye pencil with an ingredients sheet beside it.
Shot B: Macro: she draws a thin line along the upper lash line, starting the wing slightly before the outer corner and angling it toward the tail of the brow.
Shot C: No liner on the outer lower lash line; her eye looks lifted and fresh as she smiles at the mirror. [Style block]
```
**5.6 (المثال):**
```
Shot A: MANAR clamps a lash curler near the roots without touching the skin, then again at the middle of the lashes.
Shot B: Macro: she pulls the wand out without pumping, wipes the excess, and wiggles it at the roots before sweeping up, angling outer lashes outward.
Shot C: She looks down for a few seconds while the mascara dries; then looks up: lifted lashes, no smudge on the hooded lid. [Style block]
```

## 9. الوحدة السادسة: الشخصيات والمشاهد

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| خديجة | 6.1 | نفس وصف `KHADIJA` في القسم 3 (الدرس 1.2)، مع صورتها المرجعية نفسها؛ هنا بفستان مناسبة ناعم بدل البلوزة |
| رجاء | 6.2 | نفس وصف `RAJAA` في القسم 5 (الدرس 2.5)، مع صورتها المرجعية نفسها |
| فاطمة | 6.3 | `FATIMA_B: a 22-year-old Arab student, wheat skin with warm undertone, wearing a terracotta hijab and a cream knit top` (شخصية مختلفة عن فاطمة الزهراء في الوحدة الثالثة: استعملي معرّفاً مختلفاً وصورة مرجعية مختلفة) |
| إيمان | 6.4 | `IMANE: a 26-year-old Arab bride, light-medium skin, slightly dry lips, wearing an ivory bridal robe and a delicate lace headscarf, in a softly lit bridal room` |

**6.1 (المثال):**
```
Shot A: Macro: KHADIJA, sharpened rose lip pencil in hand, draws a tiny X crossing just above the dip of her Cupid's bow.
Shot B: She follows the upper lip edge with short connected strokes from each peak to the mouth corner, then outlines the lower lip from the center out.
Shot C: She fills with rose lipstick, taps a tiny dot of highlight above each peak, and cleans the edge with a fine brush of concealer; the bow looks crisp and natural. [Style block]
```
**6.2 (المثال):**
```
Shot A: Close-up: RAJAA's thin upper lip beside a fuller lower lip, natural light.
Shot B: With a lip pencil close to her natural lip color, she overlines just the center of the upper lip by under a millimeter at the peaks, returning exactly to the natural edge before the corners.
Shot C: She fills both lips with a medium shade, adds a clear gloss to the center of the upper lip and a dot of highlight above the bow; balanced, natural lips from a distance. [Style block]
```
**6.3 (المثال):**
```
Shot A: FATIMA_B in daylight wears a cool pink lipstick that makes her warm skin look dull.
Shot B: She swatches three unbranded shades on her fingertips: caramel nude, brick, and a matte copper red.
Shot C: Quick cuts: caramel nude with a backpack at university, brick at a family visit, copper red at a wedding; her skin looks brighter each time. [Style block]
```
**6.4 (المثال):**
```
Shot A: IMANE gently buffs her lips with a damp tissue, applies a fragrance-free balm, then blots the excess.
Shot B: Macro: she lines and fully fills her lips with pencil, applies lipstick with a brush from the center outward, blots on a tissue, and dusts translucent powder through a thin tissue.
Shot C: A second coat and a clean edge with concealer; later, at the celebration (blurred guests), she drinks through a straw and her color stays intact. [Style block]
```

## 10. الوحدة السابعة: الشخصيات والمشاهد

أسماء هذه الوحدة تتكرر مع شخصيات سابقة، لكنهن نساء مختلفات (أعمار ومهن مختلفة). استعملي المعرّفات أدناه وصوراً مرجعية جديدة، ولا تخلطيهن بـ SALMA وASMAA وAMINA وZAINAB.

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| سلمى | 7.1 | `SALMA_B: a 29-year-old Arab nurse, oval face, light-medium skin with combination type, wearing a white hijab and a light cardigan, in a small bright bathroom at dawn` |
| أسماء | 7.2 | `ASMAA_B: a 34-year-old Arab accountant, oily skin with warm undertone, wearing a chocolate-brown hijab and a cream blazer, in a modern office` |
| آمنة | 7.3 | `AMNA: a 31-year-old Arab woman, almond eyes with slightly hooded lids, medium skin with neutral undertone, wearing an elegant dusty-rose hijab and a satin evening abaya` |
| زينب | 7.4 | `ZAINAB_B: a 24-year-old Arab bride-to-be, medium skin with warm undertone and combination type, wearing a soft peach robe and a light headscarf` |
| شيماء | 7.5 | `SHAIMAA: a 27-year-old Arab graphic designer, light-medium skin, wearing a slate-grey hijab and a striped shirt` |

**7.1 (المثال):**
```
Shot A: SALMA_B at dawn applies a light moisturizer and sunscreen; a phone stopwatch runs on the counter (no readable text).
Shot B: Quick cuts: tinted moisturizer with fingers, concealer under the eyes only, tinted brow gel, lash curler then mascara.
Shot C: She dabs the same cream blush on her cheeks and lips, sweeps light powder on forehead and nose, and steps out the door, fresh and natural. [Style block]
```
**7.2 (المثال):**
```
Shot A: Morning: ASMAA_B applies a mattifying primer and a medium-coverage foundation, then a soft warm bronzer under the cheekbone.
Shot B: A warm brown shade in the crease and a thin brown line at the lash line; she lines and fills her lips, then a caramel satin nude.
Shot C: Midday at her desk under office light: she presses a blotting paper, then pressed powder, and refreshes her lipstick in a compact mirror. [Style block]
```
**7.3 (المثال):**
```
Shot A: AMNA, eyes open, marks where the color must show above her hooded fold, then blends a brown transition shade there.
Shot B: Macro: deep brown on the lid and outer V blended up and out, a tiny gold shimmer in the center of the lid, kohl pencil on the upper tightline, two coats of mascara.
Shot C: Dusty-rose lips, soft blush, a mist of setting spray; she walks into a softly lit engagement hall (blurred guests). [Style block]
```
**7.4 (المثال):**
```
Shot A: ZAINAB_B at a makeup trial with a makeup artist, wearing a top close to her dress color.
Shot B: Her friend takes photos with and without flash; on the phone screen (no readable UI) the flash photo shows a white cast under her eyes.
Shot C: The artist swaps the powder; a new flash photo looks natural. Later, a small bag with lipstick, tissues and cotton swabs is handed to her sister. [Style block]
```
**7.5 (المثال):**
```
Shot A: SHAIMAA by a window takes a daylight selfie and frowns at a line on her jaw and heavy powder under her eyes.
Shot B: She swatches two foundation shades on her jaw and picks the one that disappears; she lightly re-powders under the eyes with a small brush.
Shot C: She checks a mascara's opening date on a sticker (no readable text), throws it away, steps back one meter from the mirror and smiles. [Style block]
```

## 11. الوحدة الثامنة: الشخصيات والمشاهد

ليلى ومريم وأسماء وهاجر في هذه الوحدة نساء مختلفات عن صاحبات الأسماء نفسها سابقاً (والمدرّبة LAYLA شخصية ثابتة لا تُستعمل هنا). استعملي المعرّفات أدناه وصوراً مرجعية جديدة. أما حنان (8.6) فهي نفسها حنان الوحدة الثانية.

| الشخصية | الدرس | الوصف الثابت |
|---|---|---|
| ليلى | 8.1 | `LAILA_B: a 35-year-old Arab teacher, pear body shape (hips clearly wider than shoulders), light-medium skin, wearing a teal hijab and a loose cream blouse with dark trousers` |
| مريم | 8.2 | `MARYAM_B: a 28-year-old Arab woman, fair skin with warm undertone, light-brown hair visible at the hairline under a loose wrap, hazel eyes, no makeup, in daylight by a window` |
| نوال | 8.3 | `NAWAL: a 26-year-old Arab woman, round face, short neck, medium skin, wearing a soft grey hijab` |
| عائشة | 8.4 | `AISHA: a 40-year-old Arab woman, apple body shape, medium-deep skin, wearing a navy hijab` |
| أسماء | 8.5 | `ASMAA_C: a 23-year-old Arab student, long oblong face, warm medium skin (autumn palette), trying hijab styles in front of a mirror` |
| حنان | 8.6 | نفس وصف `HANAN` في القسم 5 (الدرس 2.2)، بوجه دائري، مع صورتها المرجعية نفسها؛ هنا بعباءة كحلية وحجاب خوخي |
| هاجر | 8.7 | `HAJAR_B: a 30-year-old Arab engineer, square face, cool undertone, clearly defined Cupid's bow, rectangle body shape, wearing a blue-grey abaya with a thin belt and a lavender hijab` |

**تنبيه خاص بالوحدة الثامنة:** مشاهد القياس والقصّات بملابس محتشمة كاملة دائماً، والقياس فوق الملابس. لا لقطات قريبة للجسم؛ اكتفي بلقطات متوسطة ورسوم توضيحية للأشكال.

**8.1 (المثال):**
```
Shot A: LAILA_B in a fitting room frowns as a pair of trousers feels tight at the hips while the blouse fits well.
Shot B: At home, fully clothed, her sister measures her shoulders with a soft tape measure over a light top; LAILA_B writes numbers in a notebook (no readable text).
Shot C: She compares the numbers with a simple body-shape illustration on a tablet (no readable UI) and nods, writing one word on her features card. [Style block]
```
**8.2 (المثال):**
```
Shot A: MARYAM_B, bare-faced by a window, holds a gold fabric then a silver fabric under her chin.
Shot B: She drapes a peach scarf, then a grey scarf near her face; with peach her skin looks clearer and her eyes brighter.
Shot C: She lays out a small capsule of fabrics: creamy beige, camel, peach, coral and turquoise. [Style block]
```
**8.3 (المثال):**
```
Shot A: NAWAL scrolls old photos (blurred, no readable UI) where she wears high round necklines.
Shot B: She changes into a top with a high V-neck closed by a neutral inner layer, under her hijab.
Shot C: Side-by-side mirror shots in daylight: with the V-neck her face and neck look longer. [Style block]
```
**8.4 (المثال):**
```
Shot A: AISHA in an abaya with a wide belt at the middle of the waist looks at the mirror, unsure.
Shot B: She switches to a long open crepe abaya over a one-color navy outfit with a high V-neck.
Shot C: Medium shot walking down a hallway: a long, flowing vertical line; she smiles with confidence. [Style block]
```
**8.5 (المثال):**
```
Shot A: ASMAA_C with her hijab styled high on top of the head; her long face looks longer.
Shot B: She puts on an underscarf sitting slightly lower on the forehead, then wraps an olive cotton hijab with soft volume at the sides and no height on top.
Shot C: She pins it with a safe-head pin away from the eyes and compares both styles in daylight. [Style block]
```
**8.6 (المثال):**
```
Shot A: HANAN tries several statement pieces at once over her navy abaya and peach hijab, then shakes her head.
Shot B: She keeps only a long gold V-shaped necklace, adds a slim gold watch and a simple ring, and picks a camel bag and shoes.
Shot C: Peach lipstick; she steps back one meter from the mirror and sees a calm, harmonious look. [Style block]
```
**8.7 (المثال):**
```
Shot A: HAJAR_B fills a printed look card at a desk (no readable text), glancing at her features card.
Shot B: Quick cuts: soft contour on the jaw corners, rose blush, taupe eyes, dusty-rose lips with the bow defined; blue-grey abaya with a thin belt, lavender hijab in a soft oval frame, a small silver brooch.
Shot C: She stands on a conference stage (blurred audience), poised and confident; the instructor LAYLA smiles from the side, closing the series. [Style block]
```
