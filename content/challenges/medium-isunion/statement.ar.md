نفّذ النوع `IsUnion` الذي يأخذ نوعًا مدخلًا `T` ويخبر هل ينتهي `T` إلى نوع اتحاد.

على سبيل المثال:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```
