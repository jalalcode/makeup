"""Starter content for new pages. The "course" template is drawn from the
makeup course (makeup.ar.course.json); testimonials and prices are placeholders
to be replaced in the admin before publishing."""
from app.schemas import LANGS, LangContent, PageSettings, Section, SECTION_KEYS

GIFT_FILE = "/gifts/dalil-malamihi.pdf"  # built by tools/lead_magnet/build.mjs (Arabic)
GIFT_COVER = "/gifts/dalil-malamihi-cover.jpg"

COURSE: dict[str, dict] = {
    "ar": {
        "hero": {
            "badge": "دورة كاملة · 8 وحدات · 43 درسًا",
            "headline": "سيدة الجمال: المكياج والأناقة حسب ملامحكِ",
            "subheadline": "تعرّفي على خريطة وجهكِ، وحدّدي ملامحكِ، ثم ضعي مكياجًا ولباسًا يبرزان جمالكِ الخاص، خطوة بخطوة ومن الصفر.",
            "cta_label": "سجّلي الآن",
        },
        "video": {"title": "شاهدي مقدمة الدورة", "text": ""},
        "learn": {
            "title": "ماذا ستتعلمين؟",
            "items": [
                "أسماء أجزاء الوجه بدقة: قوس كيوبيد، الجفن، الثنية، عظمة الخد…",
                "تحديد شكل وجهكِ ولون بشرتكِ ودرجتها التحتية ونوعها",
                "بشرة موحدة: التحضير، كريم الأساس، الكونسيلر والتثبيت",
                "النحت والإشراقة حسب شكل وجهكِ",
                "العينان والحاجبان والشفتان بما يناسب ملامحكِ",
                "إطلالات كاملة: يومية، عمل، سهرة، عروس",
                "اختيار الألوان والقصّات ولفّات الحجاب حسب وجهكِ وجسمكِ",
            ],
        },
        "units": {
            "title": "محتوى الدورة",
            "items": [
                {"title": "خريطة الوجه: المصطلحات التي تحتاجينها", "text": "الشفتان والعينان والحاجبان والخدّان والفك، ومشروع خريطة وجهي."},
                {"title": "اكتشفي ملامحكِ وخصائصكِ", "text": "شكل الوجه، لون البشرة ودرجتها التحتية، نوع البشرة، أشكال العيون والشفاه."},
                {"title": "الأساس: بشرة موحدة وصحية", "text": "التحضير، كريم الأساس، الكونسيلر وتصحيح الألوان، البودرة، نظافة الأدوات."},
                {"title": "النحت والإشراقة", "text": "مبدأ الضوء والظل، الكونتور والهايلايتر والبلاشر حسب شكل الوجه."},
                {"title": "العينان والحاجبان", "text": "قاعدة الخطوط الثلاثة، ظلال العيون حسب شكل العين، الآيلاينر والكحل والرموش."},
                {"title": "الشفتان: سرّ الأنوثة", "text": "إبراز قوس كيوبيد، تحديد الشفاه، اختيار اللون، الثبات طوال اليوم."},
                {"title": "إطلالات كاملة", "text": "يومية في 10 دقائق، عمل ودراسة، سهرة، عروس، وأخطاء شائعة."},
                {"title": "اللباس والأناقة", "text": "أشكال الجسم، التحليل الموسمي للألوان، الياقات والقصّات، الحجاب والإكسسوارات."},
            ],
        },
        "countdown": {"title": "ينتهي العرض بعد", "text": ""},
        "pricing": {
            "title": "اشتركي في الدورة",
            "price": "299",
            "old_price": "499",
            "currency": "درهم",
            "features": ["43 درسًا بالفيديو", "اختبار بعد كل وحدة", "رسوم توضيحية قابلة للتحميل", "وصول دائم للدورة"],
            "note": "دفعة واحدة، بدون اشتراك شهري.",
            "cta_label": "أريد الاشتراك",
        },
        "testimonials": {
            "title": "آراء المتعلّمات",
            "items": [
                {"name": "اسم المتعلّمة", "city": "المدينة", "text": "ضعي هنا رأي متعلّمة حقيقية بإذنها، قبل نشر الصفحة."},
            ],
        },
        "faq": {
            "title": "أسئلة شائعة",
            "items": [
                {"q": "هل الدورة مناسبة للمبتدئات؟", "a": "نعم، تبدأ من الصفر: أسماء أجزاء الوجه أولًا، ثم التطبيق خطوة بخطوة."},
                {"q": "هل أحتاج أدوات غالية؟", "a": "لا. نشرح ما تحتاجينه فعلًا وكيف تختارينه حسب بشرتكِ وميزانيتكِ."},
                {"q": "كم مدة الوصول إلى الدورة؟", "a": "وصول دائم، وتشاهدين الدروس في الوقت الذي يناسبكِ."},
            ],
        },
        "form": {"title": "احجزي مكانكِ", "text": "اتركي اسمكِ ورقمكِ وسنتواصل معكِ لإتمام التسجيل."},
        "whatsapp_message": "السلام عليكم، أريد التسجيل في دورة سيدة الجمال.",
        "seo": {"title": "سيدة الجمال: المكياج والأناقة حسب ملامحكِ", "description": "دورة كاملة لتعلّم المكياج واللباس حسب شكل وجهكِ ولون بشرتكِ."},
    },
    "fr": {
        "hero": {
            "badge": "Formation complète · 8 modules · 43 leçons",
            "headline": "Dame de beauté : maquillage et élégance selon vos traits",
            "subheadline": "Découvrez la carte de votre visage, identifiez vos traits, puis choisissez le maquillage et les tenues qui révèlent votre beauté, pas à pas et depuis zéro.",
            "cta_label": "Je m'inscris",
        },
        "video": {"title": "Découvrez la présentation", "text": ""},
        "learn": {
            "title": "Ce que vous allez apprendre",
            "items": [
                "Le vocabulaire précis du visage : arc de Cupidon, paupière, pli, pommette…",
                "Identifier la forme de votre visage, votre carnation, son sous-ton et votre type de peau",
                "Un teint unifié : préparation, fond de teint, anticernes et fixation",
                "Sculpter et illuminer selon la forme du visage",
                "Yeux, sourcils et lèvres adaptés à vos traits",
                "Looks complets : quotidien, travail, soirée, mariée",
                "Couleurs, coupes et drapés de hijab selon votre visage et votre silhouette",
            ],
        },
        "units": {
            "title": "Programme",
            "items": [
                {"title": "La carte du visage : le vocabulaire essentiel", "text": "Lèvres, yeux, sourcils, joues et mâchoire, et le projet « ma carte du visage »."},
                {"title": "Découvrez vos traits", "text": "Forme du visage, carnation et sous-ton, type de peau, formes des yeux et des lèvres."},
                {"title": "La base : un teint unifié et sain", "text": "Préparation, fond de teint, anticernes et correcteurs, poudre, hygiène des outils."},
                {"title": "Sculpter et illuminer", "text": "Ombre et lumière, contouring, highlighter et blush selon la forme du visage."},
                {"title": "Yeux et sourcils", "text": "La règle des trois lignes, fards selon la forme de l'œil, eyeliner, khôl et cils."},
                {"title": "Les lèvres", "text": "Sublimer l'arc de Cupidon, dessiner les lèvres, choisir la couleur, une tenue toute la journée."},
                {"title": "Looks complets", "text": "Quotidien en 10 minutes, travail et études, soirée, mariée, erreurs fréquentes."},
                {"title": "Tenues et élégance", "text": "Morphologies, colorimétrie saisonnière, encolures et coupes, hijab et accessoires."},
            ],
        },
        "countdown": {"title": "L'offre se termine dans", "text": ""},
        "pricing": {
            "title": "Rejoignez la formation",
            "price": "299",
            "old_price": "499",
            "currency": "MAD",
            "features": ["43 leçons vidéo", "Un quiz par module", "Illustrations téléchargeables", "Accès à vie"],
            "note": "Paiement unique, sans abonnement.",
            "cta_label": "Je veux m'inscrire",
        },
        "testimonials": {
            "title": "Avis des apprenantes",
            "items": [{"name": "Prénom", "city": "Ville", "text": "Placez ici un vrai avis d'apprenante, avec son accord, avant de publier."}],
        },
        "faq": {
            "title": "Questions fréquentes",
            "items": [
                {"q": "La formation convient-elle aux débutantes ?", "a": "Oui, elle part de zéro : d'abord le vocabulaire du visage, puis la pratique pas à pas."},
                {"q": "Faut-il des produits chers ?", "a": "Non. Nous expliquons ce dont vous avez vraiment besoin et comment le choisir selon votre peau et votre budget."},
                {"q": "Combien de temps dure l'accès ?", "a": "L'accès est à vie : regardez les leçons à votre rythme."},
            ],
        },
        "form": {"title": "Réservez votre place", "text": "Laissez votre nom et votre numéro, nous vous contacterons pour finaliser l'inscription."},
        "whatsapp_message": "Bonjour, je souhaite m'inscrire à la formation Dame de beauté.",
        "seo": {"title": "Dame de beauté : maquillage et élégance selon vos traits", "description": "Formation complète de maquillage et de style selon la forme de votre visage et votre carnation."},
    },
    "en": {
        "hero": {
            "badge": "Full course · 8 units · 43 lessons",
            "headline": "Lady of Beauty: makeup and style for your features",
            "subheadline": "Learn the map of your face, identify your features, then choose makeup and outfits that bring out your own beauty, step by step from scratch.",
            "cta_label": "Enroll now",
        },
        "video": {"title": "Watch the course intro", "text": ""},
        "learn": {
            "title": "What you will learn",
            "items": [
                "The exact names of facial features: Cupid's bow, eyelid, crease, cheekbone…",
                "Find your face shape, skin tone, undertone and skin type",
                "Even skin: prep, foundation, concealer and setting",
                "Contour and glow for your face shape",
                "Eyes, brows and lips that suit your features",
                "Complete looks: everyday, work, evening, bridal",
                "Colors, cuts and hijab styles for your face and body",
            ],
        },
        "units": {
            "title": "Course content",
            "items": [
                {"title": "The face map: terms you need", "text": "Lips, eyes, brows, cheeks and jaw, plus the \"my face map\" project."},
                {"title": "Discover your features", "text": "Face shape, skin tone and undertone, skin type, eye and lip shapes."},
                {"title": "The base: even, healthy skin", "text": "Prep, foundation, concealer and color correction, powder, tool hygiene."},
                {"title": "Contour and glow", "text": "Light and shadow, contour, highlighter and blush by face shape."},
                {"title": "Eyes and brows", "text": "The three-line rule, eyeshadow by eye shape, eyeliner, kohl and lashes."},
                {"title": "Lips", "text": "Define the Cupid's bow, line and balance, choose the shade, make it last."},
                {"title": "Complete looks", "text": "10-minute everyday, work and study, evening, bridal, common mistakes."},
                {"title": "Clothing and elegance", "text": "Body shapes, seasonal color analysis, necklines and cuts, hijab and accessories."},
            ],
        },
        "countdown": {"title": "Offer ends in", "text": ""},
        "pricing": {
            "title": "Join the course",
            "price": "299",
            "old_price": "499",
            "currency": "MAD",
            "features": ["43 video lessons", "A quiz after each unit", "Downloadable diagrams", "Lifetime access"],
            "note": "One-time payment, no subscription.",
            "cta_label": "I want to join",
        },
        "testimonials": {
            "title": "What learners say",
            "items": [{"name": "Learner name", "city": "City", "text": "Put a real learner review here, with her permission, before publishing."}],
        },
        "faq": {
            "title": "FAQ",
            "items": [
                {"q": "Is the course for beginners?", "a": "Yes. It starts from zero: the face vocabulary first, then step-by-step practice."},
                {"q": "Do I need expensive products?", "a": "No. We explain what you actually need and how to choose it for your skin and budget."},
                {"q": "How long is access?", "a": "Lifetime access: watch the lessons at your own pace."},
            ],
        },
        "form": {"title": "Save your seat", "text": "Leave your name and number and we will contact you to complete enrollment."},
        "whatsapp_message": "Hello, I would like to enroll in the Lady of Beauty course.",
        "seo": {"title": "Lady of Beauty: makeup and style for your features", "description": "A complete course on makeup and clothing for your face shape and skin tone."},
    },
}


