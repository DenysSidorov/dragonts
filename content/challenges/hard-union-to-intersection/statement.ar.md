نفّذ النوع المساعد المتقدم `UnionToIntersection<U>`

على سبيل المثال

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
