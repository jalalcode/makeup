# صفحات الهبوط الديناميكية لدورة «سيدة الجمال»

صفحات هبوط متعددة (العربية والفرنسية والإنجليزية) تُنشأ وتُعدَّل من لوحة أدمين، مع نموذج تسجيل أو دليل PDF مجاني مقابل البريد، وواتساب ورابط دفع وعدّاد عرض وفيديو وإحصاءات.

```bash
# 1) الخادم
cd backend && cp .env.example .env   # غيّري ADMIN_PASSWORD و SECRET_KEY
uv sync && uv run uvicorn main:app --reload        # http://localhost:8000
# 2) الواجهة (في نافذة ثانية)
cd frontend && npm install && npm run dev          # http://localhost:5173  ·  الأدمين: /admin
```

الإنتاج: `cd frontend && npm run build` ثم `cd backend && uv run uvicorn main:app --host 0.0.0.0 --port 8000` (الخادم يقدّم الواجهة المبنية).

النشر على Render: ملف `render.yaml` في جذر المستودع (الخطوات في دليل الاستعمال).

التوثيق: [دليل المطور](output/developer_guide.md) · [دليل الاستعمال](output/user_manual.md)
