---
id: 3062
title: Shift
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию ```Array.shift```

Например

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## Решение

Ещё одна задача на работу с кортежами. Здесь нужно отделить элемент в начале кортежа от «другой» части — хвоста. Начнём с исходного типа:

```typescript
type Shift<T> = any;
```

Чтобы получить первый элемент кортежа и остаток, можно использовать выведение в условных типах:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

Первый элемент назван `_`, потому что он нам не важен. Важен остаток кортежа: это и есть кортеж без первого элемента. Поэтому возвращаем его из истинной ветки условного типа:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

Если параметр типа `T` не соответствует шаблону с головой и хвостом, возвращаем пустой кортеж, потому что убирать нечего:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
