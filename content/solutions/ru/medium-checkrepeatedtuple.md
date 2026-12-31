---
id: 27958
title: CheckRepeatedTuple
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Реализуйте тип `CheckRepeatedChars<T>`, который возвращает, содержит ли тип `T` повторяющиеся члены

Например:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## Решение

Идея этой задачи — проверить, содержит ли кортеж повторяющиеся элементы. Нужно взять каждый его элемент и проверить, повторяется ли он.

Это можно сделать, если вывести первый элемент и проверить, есть ли он в остатке кортежа. Поэтому выводим первый элемент `F` и смотрим, расширяет ли он объединение `Rest[number]`.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

Если первый элемент `F` есть в `Rest[number]`, он повторяется, и мы возвращаем `true`. Если его там нет, рекурсивно вызываем `CheckRepeatedTuple` с остатком кортежа `Rest`, чтобы снова вывести первый элемент переданного кортежа.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
