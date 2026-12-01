// ---------- حساب الطلاقة ----------
// score({ seconds, words, errors })
//   wpm   = كلمات في الدقيقة = كلمات النص / الدقائق، مقربة لأقرب عدد.
//   cwpm  = كلمات صحيحة في الدقيقة = (كلمات النص − أخطاء) / الدقائق.
//   الأخطاء لا تتجاوز عدد الكلمات، والزمن لا يقل عن ثانية.
// band(cwpm, target): مقارنة بهدف يختاره المعلم (لا معيار رسمي هنا).
//   'ممتاز' >= الهدف، 'جيد' >= ٨٠٪ منه، 'يحتاج تدريبًا' دون ذلك.

export const score = ({ seconds, words, errors = 0 }) => {
  if (!(seconds > 0)) throw new Error('الزمن يجب أن يكون أكبر من صفر');
  if (!(words > 0)) throw new Error('عدد الكلمات يجب أن يكون أكبر من صفر');
  const e = Math.min(Math.max(0, Math.round(errors)), words);
  const minutes = seconds / 60;
  const wpm = Math.round(words / minutes);
  const cwpm = Math.max(0, Math.round((words - e) / minutes));
  return { wpm, cwpm, errors: e };
};

export const band = (cwpm, target) => {
  if (!(target > 0)) throw new Error('الهدف يجب أن يكون أكبر من صفر');
  if (cwpm >= target) return 'ممتاز';
  if (cwpm >= 0.8 * target) return 'جيد';
  return 'يحتاج تدريبًا';
};

// اقتراح هدف مبدئي من المستوى: قاعدة إرشادية من المؤلف للفصل، قابلة
// للتعديل في الصفحة، وليست معيارًا رسميًا.
export const suggestTarget = (level) => ({ 1: 40, 2: 60, 3: 80 }[level] || 60);
