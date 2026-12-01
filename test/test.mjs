// اختبارات الوحدة: أعداد الكلمات المدونة تطابق العدّة، وحساب الطلاقة
// والحدود والتقريب، وثبات الاقتراح، ورفض المدخلات الفاسدة.
import { PASSAGES, countWords, score, band, suggestTarget } from '../src/all.js';

let pass = 0, fail = 0;
const eq = (a, b, msg) => { if (a === b) pass++; else { fail++; console.log('FAIL', msg, '|', a, '!=', b); } };
const ok = (c, msg) => eq(!!c, true, msg);

// 1) العدّة: كل نص مدوّن العدد يطابق countWords
for (const p of PASSAGES) {
  eq(countWords(p.text), p.words, 'عدد كلمات ' + p.title);
  ok([1, 2, 3].includes(p.level), 'مستوى');
  ok(p.words >= 10, 'نص قصير جدًا ' + p.title);
}
// العدّة نفسها: حالات يدوية
eq(countWords('ذَهَبَ الْوَلَدُ.'), 2, 'ترقيم لا يحسب');
eq(countWords('وَالْبَيْتُ كَبِيرٌ'), 2, 'الواو مع كلمتها');
eq(countWords('  '), 0, 'فارغ');

// 2) حساب الطلاقة: حالات يدوية دقيقة
eq(score({ seconds: 60, words: 40, errors: 0 }).wpm, 40, 'wpm 60ث');
eq(score({ seconds: 30, words: 40, errors: 0 }).wpm, 80, 'wpm 30ث');
eq(score({ seconds: 90, words: 40, errors: 0 }).wpm, 27, 'تقريب 26.67');
eq(score({ seconds: 60, words: 40, errors: 5 }).cwpm, 35, 'cwpm');
eq(score({ seconds: 60, words: 40, errors: 99 }).cwpm, 0, 'أخطاء فوق العدد تصفر');
eq(score({ seconds: 60, words: 40, errors: -3 }).errors, 0, 'أخطاء سالبة تصفر');
eq(score({ seconds: 45.5, words: 20, errors: 2 }).cwpm, 24, 'كسور الزمن 23.7');

// 3) الحدود
eq(band(80, 80), 'ممتاز', 'عند الهدف');
eq(band(79, 80), 'جيد', 'دون الهدف بقليل فوق ٨٠٪');
eq(band(64, 80), 'جيد', 'عند ٨٠٪');
eq(band(63, 80), 'يحتاج تدريبًا', 'دون ٨٠٪');
eq(band(0, 80), 'يحتاج تدريبًا', 'صفر');

// 4) اقتراح الهدف ثابت ومرتب
eq(suggestTarget(1), 40, 'هدف ١');
eq(suggestTarget(2), 60, 'هدف ٢');
eq(suggestTarget(3), 80, 'هدف ٣');
ok(suggestTarget(1) < suggestTarget(2) && suggestTarget(2) < suggestTarget(3), 'ترتيب');

// 5) رفض الفاسد
let threw = 0;
try { score({ seconds: 0, words: 40 }); } catch { threw++; }
try { score({ seconds: -5, words: 40 }); } catch { threw++; }
try { score({ seconds: 60, words: 0 }); } catch { threw++; }
try { band(50, 0); } catch { threw++; }
eq(threw, 4, 'رفض المدخلات الفاسدة');

console.log(`نجح ${pass}، فشل ${fail}`);
process.exit(fail ? 1 : 0);
