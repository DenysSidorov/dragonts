Implemente o tipo utilitário avançado `UnionToIntersection<U>`

Por exemplo

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
