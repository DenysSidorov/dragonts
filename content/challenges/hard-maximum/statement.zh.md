### 描述

实现类型 `Maximum`，它接受输入类型 `T`，并返回 `T` 中的最大值。

如果 `T` 是空数组，则返回 `never`。不考虑**负数**。

例如：

```ts
Maximum<[]> // never
Maximum<[0, 2, 1]> // 2
Maximum<[1, 20, 200, 150]> // 200
```

### 进阶

你能参照 `Maximum` 实现类型 `Minimum` 吗？