GIFT_LEARN = {
    "ar": ["شكل وجهكِ من ستة أشكال، بأربعة قياسات بسيطة", "درجة بشرتكِ التحتية بثلاثة اختبارات في البيت", "نوع بشرتكِ والقوام الذي يناسبه", "شكل عينيكِ بثلاثة أسئلة أمام المرآة", "الكونتور والبلاشر وألوان أحمر الشفاه التي تناسبكِ", "بطاقة «ملامحي» قابلة للطباعة"],
    "fr": ["La forme de votre visage parmi six, avec quatre mesures simples", "Le sous-ton de votre peau grâce à trois tests maison", "Votre type de peau et la texture qui lui convient", "La forme de vos yeux en trois questions devant le miroir", "Contouring, blush et rouges à lèvres qui vous vont", "Une fiche « Mes traits » à imprimer"],
    "en": ["Your face shape among six, with four simple measurements", "Your skin undertone with three at-home tests", "Your skin type and the texture that suits it", "Your eye shape with three questions in the mirror", "The contour, blush and lipstick shades that suit you", "A printable \"My features\" card"],
}

GIFT: dict[str, dict] = {
    "ar": {
        "hero": {"badge": "دليل PDF مجاني · 10 صفحات", "headline": "اكتشفي ملامحكِ في 15 دقيقة", "subheadline": "دليل مجاني من دورة «سيدة الجمال»: تعرّفي على شكل وجهكِ ودرجة بشرتكِ ونوعها وشكل عينيكِ، بمرآة وضوء النهار فقط. اتركي بريدكِ وحمّليه فورًا.", "cta_label": "أريد الدليل المجاني"},
        "learn": {"title": "ماذا ستجدين في الدليل؟", "items": GIFT_LEARN["ar"]},
        "faq": {"title": "أسئلة شائعة", "items": [
            {"q": "هل الدليل مجاني فعلًا؟", "a": "نعم. تتركين بريدكِ الإلكتروني فيظهر زر التحميل مباشرة."},
            {"q": "هل أحتاج أدوات خاصة؟", "a": "لا. مرآة قرب نافذة، وشريط قياس أو خيط، وقطعة ذهبية وأخرى فضية."},
            {"q": "ماذا ستفعلون ببريدي؟", "a": "نرسل لكِ أحيانًا نصائح وأخبار الدورة، ويمكنكِ طلب الحذف في أي وقت."},
        ]},
        "form": {"title": "احصلي على الدليل", "text": "اكتبي اسمكِ وبريدكِ الإلكتروني، ثم حمّلي الدليل فورًا."},
        "whatsapp_message": "السلام عليكم، حمّلتُ الدليل المجاني وأريد معرفة المزيد عن دورة سيدة الجمال.",
        "seo": {"title": "دليل مجاني: اكتشفي ملامحكِ في 15 دقيقة", "description": "دليل PDF مجاني لمعرفة شكل وجهكِ ودرجة بشرتكِ ونوعها وشكل عينيكِ، مع نصائح مكياج تناسبكِ."},
    },
    "fr": {
        "hero": {"badge": "Guide PDF gratuit · 10 pages (en arabe)", "headline": "Découvrez vos traits en 15 minutes", "subheadline": "Un guide gratuit de la formation « Dame de beauté » : forme du visage, sous-ton, type de peau et forme des yeux, avec un miroir et la lumière du jour. Laissez votre e-mail et téléchargez-le tout de suite.", "cta_label": "Je veux le guide gratuit"},
        "learn": {"title": "Dans ce guide", "items": GIFT_LEARN["fr"]},
        "faq": {"title": "Questions fréquentes", "items": [
            {"q": "Le guide est-il vraiment gratuit ?", "a": "Oui. Laissez votre e-mail et le bouton de téléchargement apparaît aussitôt."},
            {"q": "Que ferez-vous de mon e-mail ?", "a": "Nous vous enverrons parfois des conseils et des nouvelles de la formation ; vous pouvez demander la suppression à tout moment."},
        ]},
        "form": {"title": "Recevez le guide", "text": "Indiquez votre prénom et votre e-mail, puis téléchargez le guide."},
        "whatsapp_message": "Bonjour, j'ai téléchargé le guide gratuit et j'aimerais en savoir plus sur la formation.",
        "seo": {"title": "Guide gratuit : découvrez vos traits en 15 minutes", "description": "Guide PDF gratuit pour connaître la forme de votre visage, votre sous-ton, votre type de peau et la forme de vos yeux."},
    },
    "en": {
        "hero": {"badge": "Free PDF guide · 10 pages (in Arabic)", "headline": "Discover your features in 15 minutes", "subheadline": "A free guide from the Lady of Beauty course: face shape, undertone, skin type and eye shape, with just a mirror and daylight. Leave your email and download it right away.", "cta_label": "Get the free guide"},
        "learn": {"title": "Inside the guide", "items": GIFT_LEARN["en"]},
        "faq": {"title": "FAQ", "items": [
            {"q": "Is the guide really free?", "a": "Yes. Leave your email and the download button appears right away."},
            {"q": "What will you do with my email?", "a": "We'll occasionally send tips and course news; you can ask us to delete it at any time."},
        ]},
        "form": {"title": "Get the guide", "text": "Enter your name and email, then download the guide."},
        "whatsapp_message": "Hello, I downloaded the free guide and would like to know more about the course.",
        "seo": {"title": "Free guide: discover your features in 15 minutes", "description": "A free PDF guide to find your face shape, undertone, skin type and eye shape."},
    },
}

GIFT_SECTIONS = ("hero", "learn", "form", "faq")


def starter_content(template: str, langs: list[str]) -> dict[str, dict]:
    src_map = {"course": COURSE, "gift": GIFT}.get(template, {})
    out = {}
    for lang in langs:
        c = LangContent.model_validate(src_map.get(lang, {}))
        if template == "gift":
            c.gift_file = GIFT_FILE  # Arabic guide for every language until a translated PDF is uploaded
        out[lang] = c.model_dump(mode="json")
    return out


def starter_settings(template: str) -> dict:
    s = PageSettings()
    if template == "gift":
        s.form_mode, s.hero_image = "gift", GIFT_COVER
        s.sections = [Section(key=k) for k in GIFT_SECTIONS] + [Section(key=k, enabled=False) for k in SECTION_KEYS if k not in GIFT_SECTIONS]
    return s.model_dump(mode="json")


assert set(COURSE) == set(GIFT) == set(LANGS)
