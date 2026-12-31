Implementa el tipo de utilidad avanzado `UnionToIntersection<U>`

Por ejemplo

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
