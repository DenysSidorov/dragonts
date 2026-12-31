نفّذ نسخة الأنواع من Lodash.without، حيث يأخذ Without<T, U> مصفوفة T وعددًا أو مصفوفة U ويعيد مصفوفة بدون عناصر U.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```
