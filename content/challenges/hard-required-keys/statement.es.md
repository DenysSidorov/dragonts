Implementa el tipo de utilidad avanzado `RequiredKeys<T>`, que reúne todas las claves obligatorias en una unión.

Por ejemplo

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
