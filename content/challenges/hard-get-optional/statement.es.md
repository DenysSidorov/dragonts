Implementa el tipo de utilidad avanzado `GetOptional<T>`, que conserva todos los campos opcionales

Por ejemplo

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
