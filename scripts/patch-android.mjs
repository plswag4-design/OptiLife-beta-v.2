// เพิ่มสิทธิ์ไมโครโฟนและการค้นหาบริการรับเสียงใน AndroidManifest.xml (รันซ้ำได้)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'android/app/src/main/AndroidManifest.xml';
if (!existsSync(file)) {
  console.error(`[patch-android] ไม่พบ ${file} — รัน "npx cap add android" ก่อน`);
  process.exit(1);
}
let xml = readFileSync(file, 'utf8');
const additions = [];
if (!xml.includes('android.permission.RECORD_AUDIO')) additions.push('    <uses-permission android:name="android.permission.RECORD_AUDIO" />');
if (!xml.includes('android.hardware.microphone')) additions.push('    <uses-feature android:name="android.hardware.microphone" android:required="false" />');
if (!xml.includes('android.speech.RecognitionService')) additions.push('    <queries>\n        <intent>\n            <action android:name="android.speech.RecognitionService" />\n        </intent>\n    </queries>');
if (additions.length) {
  const appTag = /\s*<application\b/;
  if (!appTag.test(xml)) throw new Error('ไม่พบแท็ก <application> ใน AndroidManifest.xml');
  xml = xml.replace(appTag, `\n${additions.join('\n')}\n    <application`);
  writeFileSync(file, xml);
  console.log('[patch-android] เพิ่มสิทธิ์และ queries แล้ว');
} else {
  console.log('[patch-android] AndroidManifest.xml มีครบแล้ว');
}
