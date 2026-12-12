# هم‌گام | اپلیکیشن اندروید گیمیفیکیشن شخصیت و مهارت‌های نرم

اپلیکیشن موبایل‌محور و تعاملی **«هم‌گام»** برای ارزیابی شخصیت، پیشنهاد مهارت‌های نرم متناسب با تیپ شخصیتی، آموزش گیمیفای‌شده با برنامه زمان‌بندی‌شده (۷، ۱۴ یا ۲۱ روزه)، تنظیمات شخصی‌سازی رنگ/تم و ارزیابی مجدد رشد.

## ساخت خروجی APK اندروید در گیتهاب
این مخزن برای ساخت خودکار فایل نصب اندروید (**APK**) با **Capacitor** و **GitHub Actions** پیکربندی شده است:
مخزن هدف: `https://github.com/anashstudio/hamgam`

۱. فایل‌های پروژه را به مخزن گیتهاب خودتان منتقل کنید (`git push`).
۲. در گیتهاب وارد تب **Actions** شوید؛ ورک‌فلو **Build Android APK (Hamgam)** به صورت خودکار اجرا می‌شود.
۳. پس از تکمیل، از بخش **Artifacts** فایل `hamgam-android-apk` (`app-debug.apk`) را دانلود و روی گوشی اندرویدی نصب کنید.

### ساخت دستی APK روی سیستم شخصی
```bash
npm install
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
