可変個の型を 1 つの新しい型にマージしてください。キーが重複する場合、その値はユニオンにまとめます。

例:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
