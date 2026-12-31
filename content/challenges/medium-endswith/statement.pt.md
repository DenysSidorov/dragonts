Implemente `EndsWith<T, U>`, que recebe dois tipos de string exatos e retorna se `T` termina com `U`

Por exemplo:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```
