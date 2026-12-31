入力の型 `T` を受け取り、`T` がユニオン型に解決されるかどうかを返す型 `IsUnion` を実装してください。

例:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```
