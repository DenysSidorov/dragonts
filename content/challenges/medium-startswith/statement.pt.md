Implemente `StartsWith<T, U>`, que recebe dois tipos de string exatos e retorna se `T` começa com `U`

Por exemplo

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
