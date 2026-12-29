# سجل التعديلات — ديسمبر 2026 (ZV85 Boutique)

ملخص شامل لجميع التعديلات والتحسينات والإصلاحات التي تم تنفيذها على منصة **ZV85 Boutique** خلال شهر ديسمبر 2026 (المستودع: `oezz2003/ZV85` — الفرع: `main`).

---

## ملخص الـ Commits

| Commit | التاريخ | الوصف |
| :--- | :--- | :--- |
| `c4bf066` | 2026-12-29 | Add pre-owned product and sourcing features |
| `9c64f46` | 2026-12-29 | content: update About Us page with official bilingual ZV85 BOUTIQUE story |
| `06a98c7` | 2026-12-29 | chore: update founder photo to high-res portrait with centered framing |
| `fec79e3` | 2026-12-28 | chore: add non-destructive schema migration in docker-entrypoint.sh |
| `1a1001e` | 2026-12-28 | chore: untrack runtime json data files from git |
| `993489f` | 2026-12-28 | feat: brand pages, variants, dynamic categories, marquee, hero cross-fade, and content updates |
| `6ed8d49` | 2026-12-04 | fix(media): serve runtime-uploaded images in standalone mode and add product image galleries |
| `7352712` | 2026-12-04 | feat: configure SEO metadata, robots rules, and custom ZV85 tab icon |
| `9def711` | 2026-12-04 | feat: add persistent brand logo management, product linking, and hide public admin links |
| `7cd5bd4` | 2026-12-04 | build(docker): add root Dockerfile for Coolify deployment |
| `bd38f66` | 2026-12-04 | feat: prepare Coolify container setup, persistent product editing, and official WhatsApp routing |

---

## 1. البنية التحتية والنشر على Coolify وDocker

* **إضافة `Dockerfile` في جذر المستودع** ليعمل مباشرة مع إعدادات Coolify الافتراضية (`Base Directory: /`).
* **تفعيل `output: "standalone"`** في `next.config.ts` لتقليل حجم صورة Docker واستهلاك الذاكرة.
* **إضافة مسار فحص الصحة `/api/health`** ودمجه كـ `HEALTHCHECK` داخل `Dockerfile` و`docker-compose.yml`.
* **تحديث `docker-entrypoint.sh` بآلية Non-Destructive Schema Migration:**
  * لا يحذف ولا يستبدل أي بيانات أو صور موجودة على السيرفر.
  * ينسخ ملفات `seed-data` فقط إذا كان الملف غير موجود أصلاً.
  * يضيف الحقول الناقصة فقط عند تشغيل الحاوية (`images`, `href`, وتحديث `"Contact us"` → `"Price on Request"`).
  * يضبط صلاحيات المجلدات لمستخدم `nextjs:nodejs`.
* **تحديث `.dockerignore` و`my-shope/.gitignore`:** تجاهل `products.json` و`brands.json` و`categories.json` من التتبع في Git لحماية بيانات البرودكشن.
* **إعداد التخزين الدائم (Persistent Volumes) على Coolify:**
  * `ec8cocg0csk804oscgsgc84k-zv85-data` → `/app/src/data`
  * `ec8cocg0csk804oscgsgc84k-zv85-uploads` → `/app/public/uploads`
* **استعادة نسخة الإنتاج الاحتياطية** بنجاح داخل الـ Volumes الدائمة:
  * **123 منتجاً** (`products.json`)
  * **36 برانداً** (`brands.json`)
  * **582 صورة مرفوعة** (`/app/public/uploads`)

---

## 2. إصلاح الصور المرفوعة ومعرض الصور المتعدد

* **إصلاح مشكلة عدم ظهور الصور المرفوعة (`404`) في وضع `standalone`:**
  * إنشاء مسار ديناميكي `/api/uploads/[filename]` لقراءة الصور وتقديمها بالـ `Content-Type` الصحيح.
  * تحديث `/api/upload` لإرجاع `/api/uploads/<filename>`.
  * إضافة `rewrites` في `next.config.ts` لتحويل `/uploads/:filename` إلى `/api/uploads/:filename` لدعم الروابط القديمة.
* **معرض صور متعدد لكل منتج (`images[]`):**
  * إضافة رفع أكثر من صورة دفعة واحدة (`multiple`) وتعيين الصورة الرئيسية (`Set Main`) وحذف الصور في لوحة التحكم.
  * إنشاء مكون `ProductGallery.tsx` للتبديل بين الصور المصغرة داخل صفحة المنتج.

---

## 3. إدارة المنتجات والبراندات والفئات (لوحة التحكم والـ API)

* **نظام تخزين دائم عبر API محمية بجلسة الأدمن:**
  * `/api/products` (`GET`, `POST`, `PUT`, `DELETE`) — تخزين في `src/data/products.json`.
  * `/api/brands` (`GET`, `POST`, `PUT`, `DELETE`) — تخزين في `src/data/brands.json` مع تحديث تلقائي للبراند في المنتجات المرتبطة عند تغيير الاسم.
  * `/api/categories` (`GET`, `POST`, `DELETE`) — تخزين في `src/data/categories.json`.
