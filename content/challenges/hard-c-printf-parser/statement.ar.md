توجد في لغة C دالة اسمها `printf`. تتيح لنا هذه الدالة طباعة شيء مع تنسيق. هكذا:

```c
printf("The result is %d.", 42);
```

يتطلب هذا التحدي تحليل السلسلة المدخلة واستخراج رموز التنسيق مثل `%d` و `%f`. مثلًا، إذا كانت السلسلة المدخلة هي `"The result is %d."` فالنتيجة هي الـ tuple `['dec']`.

إليك جدول المقابلة:

```typescript
type ControlsMap = {
  c: 'char',
  s: 'string',
  d: 'dec',
  o: 'oct',
  h: 'hex',
  f: 'float',
  p: 'pointer',
}
```
