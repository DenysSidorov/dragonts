نفّذ `EndsWith<T, U>` الذي يأخذ نوعي سلسلة محددين ويخبر هل ينتهي `T` بـ `U`

على سبيل المثال:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```
