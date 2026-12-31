---
id: 4803
title: Trim Right
lang: ru
level: medium
tags: template-literal
origin: ghaiklor
---

## Проблема

Реализуйте `TrimRight<T>`, который принимает точный строковый тип и возвращает новую строку без пробельных символов в конце.

Например:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## Решение

Эта задача такая же, как две другие, [Trim](./medium-trim.md) и [Trim Left](./medium-trimleft.md). Но на этот раз нужно убрать пробельные символы справа.

Как обычно, начнём с пустого типа, который нужно реализовать:

```typescript
type TrimRight<S extends string> = any;
```

Как проверить, что строка заканчивается пробелом? Для этого подойдёт условный тип: возьмём входной строковый литеральный тип и добавим в конец пробел:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

Обратите внимание на `infer T`. Если строка действительно заканчивается пробелом, нужно взять её часть без пробела. Поэтому выводим эту часть строки в параметр типа `T`.

Получив часть строки без пробела справа, можно её вернуть:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

Но так мы решаем задачу только для одного пробела. А если их больше? Чтобы охватить эти случаи, нужно убирать пробелы, пока их не останется. Это легко сделать, рекурсивно вызвав тот же тип:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

Теперь наш тип рекурсивно убирает пробелы один за другим, пока они не закончатся. Тогда условный тип не срабатывает, и мы попадаем в ложную ветку. Пробелов на этом шаге уже нет, поэтому возвращаем входную строку без изменений:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

Я думал, что это и есть решение. Но некоторые тесты не проходят. Причина в том, что мы не обрабатываем символы табуляции и перевода строки. Вынесем их в отдельный тип `Whitespace`, где перечислим нужные символы:

```typescript
type Whitespace = " " | "\n" | "\t";
```

А теперь просто заменим символ в коде этим типом:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

Полное решение с обоими типами:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## Что почитать

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
