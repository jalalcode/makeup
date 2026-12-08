# أداة فيديو الدروس (16:9)

أداة صغيرة مستقلة لإنتاج فيديو الدرس من سيناريو الوحدة: شرائح متحركة، ورسوم الدورة، وترجمة كاريوكي، ومقدمة وخاتمة، والصوت إن وُجد.

## الملفات
- `video/<id>/ar.json`: مواصفة الدرس، أي عناصر كل مشهد وتوقيتها (`"at": "bN"` تعني بداية السطر N في المشهد).
- `video/<id>/tts.ar.json`: نص النطق المشكول لكل سطر (`s<مشهد>_<سطر>`).
- `video/<id>/audio/ar/s<مشهد>_<سطر>.wav`: ملفات الصوت. إذا غاب ملف، يُحسب توقيت السطر تقديرياً (130 كلمة/دقيقة) ويبقى صامتاً.
- الأسطر نفسها تُؤخذ من `scripts/ar/unitN_rows.json` (جملة لكل سطر).

## الأوامر (من جذر المستودع)
```bash
tools/video/make_video.sh 1.1 ar /tmp/vb11          # timeline ثم رندر 4 عمليات ثم دمج الصوت
node tools/video/snap.js /tmp/vb11 /tmp/snaps 30 90  # لقطات ثابتة للمراجعة
```
الناتج: `video/out/lesson-<id>-ar.mp4` (لا يُرفع إلى git).

المتطلبات: Node مع playwright، وffmpeg، وPython 3. الخط: Readex Pro (OFL) في `fonts/`.

## HyperFrames (بديل للالتقاط)

`hf_build.py` يحوّل `story.json` (ناتج `timeline.py`) إلى مشروع [HyperFrames](https://github.com/heygen-com/hyperframes):
مشاهد وكلمات الترجمة كعناصر `data-start/data-duration` وخط زمني GSAP متوقف.

```bash
npm i hyperframes gsap@3            # Node >= 22, FFmpeg
python3 tools/video/hf_build.py <build>/story.json <build>/hf --gsap node_modules/gsap/dist/gsap.min.js --base video/1.1
cd <build>/hf && npx hyperframes lint && npx hyperframes check
npx hyperframes snapshot --at 6,60,120
npx hyperframes render -o lesson.mp4 -w 4
```
عند وجود `voice.wav` و`"voiced": true` في القصة يُضاف المسار الصوتي تلقائياً.
