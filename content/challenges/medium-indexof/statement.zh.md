实现 Array.indexOf 的类型版本：indexOf<T, U> 接受数组 T 和任意 U，返回数组 T 中第一个 U 的索引。

```ts
type Res = IndexOf<[1, 2, 3], 2>; // expected to be 1
type Res1 = IndexOf<[2,6, 3,8,4,1,7, 3,9], 3>; // expected to be 2
type Res2 = IndexOf<[0, 0, 0], 2>; // expected to be -1
```
