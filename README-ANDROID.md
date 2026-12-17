# OptiLife — Build APK (พูดเพิ่มงานแบบ Native Android)

## ไฟล์ในชุดนี้
| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | แอปเดิม + ระบบพูดเพิ่มงานใหม่ (ใช้ Android SpeechRecognizer ผ่าน Capacitor) |
| `package.json` / `package-lock.json` | Capacitor 9 + ปลั๊กอินเสียง `@capacitor-community/speech-recognition` (ฟรี) |
| `capacitor.config.json` | ตั้งค่า Capacitor (webDir = `www`) |
| `scripts/build-web.mjs` | คัดลอกไฟล์เว็บ (index.html, manifest.json, sw.js, รูปไอคอน) ไป `www/` |
| `scripts/patch-android.mjs` | เพิ่ม `RECORD_AUDIO`, `uses-feature microphone`, `queries RecognitionService` ใน AndroidManifest |
| `.github/workflows/android-apk.yml` | Build APK บน GitHub Actions แล้วแนบไฟล์ให้ดาวน์โหลด |

## วิธีใช้
1. วางไฟล์ทั้งหมดที่ราก (root) ของ repo — ไฟล์ `index.html` เดิมถูกแทนที่
2. **ถ้า repo มี `capacitor.config.*` อยู่แล้ว** ให้คง `appId` เดิมไว้ (ถ้า appId เปลี่ยน มือถือจะมองเป็นแอปใหม่) และถ้ามี `package.json` อยู่แล้ว ให้รวม dependencies เข้าไปแทนการทับ
3. push ขึ้น GitHub → แท็บ **Actions** → `Build Android APK` → ดาวน์โหลด artifact `OptiLife-debug-apk`

## คำสั่งบนเครื่องตัวเอง (ต้องมี Node 24+, JDK 21, Android SDK)
```bash
npm install
npm run android:add        # ครั้งแรกเท่านั้น (ถ้ายังไม่มีโฟลเดอร์ android)
npm run android:sync       # คัดลอกเว็บ + cap sync + ใส่ permission
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

## หมายเหตุ
- การแปลงเสียงใช้บริการรับเสียงของเครื่อง (ปกติคือแอป Google) — ไม่มีค่าใช้จ่าย ถ้าไม่มีเน็ต ให้ดาวน์โหลดภาษาไทยแบบออฟไลน์ในแอป Google
- ในแอป APK จะไม่ลงทะเบียน service worker (ไฟล์อยู่ในแอปแล้ว และ SW ที่ cache ไว้อาจทำให้ไม่เห็นเวอร์ชันใหม่) — บนเว็บยังทำงานเหมือนเดิม


### หมายเหตุการ Build ผ่าน GitHub Actions
Workflow จะติดตั้ง esbuild เพื่อ bundle ปลั๊กอิน Capacitor (Speech Recognition, App และ Local Notifications) ให้ WebView โหลดได้ และเพิ่มสิทธิ์ไมโครโฟนใน AndroidManifest ก่อนสร้าง APK
