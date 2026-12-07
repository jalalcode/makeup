# برومبتات توليد الصور: Shorts والمونتاج والصفحة التعريفية والإعلانات

البرومبتات **بالإنجليزية** لأن مولدات الصور (Midjourney وImagen وFLUX وDALL·E وغيرها) تفهمها أدق. الشرح بالعربية.
الشخصيات (LAYLA وSALMA وKHADIJA وNOUR وZAINAB وAMINA) معرّفة في `video-prompts.md`، القسم 2. انسخي وصف الشخصية مكان اسمها.

## 0. قواعد ثابتة

**أسلوب الصورة (Style block):**
```
Photorealistic editorial beauty photography, soft natural window light, warm neutral palette of cream, dusty rose and soft gold, real skin texture with pores, no beauty filter, modest elegant styling, clean minimal background, high detail, shot on 85mm lens.
```
**ما يُستبعد:**
```
text, letters, Arabic text, watermark, logo, brand names, plastic skin, airbrushed, extra fingers, deformed hands, distorted eyes, revealing clothing, cluttered background
```
**قواعد:**
- **لا نص داخل الصورة المولَّدة.** العناوين العربية تضاف في Canva أو Figma أو Photoshop، لأن المولدات تكتب العربية خاطئة.
- اتركي **مساحة فارغة للنص**، وكل برومبت أدناه يحدد مكانها (`negative space on the left/top`).
- المقاسات: 9:16 للـShorts والقصص، و16:9 للمونتاج والغلاف، و1:1 و4:5 للمنشورات، و1.91:1 أو 16:9 للصفحة التعريفية.
- الهوية البصرية: الوردي الترابي `#b0306a` للعناوين، والكريمي `#fffaf6` للخلفيات، والذهبي الخفيف للمسات.

## 1. الصور المرجعية للشخصيات (تُولَّد أولاً)
```
Character reference sheet of [CHARACTER DESCRIPTION]: front view, three-quarter view and profile, neutral expression and soft smile, plain cream background, even soft light, waist-up. [Style block] --ar 3:2
```
اعتمدي صورة واحدة لكل شخصية، واستعمليها مرجعاً (Character reference أو Image prompt) في كل ما يلي.

## 2. صور الـShorts (9:16)

**غلاف Short «أين قوس كيوبيد؟»:**
```
Vertical close-up portrait of KHADIJA, her fingertip pointing gently at her clearly defined Cupid's bow, curious friendly expression, soft daylight, negative space in the upper third for a title. [Style block] --ar 9:16
```
**غلاف Short «نقطة تركيز واحدة»:**
```
Vertical split image: top half SALMA with heavy kohl and dark lipstick looking tired, bottom half the same SALMA with soft eyeliner and clear rose lipstick looking radiant, identical pose and light. [Style block] --ar 9:16
```
**غلاف Short «الخطوط الثلاثة للحاجب»:**
```
Vertical portrait of ZAINAB holding a long thin pencil diagonally from her nostril to the outer corner of her eye, focused expression, negative space at the top. [Style block] --ar 9:16
```
**غلاف Short «اعرفي خدك في 10 ثوانٍ»:**
```
Vertical portrait of AMINA smiling broadly so the apples of her cheeks lift, her fingertips resting on her cheekbones, joyful, negative space at the top. [Style block] --ar 9:16
```
**غلاف Short «الثنية والجفن المتحرك»:**
```
Vertical macro beauty shot of NOUR's open eye showing the crease, mobile lid and brow bone, soft taupe shade only in the crease, negative space at the bottom. [Style block] --ar 9:16
```

## 3. صور المونتاج والغلاف (16:9)

