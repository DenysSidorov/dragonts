タプル`T`から指定された型`F`をフィルタリングする`FilterOut<T, F>`を実装します。

例えば、

```ts
type Filtered = FilterOut<[1, 2, null, 3], null>; // [1, 2, 3]
```
