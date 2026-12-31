---
id: 5317
title: LastIndexOf
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию ```Array.lastIndexOf```: ```LastIndexOf<T, U>``` принимает массив ```T``` и любой ```U``` и возвращает индекс последнего ```U``` в массиве ```T```

Например:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## Решение

Чтобы найти последний индекс в кортеже, можно просто перебирать его справа, пока не найдётся элемент. А когда он найден, взять его позицию. Звучит довольно просто, так что начнём.

Как обычно, начинаем с пустого типа:

```typescript
type LastIndexOf<T, U> = any;
```

У типа два параметра, `T` и `U`, где `T` — кортеж, а `U` — элемент, который мы ищем. Начнём с условного типа, в котором выводим две части кортежа: последний элемент (`I`) и остаток (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

Получив элемент справа, можно проверить, равен ли он искомому. Для этого есть готовый тип `Equal`:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

Что будет при совпадении? Элемент найден, но какой у него индекс? Он равен длине остатка слева, верно? Значит, можно взять эту длину как индекс:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

Если совпадения нет, продолжаем рекурсивно искать индекс:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

Наконец, если совпадение так и не нашлось, возвращаем в ответ `-1`:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
