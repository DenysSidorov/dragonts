2 つの正確な文字列型を受け取り、`T` が `U` で始まるかどうかを返す `StartsWith<T, U>` を実装してください

例

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```
