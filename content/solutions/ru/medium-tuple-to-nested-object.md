---
id: 3188
title: Tuple to Nested Object
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Дан кортеж ```T```, содержащий только строки, и тип ```U```. Рекурсивно постройте объект.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## Решение

Начнём с перебора кортежа, выводя его содержимое.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

А если `T` пуст? Тогда возвращаем тип `U` как есть.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

Ключи `object` могут быть только типа `string`, поэтому нужно проверить, что `F` — строка.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

Если `F` имеет тип `string`, создаём `object` и рекурсивно обходим оставшийся кортеж. Так мы проходим весь кортеж и создаём вложенные объекты, пока не дойдём до последнего элемента, где просто возвращаем тип `U`.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
