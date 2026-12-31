ادمج عددًا متغيرًا من الأنواع في نوع جديد. إذا تداخلت المفاتيح فيجب دمج قيمها في اتحاد.

على سبيل المثال:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
