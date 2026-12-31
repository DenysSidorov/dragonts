نفّذ النوع المساعد المتقدم `GetOptional<T>` الذي يحتفظ بكل الحقول الاختيارية

على سبيل المثال

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
