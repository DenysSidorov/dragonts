---
id: 2757
title: PartialByKeys
lang: ru
level: medium
tags: object-keys union
origin: ghaiklor
---

## Проблема

Реализуйте обобщённый тип `PartialByKeys<T, K>`, который принимает два аргумента типа, `T` и `K`.

`K` задаёт набор свойств `T`, которые должны стать необязательными. Если `K` не передан, необязательными должны стать все свойства, как в обычном `Partial<T>`.

Например

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## Решение

Разобьём задачу на три части.

- Извлечь все свойства `T`, которые есть в `K`, и сделать их необязательными.
- Извлечь все свойства `T`, которых нет в `K`, и оставить их как есть.
- Объединить оба типа и получить ответ.

Как создать новый тип, взяв все свойства из `T`, кроме `K`?

Верно. Можно взять вспомогательный тип `Omit` из TypeScript или создать собственный Omit.

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Теперь извлечём все свойства из `K`, которые есть в `T`, и сделаем их необязательными. Это можно сделать с помощью [сопоставляющих типов](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

Здорово, правда? Обе части решения готовы, давайте их объединим.

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

Но это ещё не решает задачу. Если присмотреться к полученному типу, видно, что `PartialByKeys` даёт `{...properties} & {...some other properties}`. Чтобы прийти к окончательному ответу, нужно слить оба типа в один.

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Что почитать

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
