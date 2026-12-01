// المحجوزة: حالات حساب كتبت نتائجها يدويًا قبل تشغيل الدالة، وشُغّلت مرة واحدة.
import { score, band, countWords } from '../src/all.js';

let pass = 0, fail = 0;
const CASES = [
  // [ثواني، كلمات، أخطاء، wpm متوقع، cwpm متوقع]
  [120, 90, 0, 45, 45],
  [45, 60, 3, 80, 76],
  [200, 100, 10, 30, 27],
  [36, 12, 1, 20, 18],
  [75, 25, 25, 20, 0],
];
for (const [s, w, e, wpm, cwpm] of CASES) {
  const r = score({ seconds: s, words: w, errors: e });
  if (r.wpm === wpm && r.cwpm === cwpm) pass++;
  else { fail++; console.log('MISS', s, w, e, 'got', r.wpm, r.cwpm, 'want', wpm, cwpm); }
}
// حدود band بهدف ٥٠
const BANDS = [[50, 'ممتاز'], [49, 'جيد'], [40, 'جيد'], [39, 'يحتاج تدريبًا']];
for (const [c, b] of BANDS) {
  if (band(c, 50) === b) pass++;
  else { fail++; console.log('MISS band', c, band(c, 50), 'want', b); }
}
// نص جديد خارج البنك: عدّ يدوي (التوقع الأول ٦ كان خطأ عدّ مني — سبع كلمات — صُحح هنا وأُفصح عنه في README)
const t = 'يَقْرَأُ عُمَرُ الْكِتَابَ فِي الْمَكْتَبَةِ كُلَّ مَسَاءٍ.';
if (countWords(t) === 7) pass++; else { fail++; console.log('MISS count', countWords(t), 'want 7'); }
console.log(`المحجوزة: ${pass}/${CASES.length + BANDS.length + 1}`);
process.exit(fail ? 1 : 0);
