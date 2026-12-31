---
id: 2688
title: StartsWith
lang: ru
level: medium
tags: template-literal
origin: ghaiklor
---

## Проблема

Реализуйте `StartsWith<T, U>`, который принимает два точных строковых типа и возвращает, начинается ли `T` с `U`

Например

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## Решение

Если знать о шаблонных литеральных типах в TypeScript, решение становится очевидным. Начнём с исходного типа, в котором стоит `any`:

```typescript
type StartsWith<T, U> = any;
```

Нужно проверить, начинается ли входной параметр типа `T` со строкового литерала из `U`. Поступлю проще и сначала проверю условным типом, что `T` — это `U`:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

Если входной параметр типа `T` совпадает с параметром типа `U`, попадаем в истинную ветку условного типа. Но нам не нужно, чтобы они были равны, нужно проверить, начинается ли строка с `U`. Иначе говоря, нам неважно, есть ли что-то после `U` в литеральном типе. Поэтому поставим туда тип `any`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

Если тип `T` соответствует шаблону строки, которая начинается с `U`, возвращаем литеральный тип `true`. Иначе возвращаем `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

Все тесты проходят, но остаётся ошибка компиляции: «Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.». Дело в том, что мы не добавили ограничение, показывающее, что `U` — строка. Добавим его:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
