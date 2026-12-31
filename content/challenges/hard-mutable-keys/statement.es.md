Implementa el tipo de utilidad avanzado MutableKeys<T>, que reúne en una unión todas las claves mutables (no readonly).

Por ejemplo:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
