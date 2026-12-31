Lodash.without の型バージョンを実装してください。Without<T, U> は配列 T と、数値または配列の U を受け取り、U の要素を除いた配列を返します。

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```
