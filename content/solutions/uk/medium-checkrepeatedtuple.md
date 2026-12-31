---
id: 27958
title: CheckRepeatedTuple
lang: uk
level: medium
tags: array
origin: ghaiklor
---

## Завдання

Реалізуйте тип `CheckRepeatedChars<T>`, який повертає, чи містить тип `T` члени, що повторюються

Наприклад:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## Розв'язок

Ідея цієї задачі — перевірити, чи містить кортеж елементи, що повторюються. Треба взяти кожен його елемент і перевірити, чи він повторюється.

Це можна зробити, вивівши перший елемент і перевіривши, чи є він у решті кортежу. Тож виводимо перший елемент `F` і дивимося, чи розширює він об’єднання `Rest[number]`.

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

Якщо перший елемент `F` є в `Rest[number]`, він повторюється, тому повертаємо `true`. Якщо ж його там немає, рекурсивно викликаємо `CheckRepeatedTuple` з рештою кортежу `Rest`, щоб знову вивести перший елемент переданого кортежу.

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

## Посилання

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
