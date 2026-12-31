---
id: 3312
title: Parameters
lang: ru
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## Проблема

Реализуйте встроенный обобщённый тип Parameters<T>, не используя его.

Например:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## Решение

В этой задаче нужно получить часть информации о функции, а точнее, её параметры. Начнём с объявления типа, который принимает обобщённый тип `T`, из него мы и достанем параметры:

```typescript
type MyParameters<T> = any;
```

Как же правильно «получить тип, о котором мы ещё ничего не знаем»? С помощью выведения! Но прежде чем им воспользоваться, начнём с простого условного типа, который распознаёт функцию:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

Здесь мы проверяем, что тип `T` соответствует функции с любыми аргументами и любым типом результата. Теперь можно заменить `any[]` в списке параметров на выведение:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

Так компилятор TypeScript выведет список параметров функции и присвоит его типу `P`. Осталось вернуть этот тип из ветки:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
