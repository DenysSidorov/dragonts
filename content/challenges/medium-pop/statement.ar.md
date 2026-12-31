> يُنصح باستخدام TypeScript 4.0 في هذا التحدي

نفّذ نوعًا عامًا `Pop<T>` يأخذ مصفوفة `T` ويعيد مصفوفة بدون عنصرها الأخير.

على سبيل المثال

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**إضافة**: هل يمكنك أيضًا تنفيذ `Shift` و `Push` و `Unshift` بالطريقة نفسها؟
