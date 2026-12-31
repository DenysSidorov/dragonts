---
id: 2759
title: RequiredByKeys
lang: ru
level: medium
tags: object-keys
origin: ghaiklor
---

## Проблема

Реализуйте обобщённый тип `RequiredByKeys<T,  K>`, который принимает два аргумента типа, `T` и `K`.

`K` задаёт набор свойств `T`, которые должны стать обязательными. Если `K` не передан, обязательными должны стать все свойства, как в обычном `Required<T>`.

Например

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## Решение

В задаче нужно сделать обязательными все свойства, которые есть в `K`. Поэтому сначала извлечём эти свойства.

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

Обратите внимание на `-?` в выражении выше. Это [модификатор сопоставления](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers). Он говорит TypeScript, что ни у одного из свойств не должно быть модификатора необязательности `?`.

Теперь, когда у нас есть **обязательные** свойства, извлечём те, которые нужно оставить нетронутыми. Это свойства, которых нет в `K`.

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Обе части решения готовы, сольём их в один тип.

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Что почитать

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
