# ASH Window Cleaning

موقع ASH لخدمات تنظيف النوافذ والواجهات، ويتضمن واجهة للزبائن ولوحة إدارة للطلبات.

## الصفحات
- `index.html` — واجهة الزبون والتعريف بالخدمات وإرسال طلب حجز.
- `login.html` — تسجيل دخول الإدارة.
- `admin.html` — لوحة الإدارة لمتابعة الطلبات وتغيير حالتها.
- `style.css` — التصميم المتجاوب للهاتف والحاسوب.
- `firebase.js` — تهيئة Firebase.
- `booking.js` — إرسال طلبات الحجز إلى Firestore.
- `login.js` — تسجيل دخول المدير.
- `admin.js` — عرض الطلبات والبحث والتصفية وتحديث الحالة.

## إعداد Firebase
المشروع يستخدم Firebase Authentication وCloud Firestore.
1. فعّل Email/Password من Firebase Authentication.
2. تأكد من إعداد قاعدة Firestore ومجموعة `bookings`.
3. أنشئ حسابًا إداريًا من Firebase Authentication.
4. اضبط Firestore Security Rules بحيث يستطيع الزوار إنشاء طلب حجز، ولا يستطيع قراءة الطلبات أو إدارتها إلا حساب إداري مصرح له.
5. لا تعتمد على إخفاء رابط لوحة الإدارة كوسيلة حماية؛ يجب فرض صلاحيات الإدارة داخل Firestore Security Rules.

## النشر
يمكن نشر الموقع عبر GitHub Pages من إعدادات المستودع: Settings → Pages → Deploy from a branch → main → /(root).

بعد التفعيل:
- واجهة الزبون: `https://houssem028.github.io/ash.cleaning-officiel-/`
- لوحة الإدارة: `https://houssem028.github.io/ash.cleaning-officiel-/admin.html`
- تسجيل الدخول: `https://houssem028.github.io/ash.cleaning-officiel-/login.html`

ملاحظة: روابط GitHub Pages أعلاه هي المسارات المتوقعة، ويجب التأكد من تفعيل Pages وإعداد Firebase قبل استخدام الموقع فعليًا.
