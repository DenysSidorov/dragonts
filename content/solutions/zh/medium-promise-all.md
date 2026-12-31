---
id: 20
title: Promise.all
lang: zh
level: medium
tags: array built-in
origin: ghaiklor
---

## 挑战

给函数`PromiseAll`指定类型，它接受元素为 Promise 或者类似 Promise 的对象的数组，返回值应为`Promise<T>`，其中`T`是这些 Promise 的结果组成的数组。

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// 应推导出 `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## 解答

这是一个有趣的挑战，我来一步一步地解释。

从最简单的解法开始：返回 `Promise<T>` 的函数。毕竟最终需要返回 `Promise<T>`，其中 `T` 是由已兑现的 Promise 的类型组成的数组：

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

现在想想如何计算已兑现的 Promise 的类型。首先，`values` 是一个数组，在类型中表示这一点。使用[可变元组类型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)可以展开它的类型，便于处理其中的元素：

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

哎呀，出现了编译错误“Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.”。这是因为我们没有预期 `values` 参数会带有 `readonly` 修饰符。给参数加上该修饰符来修复：

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

现在的解法已经能通过其中一个测试了，因为该测试中没有 Promise。我们返回 `Promise<T>`，其中 `T` 只是一个与 `values` 参数类型相同的数组。但一旦 `values` 参数中出现 `Promise`，情况就乱套了。

原因是我们没有从 `Promise` 中解包出类型，而是原样返回。所以把 `T` 替换为条件类型，检查元素是否为 `Promise`。如果是，返回其内部类型，否则原样返回该类型：

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

解法仍然不能工作，因为 `T` 不是联合类型，而是元组。所以需要遍历元组中的每个元素，检查其值是否为 `Promise`：

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## 参考

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
