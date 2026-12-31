2 つの正確な文字列型を受け取り、`T` が `U` で終わるかどうかを返す `EndsWith<T, U>` を実装してください

例:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```
