string, number または bigint を受け取り、正の数を出力する `Absolute` 型を実装します。

例えば

```ts
type Test = -100;
type Result = Absolute<Test>; // expected to be "100"
```
