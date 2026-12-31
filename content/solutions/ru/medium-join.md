---
id: 5310
title: Join
lang: ru
level: medium
tags: array
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию Array.join: Join<T, U> принимает массив T, строку или число U и возвращает элементы T, соединённые через U.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## Решение

На первый взгляд, проще всего перебрать элементы кортежа и вернуть шаблонный литеральный тип с их содержимым и разделителем.

Начнём с пустого типа, который нужно реализовать:

```typescript
type Join<T, U> = any;
```

Классический приём для перебора кортежа — вывести первый элемент и остаток, а дальше рекурсия. Сначала добавим выведение:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

Здесь мы выводим строку (`S`) и остаток (`R`) кортежа. Что делать с выведенной строкой? Нужно добавить после неё разделитель из параметра типа `U`:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

С таким типом мы можем добавить разделитель к первому элементу кортежа. Но это нужно делать до конца кортежа, поэтому продолжаем соединять остаток:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

Однако не хватает случая, когда элементов больше нет. Тогда возвращаем пустую строку, чтобы ничего не испортить в результате:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Похоже на рабочее решение, но есть ошибки компиляции. Сначала исправим их. Первая ошибка — «Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'». Та же ошибка относится к параметру типа `U`. Её можно исправить, добавив ограничения:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Эти ограничения проверяют, что входные параметры типа такие, как мы ожидаем. Теперь нужно сказать компилятору, что выводимые типы тоже строки. Поэтому добавляем такую же конструкцию в блок с выведением:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Почти готово, но всё ещё нет... Наше решение добавляет в конце лишний дефис. Например, если передать яблоко, получим:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

Как его убрать? Вместо того чтобы просто ставить разделитель, проверим, остались ли ещё строки:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

Для этого смотрим на `length` кортежа `R`, именно в нём хранится остаток. Если остаток пуст, обрабатывать больше нечего и разделитель не нужен:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

Во всех остальных случаях ставим разделитель:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