* **المتغيرات الاختيارية (`Variants`):**
  * دعم متغيرات **المقاسات (`SIZE`)** و**الألوان (`COLOR`)** من لوحة التحكم مع منتقي لون (Color Swatch)، سعر مستقل اختياري، ورفع صور متوافقة مع كل لون.
  * تحديث السعر ومعرض الصور تلقائياً في صفحة المنتج عند اختيار المتغير.
* **خيار `Pre-Owned`:**
  * إضافة `isPreOwned` للبيانات والـ API وCheckbox في لوحة التحكم.
  * عند تفعيله (أو وجود كلمة `pre-owned` في الاسم/الوصف): يظهر بادج `Pre-Owned` ويُخفى زر السؤال عن الخيار المستعمل.
  * عند عدم تفعيله: يظهر زر مربوط بالواتساب بعبارة **`Looking for a better price? Ask us about the pre-owned option.`**.
* **إخفاء روابط `/admin`** من الهيدر والفوتر في الصفحات الرئيسية.

---

## 4. الصفحة الرئيسية والصفحات الجديدة وتجربة المستخدم (UX)

* **Hero Section متحرك (Stacked Cross-Fade):**
  * تبديل تلقائي ناعم بين المنتجات بتتابع الفئات (`WATCHES` ← `BAGS` ← `ACCESSORIES` ← `JEWELRY`).
  * عرض اسم القطعة وسعرها ورابط مباشر لصفحتها، مع شريط تقدم وإيقاف مؤقت عند مرور الماوس.
* **شريط البراندات المتحرك (Infinite Marquee Loop):**
  * استعراض مستمر للبراندات في لوب لا نهائي يتوقف عند hover مع تدرج جانبي ناعم.
* **أقسام Carousels:** تحويل **Watches** إلى Carousel وإضافة أقسام **Jewelry** و**Accessories** مع صفحاتها (`/collections/jewelry`, `/collections/accessories`).
* **صفحة `Shop by Brand` وصفحات البراندات:**
  * إنشاء `/brands` (عرض جميع البراندات مع عدد القطع).
  * إنشاء `/brands/[slug]` (صفحة مخصصة لكل براند مع فلاتر الفئات).
  * إضافة **Brand Hero Showcase** أعلى صفحة المنتجات عند تفعيل فلتر براند معين.
  * إضافة فلاتر الفئات (`Category`) بجانب البراندات والبحث داخل `CollectionView.tsx`.
* **الهيدر الديناميكي:**
  * استبدال `Shop` بـ `Shop by Brand` وحذف `Brands` المكرر و`Join Marketplace`.
  * استيراد الفئات ديناميكياً من `/api/categories` بدلاً من كتابتها بشكل ثابت.
* **الأنيميشن (`ScrollRevealObserver.tsx`):**
  * إضافة تأثيرات ظهور متتابعة أثناء السكرول على صفحات المتجر مع إصلاح مشكلة إخفاء العناصر في الصفحة الرئيسية.
* **الـ Welcome Pop-up:** إزالة قفل `localStorage` ليظهر للزوار عند دخول الموقع، وتغيير `Cairo Boutique VIP Club` إلى `ZV85 VIP Club`.

---

## 5. المحتوى والتسعير والواتساب والـ SEO

* **توحيد رابط الواتساب الرسمي** (`https://wa.me/message/DZFFTCIJVWOQK1`) في جميع أزرار طلبات العملاء والاستفسارات.
* **إزالة زر `Chat on Instagram`** من صفحة المنتج وإضافة **Sourcing Banner** أسفل صفحة كل منتج.
* **تغيير `"Contact us"` إلى `"Price on Request"`** في جميع المنتجات ولوحة التحكم.
* **تحديث صفحة `About Us`:**
  * إضافة صورة عبدالرحمن الهاشمي عالية الجودة (`/abdelrahman.jpg`) مع ضبط التمركز (`object-[50%_48%]`).
  * إضافة النص الرسمي لـ **The Story of ZV85 BOUTIQUE** باللغتين الإنجليزية والعربية (`dir="rtl"`).
  * تحديث عبارة `High-Fidelity Honesty` إلى **`Transparent Representation`**.
* **تحديث صفحة `Contact`:** إزالة كارت `Showroom` وإضافة البريد الإلكتروني **`zv85.boutique@gmail.com`**.
* **تحديث الـ FAQ:** تغيير إجابة **`Where do you ship from?`** إلى **`Worldwide`**.
* **تحديث صفحة `Authenticity`:** إضافة قسم **`Lifetime Authenticity Guarantee`**.
* **إزالة الإشارات لـ `Showroom` و`Cairo Boutique`** لتعكس هوية المتجر الأونلاين فقط.
* **إعدادات SEO:** إضافة الميتا تاجز (OpenGraph, Twitter Card, keywords, title template)، إنشاء `robots.ts`، وإنشاء أيقونة تبويب مخصصة `icon.svg`.
