必須なキーの Union を抽出する高度なユーティリティ型 `RequiredKeys<T>` を実装してください。

例えば

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
