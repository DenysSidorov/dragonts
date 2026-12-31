Implémentez `StartsWith<T, U>`, qui prend deux types chaîne exacts et indique si `T` commence par `U`

Par exemple

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
