Implementa el tipo de utilidad avanzado `GetRequired<T>`, que conserva todos los campos obligatorios

Por ejemplo

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
