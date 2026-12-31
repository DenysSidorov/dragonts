Implemente um tipo `IsUnion` que recebe um tipo `T` e retorna se `T` se resolve em um tipo de união.

Por exemplo:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```
