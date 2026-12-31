入力の型 `T` を受け取る型 IsNever を実装してください。型が `never` に解決される場合は `true` を、そうでなければ `false` を返してください。

例:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
