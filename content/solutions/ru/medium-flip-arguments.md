---
id: 3196
title: Flip Arguments
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию ```_.flip``` из lodash.

Тип ```FlipArguments<T>``` требует тип функции ```T``` и возвращает новый тип функции с тем же типом результата, что у T, но с параметрами в обратном порядке.

Например:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## Решение

Решение этой задачи очень простое. Проверьте, является ли тип `T` функцией, и если да, переверните её аргументы.

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

Мы захватили аргументы функции в `P`, а тип результата в `R`. Теперь перевернём аргументы и вернём то же самое из выражения выше.

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
