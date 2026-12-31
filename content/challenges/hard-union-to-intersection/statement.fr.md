Implémentez le type utilitaire avancé `UnionToIntersection<U>`

Par exemple

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
