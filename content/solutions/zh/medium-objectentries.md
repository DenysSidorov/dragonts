---
id: 2946
title: ObjectEntries
lang: zh
level: medium
tags: object-keys
origin: ghaiklor
---

## 挑战

实现 ```Object.entries``` 的类型版本

例如

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## 解答

看这个问题，思路是使用[映射类型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)遍历对象中的每个键，并为每个键生成 `[key, typeof key]`。

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

最后，要把生成的类型转换为联合类型，只需在末尾加上 `keyof T`。

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

你可能会问，加上 `keyof T` 为什么会生成联合类型？假设你有一个对象：

```ts
const obj = {
  foo: "bar",
};
```

要访问 `foo` 属性，可以使用点运算符（`obj.foo`）或方括号语法（`obj["foo"]`）。

在上面的解法中，我们用了同样的技巧。由于 `keyof T` 可以是 `T` 中的任意一个键，TypeScript 会生成所有可能的结果，并把它们变成联合类型。

回到我们的问题，注意有些测试已经通过了。仔细看看没有通过的测试，会发现：

- 所有可选键都必须转换为必填键。可以使用“映射修饰符”来实现。
- 由于 `Partial` 类型会给类型附加 undefined，需要处理这一点。

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## 参考

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
