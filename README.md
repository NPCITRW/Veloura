# Veloura Dark Store

فروشگاه نمونه فارسی با React و Vite؛ تصاویر به‌صورت محلی در `public/images` قرار دارند.

## اجرا
```bash
npm install
npm run dev
```

## ساخت نسخه نهایی
```bash
npm run build
npm run preview
```

## تنظیم واتساپ
در فایل `src/data/store.js` مقدار `WHATSAPP_NUMBER` را با شماره واتساپ فروشگاه، همراه کد کشور و بدون علامت +، جایگزین کنید. مثال:
```js
export const WHATSAPP_NUMBER = '989121234567'
```

## نکته‌های مهم
- قیمت‌ها و مشخصات فعلی نمونه و فرضی هستند؛ قبل از ارائه به مشتری باید با اطلاعات واقعی جایگزین شوند.
- فرم خبرنامه نمایشی است و به سرویس ایمیل متصل نیست.
- این نسخه پرداخت آنلاین، پنل مدیریت، پایگاه داده یا ثبت سفارش سمت سرور ندارد.
- تصاویر و favicon از فایل‌های محلی بارگذاری می‌شوند؛ هیچ منبع تصویری خارجی استفاده نشده است.


## Premium Glass Edition
This edition bundles local Noto Sans Arabic UI and Inter Display fonts and uses layered translucent surfaces, backdrop blur, subtle highlights, and glass-style cards and overlays. No external font or image requests are required.
