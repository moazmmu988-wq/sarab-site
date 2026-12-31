# sarab-site

موقع عرض بسيط لتطبيق **سراب** (SkyAgent). HTML و CSS و JS بس — مفيش framework ومفيش build step.

- `index.html` — الصفحة كلها.
- `styles.css` — الألوان والخطوط والمسافات. الألوان والخطوط من فرع `identity` في مستودع [SkyAgent](https://github.com/moazmmu988-wq/SkyAgent): `colors.xml` و `SarabTheme.kt`.
- `app.js` — إعادة رسم العلامة، ودخول الأقسام.
- `fonts/` — Noto Naskh Arabic (Regular و Bold) و Noto Kufi Arabic (Medium)، محوّلة woff2 من نفس المستودع. الترخيص SIL OFL.
- `favicon.svg` — العلامة.

## تعديل

افتح `index.html` وغيّر الكلام. الألوان في `:root` في أول `styles.css`.

## العلامة

القوس وخط الماية والانعكاس هي نفس مسارات `ic_sarab_draw.xml`، بنفس التوقيتات اللي في `anim/` (٦٢٠ + ٢٦٠ + ٤٢٠ مللي) بس بـ SVG stroke animation بدل animated-vector.

## نشر

GitHub Pages من فرع `main`، الجذر.

## ملاحظة

شاشات التطبيق في الصفحة **موديلات بالـHTML**، مش سكرين شوت. النصوص اللي جواها هي نصوص `strings.xml` زي ما هي.
