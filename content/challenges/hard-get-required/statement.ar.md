نفّذ النوع المساعد المتقدم `GetRequired<T>` الذي يحتفظ بكل الحقول المطلوبة

على سبيل المثال

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