**غلاف السلسلة (Thumbnail رئيسي):**
```
Wide portrait of LAYLA smiling warmly at camera, seated at an elegant wooden vanity with a round mirror, a few unbranded makeup brushes in a ceramic cup, warm window light, subject on the right third, generous negative space on the left for an Arabic title. [Style block] --ar 16:9
```
**خلفية شريحة عامة:**
```
Soft-focus minimal flat lay on cream linen: unbranded makeup brushes, a small round mirror, a sprig of dried flowers, lots of empty space in the center, gentle shadow. [Style block] --ar 16:9
```
**لقطات انتقالية (B-roll stills):**
```
Macro: a fluffy brush sweeping luminous highlighter onto a cheekbone, light catching the skin. [Style block] --ar 16:9
Macro: a lip liner drawing a precise Cupid's bow on natural lips. [Style block] --ar 16:9
Macro: an eye gently closed, a soft brush blending a neutral shade into the crease. [Style block] --ar 16:9
Overhead: a printed face photo with hand-drawn arrows and blurred unreadable labels, a fine pen beside it. [Style block] --ar 16:9
```
**صور أغلفة الوحدات الثماني (16:9، مساحة للعنوان يساراً):**
| الوحدة | البرومبت |
|---|---|
| 1 خريطة الوجه | `Close-up of a calm face with delicate thin gold lines softly drawn over the cheekbone, brow and lips like an elegant map, negative space left. [Style block] --ar 16:9` |
| 2 اكتشفي ملامحك | `A woman measuring her face width gently with a soft tailor tape in front of a mirror, curious smile, negative space left. [Style block] --ar 16:9` |
| 3 البشرة | `A woman testing a foundation swatch on her jawline in daylight by a window, dewy natural skin, negative space left. [Style block] --ar 16:9` |
| 4 الضوء والظل | `Dramatic soft side light sculpting a woman's cheekbone and jawline, subtle contour and highlight, negative space left. [Style block] --ar 16:9` |
| 5 العينان | `Macro of an elegant eye with soft brown smoky shadow and a fine winged liner, defined natural brow, negative space left. [Style block] --ar 16:9` |
| 6 الشفتان | `Macro of lips with a precisely defined Cupid's bow in rose-red lipstick and a tiny highlight above the peaks, negative space left. [Style block] --ar 16:9` |
| 7 إطلالات كاملة | `Three women of different skin tones side by side with day, office and evening looks, warm studio light, negative space left. [Style block] --ar 16:9` |
| 8 اللباس والأناقة | `An elegant woman in a flowing long abaya with a softly draped hijab in a seasonal color, minimal gold brooch, standing by a window, negative space left. [Style block] --ar 16:9` |

## 4. الصفحة التعريفية (Landing page)

**صورة البطل (Hero):**
```
Wide editorial image of four Arab women of different ages and skin tones, two wearing hijab and two not, standing together, natural polished makeup, elegant modest outfits in cream, rose and camel, soft studio light, warm confident smiles, subject group on the right, wide negative space on the left for headline and button. [Style block] --ar 16:9
```
**قسم «ماذا ستتعلمين» (ثلاث صور 4:3):**
```
1) Close-up of a woman tracing her face shape in the mirror with a fingertip. [Style block] --ar 4:3
2) Close-up of a brush blending blush on the apple of the cheek. [Style block] --ar 4:3
3) A woman choosing between two hijab colors held near her face by a window. [Style block] --ar 4:3
```
**قسم «من هي المدرّبة»:**
```
Professional portrait of LAYLA standing in a bright studio with a mirror and brushes softly blurred behind her, arms relaxed, kind confident expression. [Style block] --ar 4:5
```
**قسم «قبل وبعد» (توضيحي):**
```
Side-by-side portrait of the same woman, left bare-faced, right with soft natural makeup that highlights her eyes, identical pose, light and background. [Style block] --ar 3:2
```
اكتبي تحت هذه الصورة: «صورة توضيحية مولَّدة بالذكاء الاصطناعي».

**خلفية زر الاشتراك أو قسم الدعوة (CTA):**
```
Soft blurred cream and dusty-rose bokeh background with a hint of gold, minimal and elegant, large empty center. [Style block] --ar 21:9
```

## 5. الإعلانات (Ads)

**منشور مربع 1:1:**
```
Bright portrait of SALMA smiling while holding a small round mirror, natural makeup highlighting her Cupid's bow, cream background, subject in the lower right, negative space top left for a headline. [Style block] --ar 1:1
```
**منشور عمودي 4:5 (فيسبوك وإنستغرام):**
```
KHADIJA and AMINA sitting together at a vanity laughing, one applying lip liner, warm daylight, negative space at the top for text. [Style block] --ar 4:5
```
**قصة أو ريلز 9:16:**
```
Vertical close-up of LAYLA looking at camera with an inviting smile, holding an unbranded makeup brush near her cheek, negative space at top and bottom for text and button. [Style block] --ar 9:16
```
**بانر عريض (يوتيوب أو موقع):**
```
Ultra-wide elegant banner: unbranded makeup brushes, a round mirror and a folded dusty-rose silk scarf on cream linen arranged on the right, empty cream space on the left two-thirds. [Style block] --ar 4:1
```
**نصوص مقترحة للإعلان (تضاف في التصميم):**
- «اعرفي ملامحك، وأبرزي جمالك الخاص»
- «من قوس كيوبيد إلى لفّة الحجاب: 43 درساً بالعربية»
- «دورة سيدة الجمال: ابدئي بخريطة وجهك مجاناً»

**تنبيه للإعلانات:** لا تعدي بنتائج مضمونة، ولا تستعملي صور «قبل وبعد» توحي بتغيير حقيقي دون توضيح أنها توضيحية. وراجعي سياسات الإعلانات في المنصة، لأنها تتغير.
