Implementa un tipo `IsUnion` que reciba un tipo `T` y devuelva si `T` se resuelve a una unión.

Por ejemplo:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```
