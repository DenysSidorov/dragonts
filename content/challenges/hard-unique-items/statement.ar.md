لا يمكن وصف بعض مفاهيم TypeScript بالأنواع لكن يمكن التعبير عنها بقيود الأنواع. مثلًا، لا يمكنك تعريف نوع للأعداد الموجبة، لكن يمكنك التحقق من أن نوع العدد الحرفي موجب. أحد الأنماط لتنفيذ هذه القيود هو دالة الهوية المقيَّدة (CIF). تأخذ CIF معاملًا واحدًا، وتستنتج نوعه، وتجري فحوصات إضافية، ثم تعيد المعامل دون تغيير.

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

اكتب دالة CIF اسمها `uniqueItems` تأخذ tuple من القيم الحرفية وتضمن أنها كلها فريدة. يمكنك استخدام tuple قابل للتغيير أو للقراءة فقط.

مهمة إضافية: رسائل خطأ مفيدة بدلًا من `not assignable to never`. مهمة إضافية: اعتبار عناصر الـ tuple المكررة فقط أخطاءً، لا الوسيط كله.
