نفّذ النوع المساعد المتقدم MutableKeys<T> الذي يجمع كل المفاتيح القابلة للتغيير (غير readonly) في اتحاد.

على سبيل المثال:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
