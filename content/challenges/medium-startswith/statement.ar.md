نفّذ `StartsWith<T, U>` الذي يأخذ نوعي سلسلة محددين ويخبر هل يبدأ `T` بـ `U`

على سبيل المثال

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
