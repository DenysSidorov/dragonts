文字列を受け取り、両端の空白を削除した新しい文字列を返す `Trim<T>` を実装します。

例えば

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```
