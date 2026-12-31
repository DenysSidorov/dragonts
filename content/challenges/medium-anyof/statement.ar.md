نفّذ الدالة `any` الشبيهة بدالة Python في نظام الأنواع. يأخذ النوع مصفوفة ويعيد `true` إذا كان أي عنصر في المصفوفة صحيحًا. وإذا كانت المصفوفة فارغة فأعد `false`.

على سبيل المثال:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
