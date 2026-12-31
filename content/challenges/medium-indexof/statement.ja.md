Array.indexOf の型バージョンを実装してください。indexOf<T, U> は配列 T と任意の U を受け取り、配列 T の中で最初の U のインデックスを返します。

```ts
type Res = IndexOf<[1, 2, 3], 2>; // expected to be 1
type Res1 = IndexOf<[2,6, 3,8,4,1,7, 3,9], 3>; // expected to be 2
type Res2 = IndexOf<[0, 0, 0], 2>; // expected to be -1
```
