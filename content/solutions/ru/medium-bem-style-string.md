---
id: 3326
title: BEM Style String
lang: ru
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## Проблема

Методология «Блок, Элемент, Модификатор» (БЭМ) — популярное соглашение об именовании классов в CSS.

Например, компонент-блок записывается как `btn`, элемент, зависящий от блока, — как `btn__price`, а модификатор, меняющий стиль блока, — как `btn--big` или `btn__price--warning`.

Реализуйте `BEM<B, E, M>`, который строит объединение строк из этих трёх параметров, где `B` — строковый литерал, а `E` и `M` — массивы строк (могут быть пустыми).

## Решение

В этой задаче нужно составить строку по определённым правилам. Правил три: блок, элемент и модификатор. Чтобы решение было проще, предлагаю разбить их на три отдельных типа.

Начнём с первого — Block:

```typescript
type Block<B extends string> = any;
```

Он довольно простой: нужно лишь вернуть шаблонный литеральный тип с входным параметром типа:

```typescript
type Block<B extends string> = `${B}`;
```

Следующий — Element. Это уже не просто шаблонный литеральный тип, как Block, потому что массив элементов может быть пустым. Значит, нужно проверить, что массив не пуст, и если так, построить строку. Мы знаем, что обращение `T[number]` к пустому массиву даёт тип `never`, поэтому проверить это можно условным типом:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

Если массив элементов пуст, просто возвращаем пустой литеральный тип (строка с префиксом `__` не нужна):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

Когда мы знаем, что массив не пуст, нужно добавить префикс `__` и соединить элементы в шаблонном литеральном типе:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

Ту же логику применим к последнему — Modifier. Если массив модификаторов пуст, возвращаем пустой литеральный тип. Иначе возвращаем префикс с объединением модификаторов:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

Осталось соединить эти 3 типа в исходном типе:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

Полное решение со всеми 4 типами выглядит так:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
