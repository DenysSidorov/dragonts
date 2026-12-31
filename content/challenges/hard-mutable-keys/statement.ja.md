変更可能な（readonly でない）すべてのキーをユニオンとして取り出す高度なユーティリティ型 MutableKeys<T> を実装してください。

例:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
