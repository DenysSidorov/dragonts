نفّذ `Trim<T>` الذي يأخذ نوع سلسلة محددًا ويعيد سلسلة جديدة بعد إزالة المسافات البيضاء من الطرفين.

على سبيل المثال

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```
