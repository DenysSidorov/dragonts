---
id: 2757
title: PartialByKeys
lang: zh
level: medium
tags: object-keys union
origin: ghaiklor
---

## 挑战

实现一个通用的`PartialByKeys<T, K>`，它接收两个类型参数`T`和`K`。

`K`指定应设置为可选的`T`的属性集。当没有提供`K`时，它就和普通的`Partial<T>`一样使所有属性都是可选的。

例如:

```ts
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## 解答

好，把这个挑战分成三部分。

- 提取 `T` 中所有存在于 `K` 的属性，并标记为可选。
- 提取 `T` 中所有不存在于 `K` 的属性，并保持原样。
- 合并上面两个类型，得到答案。

好，怎样从 `T` 中选取除 `K` 之外的所有属性，来创建一个新类型呢？

没错。可以使用 TypeScript 提供的 `Omit` 工具类型，也可以创建自己的 Omit 辅助类型。

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

现在提取 `K` 中存在于 `T` 的所有属性，并标记为可选。可以使用[映射类型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)来实现。

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

很棒吧？现在解法的两部分都有了，把它们合并起来。

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

注意，这仍然没有解决我们的问题。仔细看看生成的类型，会发现 `PartialByKeys` 输出的是 `{...properties} & {...some other properties}`。所以要得到最终答案，必须把两个类型合并为一个单一的类型。

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
