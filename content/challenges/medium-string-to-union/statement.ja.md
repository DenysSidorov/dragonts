受け取った文字列を Union 型に変換する型を実装します。

例えば

```ts
type Test = '123';
type Result = StringToUnion<Test>; // expected to be "1" | "2" | "3"
```
