نفّذ النوع المساعد المتقدم `RequiredKeys<T>` الذي يجمع كل المفاتيح المطلوبة في اتحاد.

على سبيل المثال

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
