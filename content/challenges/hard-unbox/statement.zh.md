如何构建一个能“拆箱”数组、函数、Promise 和元组的类型？

示例：

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

加分题：能让它递归吗？

```typescript
Unbox<() => () => () => () => number> // number
```

双倍加分题：能控制递归吗？

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
