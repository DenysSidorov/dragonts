---
id: 5140
title: Trunc
lang: ru
level: medium
tags: template-literal
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию ```Math.trunc```, которая принимает строку или число и возвращает целую часть числа, отбрасывая дробные цифры.

Например:

```typescript
type A = Trunc<12.34> // 12
```

## Решение

Получить часть числа до точки легко, если само число — строка. Тогда достаточно разделить строку по точке и взять первую часть.

Благодаря шаблонным литеральным типам в TypeScript это просто. Сначала возьмём исходный тип, который нужно реализовать:

```typescript
type Trunc<T> = any;
```

У нас один параметр типа, который принимает само число. Как уже сказано, первую часть легко получить, разделив строку, поэтому число нужно превратить в строку:

```typescript
type Trunc<T> = `${T}`;
```

Получаем ошибку «Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined». Чтобы её исправить, добавим к параметру типа `T` ограничение: на входе только числа и строки:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

Теперь наше число представлено строкой. Дальше условным типом можно проверить, есть ли в строке точка. Если есть, выводим её части:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

С этой проверкой мы различаем случаи, когда точка есть и когда её нет.

Когда точка есть, часть перед ней попадает в параметр типа `R`, и её можно вернуть, игнорируя часть после точки:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

А что вернуть, если точки в строке нет? Значит, отбрасывать нечего, и мы возвращаем входной тип без изменений:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

Так мы проходим все тесты на момент написания решения!

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
