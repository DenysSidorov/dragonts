نفّذ `TrimLeft<T>` الذي يأخذ نوع سلسلة محددًا ويعيد سلسلة جديدة بعد إزالة المسافات البيضاء من بدايتها.

على سبيل المثال

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```
