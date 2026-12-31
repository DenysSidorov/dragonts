উন্নত ইউটিলিটি টাইপ `UnionToIntersection<U>` তৈরি করুন

উদাহরণস্বরূপ

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
