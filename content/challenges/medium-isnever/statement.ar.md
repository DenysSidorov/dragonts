نفّذ النوع IsNever الذي يأخذ نوعًا مدخلًا `T`. إذا كان النوع ينتهي إلى `never` فأعد `true`، وإلا فأعد `false`.

على سبيل المثال:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
