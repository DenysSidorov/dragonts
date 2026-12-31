---
id: 25170
title: Replace First
lang: ru
level: medium
tags: infer array
origin: ghaiklor
---

## Проблема

Реализуйте тип ReplaceFirst<T, S, R>, который заменяет в кортеже T первое вхождение S на R. Если S нет в T, результатом должен быть T.

## Решение

Интересная задача. Объясню её шаг за шагом.

Сначала разделим `T`: выведем первый элемент списка и остаток, а затем проверим, `extends` ли он то, что мы хотим заменить, то есть `S`. Если искомый элемент стоит в начале списка, назовём его `First` и вернём `[First, ...Rest]`.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

Это решение заменяет первое совпадение, но что, если искомый элемент в середине или в конце? Тогда нужно рекурсивно пройти каждый элемент. Если в начале его нет, переходим в другую ветку, к рекурсивному вызову, и передаём в `ReplaceFirst` параметры `Rest, S, R`, чтобы проверять элементы, пока не найдём подходящий.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
