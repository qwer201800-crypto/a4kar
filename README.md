# بوت أذكار ديسكورد 🕊️

بوت احترافي يرسل الأذكار والأدعية في روم ديسكورد حسب **توقيت مكة المكرمة**.

## ماذا يفعل؟

| الحدث | السلوك |
|--------|--------|
| **بعد صلاة الفجر (مكة)** | يرسل أذكار الصباح + يثبت الرسالة + منشن `@everyone` |
| **بعد صلاة العشاء (مكة)** | يرسل أذكار المساء + يثبت الرسالة + منشن `@everyone` |
| **كل 10 دقائق** | يرسل ذكرًا/دعاءً مختلفًا (صباحي أو مسائي حسب الفترة) |
| **طوال الوقت** | يبقى متصلًا ويعيد التشغيل تلقائيًا إن توقف |

أوقات الصلاة تُجلب تلقائيًا من واجهة **Aladhan** لطريقة أم القرى (مكة).

---

## 1) إنشاء البوت في ديسكورد

1. ادخل [Discord Developer Portal](https://discord.com/developers/applications)
2. **New Application** → سمّه مثلًا `أذكار`
3. من تبويب **Bot** → **Reset Token** → انسخ التوكن
4. فعّل من **Privileged Gateway Intents** ما تحتاجه ( suffices: Server Members غير مطلوب)
5. من **OAuth2 → URL Generator**:
   - Scopes: `bot`
   - Permissions: `Send Messages`, `Embed Links`, `Mention Everyone`, `Manage Messages` (للتثبيت), `Read Message History`
6. افتح الرابط وأضف البوت لسيرفرك

## 2) أخذ آيدي الروم

1. في ديسكورد: Settings → Advanced → فعّل **Developer Mode**
2. كليك يمين على الروم → **Copy Channel ID**

## 3) التشغيل محليًا

```bash
cd "D:\my file\a4kar"
copy .env.example .env
```

عدّل ملف `.env`:

```
DISCORD_TOKEN=التوكن_هنا
CHANNEL_ID=آيدي_الروم_هنا
```

ثم:

```bash
npm install
npm start
```

---

## التشغيل 24 ساعة بدون توقف

### خيار أ: Docker (موصى به على VPS)

```bash
docker compose up -d --build
```

يعيد التشغيل تلقائيًا (`restart: always`).

### خيار ب: PM2 على السيرفر

```bash
npm install -g pm2
npm install
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### خيار ج: استضافة سحابية

ارفع المشروع على **Railway** أو **Render** أو **VPS** (DigitalOcean / Contabo) وضع متغيرات البيئة:

- `DISCORD_TOKEN`
- `CHANNEL_ID`

> ملاحظة: الاستضافات المجانية أحيانًا تنام — للتشغيل الحقيقي 24/7 استخدم VPS رخيص أو Docker على سيرفر دائم.

---

## هيكل المشروع

```
src/
  index.js          نقطة التشغيل
  scheduler.js      جدولة الفجر/العشاء + كل 10 دقائق
  prayerTimes.js    أوقات مكة
  embeds.js         تصميم الرسائل
  data/
    morning.js      أذكار الصباح
    evening.js      أذكار المساء
    general.js      أدعية عامة
```

يمكنك تعديل أو إضافة أذكار من مجلد `src/data`.

---

## صلاحيات مهمة

بدون صلاحية **Manage Messages** لن يستطيع تثبيت الرسائل.  
بدون **Mention Everyone** لن يعمل المنشن.

---

بارك الله فيكم 🌿
