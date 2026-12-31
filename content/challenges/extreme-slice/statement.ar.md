نفّذ دالة JavaScript المسماة `Array.slice` في نظام الأنواع. يأخذ `Slice<Arr, Start, End>` ثلاثة وسائط. ويجب أن يكون الناتج جزءًا من `Arr` من الفهرس `Start` إلى `End`. تُحسب الفهارس ذات الأعداد السالبة من النهاية.

على سبيل المثال

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```
