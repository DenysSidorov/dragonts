نفّذ `CapitalizeWords<T>` الذي يجعل الحرف الأول من **كل كلمة في السلسلة** كبيرًا ويترك الباقي كما هو.

على سبيل المثال

```ts
type capitalized = CapitalizeWords<'hello world, my friends'> // expected to be 'Hello World, My Friends'
```
