Pythonの `any` 関数のような型を実装してください。実装する型は配列を受け取り、その配列のいずれかの要素が真ならば `true` を返します。なお、受け取った配列が空配列の場合は `false` を返します。

例えば:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
