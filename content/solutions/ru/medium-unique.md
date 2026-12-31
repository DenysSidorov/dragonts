---
id: 5360
title: Unique
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию Lodash.uniq: Unique<T> принимает массив T и возвращает массив T без повторяющихся значений.

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## Решение

В этой задаче нужно реализовать функцию `.uniq()` из lodash в системе типов. Наш тип должен принимать один параметр типа — кортеж элементов. Нужно убрать из него дубликаты и оставить только уникальные элементы.

Начну с исходного типа:

```typescript
type Unique<T> = any;
```

Чтобы проверить, уникален ли элемент в кортеже, сначала нужно его получить. Для этого используем выведение в условных типах.

Но сделаем это в обратном порядке. Обратите внимание на порядок уникальных элементов в ожидаемом результате. С `[infer H, ...infer T]` порядок в итоге будет неправильным. Поэтому берём как элемент последний элемент кортежа, а остаток кортежа отправляем в голову:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

Элемент у нас в параметре типа `T`. Что проверять? Есть ли элемент `T` в другой части кортежа — в голове:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

Условным типом `T extends H[number]` можно проверить, есть ли тип `T` в объединении элементов `H`. Если есть, `T` — дубликат, и его нужно пропустить. То есть просто возвращаем то, что осталось в голове:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

А если в голове его нет, это уникальный элемент! Тогда включаем `T` в кортеж:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

Последний случай — когда входной параметр типа `T` не соответствует кортежу. Тогда просто возвращаем пустой кортеж, чтобы не сломать расширение в рекурсивном вызове:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

Так мы реализовали тип, который возвращает кортеж с уникальными элементами.

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
