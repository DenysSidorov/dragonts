实现类型 `Take<N, Arr>`，返回数组 `Arr` 的前 `N` 个元素。如果 `N` 为负数，则返回最后 `|N|` 个元素

例如，

```ts
type T0 = Take<2, [1, 2, 3]> // [1, 2]
type T1 = Take<3, ['1', 2, true, false]> // ['1', 2, true]
type T2 = Take<-2, [1, 2, 3]> // [2, 3]
type T3 = Take<0, [1, 2, 3]> // []
type T4 = Take<5, [1, 2, 3]> // [1, 2, 3]
type T5 = Take<3, []> // []
```
