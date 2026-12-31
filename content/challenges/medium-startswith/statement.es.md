Implementa `StartsWith<T, U>`, que recibe dos tipos de cadena exactos y devuelve si `T` empieza por `U`

Por ejemplo

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
