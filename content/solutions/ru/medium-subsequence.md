---
id: 8987
title: Subsequence
lang: ru
level: medium
tags: union
origin: ghaiklor
---

## Проблема

Дан массив уникальных элементов. Верните все возможные подпоследовательности.

Подпоследовательность — это последовательность, которую можно получить из массива, удалив некоторые элементы (или ни одного) и не меняя порядок оставшихся.

Например:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## Решение

Эта задача и правда непростая. Решая её, я вспомнил другую, очень похожую, — [Permutation](./medium-permutation.md). Там мы использовали рекурсию с вариативными кортежами, чтобы получать срезы кортежа. Но вернёмся к задаче и решим её шаг за шагом.

Как обычно, начну с пустого типа, который нужно реализовать:

```typescript
type Subsequence<T extends any[]> = any;
```

Задача выглядит довольно большой, поэтому предлагаю сначала разбить её на задачи поменьше. По принципу «разделяй и властвуй» реализовать тип будет проще.

Допустим, есть кортеж с одним элементом. Чтобы вывести его значение, можно использовать условный тип:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

Когда в параметре типа `T` кортеж с одним элементом, этот элемент выводится в параметр типа `I`. Так мы получаем элемент кортежа и можем его вернуть:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

А когда элементов в кортеже нет, можно вернуть пустой кортеж:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

С этим типом мы справляемся с кортежами без элементов и с одним элементом. Но стоит добавить во входной кортеж ещё один элемент, и всё усложняется. Наш условный тип не умеет обрабатывать больше одного элемента, поэтому выведем остаток кортежа в параметр типа `R`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

Теперь входной кортеж разделён на один элемент в параметре типа `I` и остаток в параметре типа `R`.

По условию подпоследовательности нужно возвращать в кортежах. Поэтому обернём возвращаемый тип `I` в кортеж:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

Без рекурсии у нас только одна подпоследовательность, но нужны и подпоследовательности из остатка кортежа. Для этого рекурсивно вызываем тот же тип для остатка, без элемента из `I`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

Осталось добавить другие последовательности в объединение, чтобы получить все варианты:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

Подведём итог по случаям:

- Когда `T` — пустой кортеж, условный тип не срабатывает, и возвращается пустой кортеж.
- Когда `T` — кортеж с одним элементом, условный тип срабатывает. Единственный элемент выводится в параметр типа `I`, а `R` будет пустым кортежем. Рекурсивный вызов типа с пустым кортежем вернёт пустой кортеж, как описано в предыдущем пункте.
- Когда в `T` больше одного элемента, тип делит кортеж на части и рекурсивно передаёт их дальше, пока не дойдёт до двух базовых случаев выше. Результаты собираются в объединение.

Так мы реализовали тип, который получает подпоследовательности кортежа.

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
