0 と 1 からなる正確な文字列型 `S` を受け取り、`S` を 2 進数とみなしたときに対応する正確な数値型を返す `BinaryToDecimal<S>` を実装してください。`S` の長さは 8 以下で、空ではないと仮定してかまいません。

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```
