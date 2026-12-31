---
id: 5117
title: Without
lang: ru
level: medium
tags: union array
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию Lodash.without: Without<T, U> принимает массив T, число или массив U и возвращает массив без элементов U.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## Решение

Эта задача и правда интересная. Нужно реализовать тип, который умеет отфильтровывать элементы из кортежа. Начнём с исходного типа:

```typescript
type Without<T, U> = any;
```

Нам нужно работать с отдельными элементами кортежа, поэтому с помощью выведения получаем элемент и остаток:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

Получив элемент кортежа, можно проверить, относится ли он к типу `U`. Эта проверка нужна, чтобы решить, добавлять элемент в результат или нет:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

Если элемент расширяет входной тип `U`, в результате он не нужен. Поэтому пропускаем его и возвращаем кортеж без него. Но остальные элементы тоже нужно обработать, поэтому возвращаем не пустой кортеж, а кортеж с новым рекурсивным вызовом `Without`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

Так мы пропускаем в `T` всё, что задано в `U`. А если проверка говорит, что элемент пропускать не нужно, возвращаем кортеж с самим элементом:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

Остался последний тип `never`. Мы работаем с вариативными кортежами и разворачиваем их, поэтому вместо `never` нужно вернуть пустой кортеж:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Решение работает, когда `U` — примитивный тип. Но в задаче он может быть и кортежем чисел. Чтобы поддержать этот случай, можно расширить тип `U` в `H extends U` до условного типа, который его проверяет.

Если `U` — кортеж чисел, возвращаем все его элементы как объединение, иначе просто `U`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Поздравляю! Мы реализовали метод `.without()` из lodash в системе типов.

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
