Implementa `EndsWith<T, U>`, que recibe dos tipos de cadena exactos y devuelve si `T` termina en `U`

Por ejemplo:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```
