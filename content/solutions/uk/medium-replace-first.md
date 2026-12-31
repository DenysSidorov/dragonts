---
id: 25170
title: Replace First
lang: uk
level: medium
tags: infer array
origin: ghaiklor
---

## Завдання

Реалізуйте тип ReplaceFirst<T, S, R>, який замінює в кортежі T перше входження S на R. Якщо S немає в T, результатом має бути T.

## Розв'язок

Цікава задача. Поясню її крок за кроком.

Спершу розділимо `T`: виведемо перший елемент списку й решту, а потім перевіримо, чи `extends` він те, що ми хочемо замінити, тобто `S`. Якщо шуканий елемент стоїть на початку списку, називаємо його `First` і повертаємо `[First, ...Rest]`.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

Це рішення замінює перший збіг, але що, як шуканий елемент посередині чи в кінці? Тоді треба рекурсивно пройти кожен елемент. Якщо на початку його немає, переходимо в іншу гілку, до рекурсивного виклику, і передаємо в `ReplaceFirst` параметри `Rest, S, R`, щоб перевіряти елементи, доки не знайдемо потрібний.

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

## Посилання

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
