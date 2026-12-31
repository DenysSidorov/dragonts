文字列の最初の文字を大文字に変換し、それ以外はそのままにする `Capitalize<T>` を実装します。

例えば

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```
