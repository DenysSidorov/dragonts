Реализуйте `StartsWith<T, U>`, который принимает два точных строковых типа и возвращает, начинается ли `T` с `U`

Например

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
