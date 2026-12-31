Implementa un tipo IsNever que reciba un tipo `T`. Si el tipo se resuelve a `never`, devuelve `true`; en caso contrario, `false`.

Por ejemplo:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
