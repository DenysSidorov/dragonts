配列 `Arr` の先頭から `N` 個の要素を返す型 `Take<N, Arr>` を実装してください。`N` が負の場合は、末尾から `|N|` 個の要素を返してください

たとえば、

```ts
type T0 = Take<2, [1, 2, 3]> // [1, 2]
type T1 = Take<3, ['1', 2, true, false]> // ['1', 2, true]
type T2 = Take<-2, [1, 2, 3]> // [2, 3]
type T3 = Take<0, [1, 2, 3]> // []
type T4 = Take<5, [1, 2, 3]> // [1, 2, 3]
type T5 = Take<3, []> // []
```
