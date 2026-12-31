---
id: 2852
title: OmitByType
lang: zh
level: medium
tags: object
origin: ghaiklor
---

## 挑战

从 ```T``` 中选出类型不能赋值给 ```U``` 的一组属性。

例如

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## 解答

本挑战中的示例已经提示我们需要使用映射类型。有了一个对象类型，需要创建另一个对象类型，它是前者的子集。

先从需要实现的空白类型开始：

```typescript
type OmitByType<T, U> = any;
```

目标是得到子集，所以先复制整个对象。这是使用映射类型的经典实现：

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

这里会枚举类型参数 `T` 中的所有属性，并放入我们新建的对象类型。这样就得到了一份副本。

现在需要设法过滤掉一些属性。为此可以使用键重映射。需要检查值的类型是否与所提供的类型匹配：

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

如果值的类型与类型参数 `U` 提供的类型匹配，需要返回 `never` 类型。这样该属性就不会包含在新对象中。如果类型不匹配，则需要原样返回该属性：

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
