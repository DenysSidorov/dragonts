في هذا التحدي عليك تنفيذ النوع `GreaterThan<T, U>` الشبيه بـ `T > U`

لا حاجة إلى مراعاة الأعداد السالبة.

على سبيل المثال

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

بالتوفيق!
