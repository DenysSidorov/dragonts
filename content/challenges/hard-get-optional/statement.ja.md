オプショナルなフィールドのみを残す高度なユーティリティ型 `GetOptional<T>` を実装してください。

例えば

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
