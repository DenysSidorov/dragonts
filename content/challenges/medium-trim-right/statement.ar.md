نفّذ `TrimRight<T>` الذي يأخذ نوع سلسلة محددًا ويعيد سلسلة جديدة بعد إزالة المسافات البيضاء من نهايتها.

على سبيل المثال:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```
