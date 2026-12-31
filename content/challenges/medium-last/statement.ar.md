> يُنصح باستخدام TypeScript 4.0 في هذا التحدي

نفّذ نوعًا عامًا `Last<T>` يأخذ مصفوفة `T` ويعيد عنصرها الأخير.

على سبيل المثال

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```
