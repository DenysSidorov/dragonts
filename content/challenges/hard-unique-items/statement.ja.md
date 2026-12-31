TypeScript には、型では表せないものの、型の制約によって表現できる概念があります。たとえば、正の数の型は定義できませんが、数値リテラル型が正かどうかは確認できます。このような制約を適用するパターンの 1 つが、制約付き恒等関数（constrained identity function、CIF）です。CIF は 1 つのパラメータを受け取り、その型を推論し、追加のチェックを行って、パラメータをそのまま返します。

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

リテラルのタプルを受け取り、すべてが一意であることを保証する CIF `uniqueItems` を書いてください。変更可能なタプルと readonly タプルのどちらを使ってもかまいません。

ボーナス課題: `not assignable to never` ではなく、役に立つエラーメッセージを表示する。ボーナス課題: 引数全体ではなく、重複しているタプルの要素だけをエラーとして扱う。
