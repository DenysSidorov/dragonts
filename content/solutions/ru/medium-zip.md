---
id: 4471
title: Zip
lang: ru
level: medium
tags: tuple
origin: ghaiklor
---

## Проблема

В этой задаче нужно реализовать тип `Zip<T, U>`; T и U должны быть `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## Решение

Начнём с объявления исходного типа, с помощью которого будем решать задачу. Параметр типа `T` принимает первый кортеж, который нужно соединить, а `U` — второй:

```typescript
type Zip<T, U> = any;
```

Прежде чем перейти к реализации, покажу на примере, что здесь значит «zip». Если есть кортеж `[1, 2]` и кортеж `[true, false]`, нужно соединить их первые элементы в новый кортеж — `[1, true]`. Затем сделать то же со вторыми — `[2, false]`. И наконец, поместить эти кортежи в ещё один кортеж — `[[1, true], [2, false]]`. Вот что значит zip.

Как видите, нужно уметь получать первый элемент кортежа. Это можно сделать выведением! Берём первый кортеж `T` и выводим из него элемент (`TI`) и хвост (`TT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

Но есть второй кортеж, который мы пока не учли. Берём кортеж `U` и делаем то же самое: выводим элемент (`UI`) и хвост (`UT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

Если у обоих кортежей есть элемент и хвост, их можно соединить. Для этого возвращаем кортеж с `TI` и `UI`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

Проблема в том, что остальные элементы мы не обрабатываем. Получаем один кортеж, и всё. Чтобы это исправить, можно снова вызвать `Zip` и передать ему хвосты. И не забудьте, что нужен кортеж кортежей, поэтому ещё раз берём результат в квадратные скобки:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

Отлично, что мы рекурсивно соединяем хвосты, пока они не закончатся. Но тип `Zip` в итоге даёт кортеж кортежей. Он попадает внутрь нашего кортежа кортежей, а это не нужно. Его надо развернуть, поэтому при вызове `Zip` используем вариативный кортеж:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

Остался последний вопрос: что делать, когда хвоста больше нет? Вместо типа `never` можно вернуть просто пустой кортеж. Тогда расширение ничего не добавит к кортежу.

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
