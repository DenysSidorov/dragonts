---
id: 28333
title: PublicType
lang: zh
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## 挑战

从给定类型 `T` 中移除以 `_` 开头的键。

## 解答

这里需要返回一个新的对象类型，但不包含形如 `_key` 的键。这提示我们需要使用[映射类型](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)。需要映射对象中的每个属性，并检查它是否形如 `_key`。如果是，就移除它。

先从基本的代码块开始，构造一个相同的对象：

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

这里遍历 `T` 中的所有键，把它映射为类型 `P`，并作为新对象类型的键，而值的类型是 `T[P]`。

这样就遍历了所有键，但还需要过滤掉不感兴趣的键。为此，可以[使用“as”语法重映射键的类型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)，并[使用模板字面量语法](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)检查键是否以 `_` 开头：

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

我们映射 `T` 中的所有属性，如果属性是 `_ + K`，就返回 `never` 类型作为键，否则返回键本身。这样就过滤掉了这些属性，得到所需的对象类型。

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
