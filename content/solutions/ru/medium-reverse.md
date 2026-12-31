---
id: 3192
title: Reverse
lang: ru
level: medium
tags: tuple
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию ```Array.reverse```

Например:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## Решение

Перевернуть кортеж проще, чем кажется. Нужно взять последний элемент кортежа и поставить его первым в другом кортеже. Повторяя эту операцию рекурсивно, в конце получаем перевёрнутый кортеж.

Начнём с исходного типа, который потом заполним реализацией:

```typescript
type Reverse<T> = any;
```

Как уже говорилось, нужно получить последний элемент кортежа и остаток. Для этого используем выведение в условных типах:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

Обратите внимание на оператор расширения в первой части кортежа. Этой конструкцией мы говорим: «TypeScript, дай нам весь кортеж без последнего элемента, а последний элемент присвой параметру типа `T`». Получив последний элемент, можно создать новый кортеж и положить в него `T`:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

Так последний элемент становится первым. Но ту же операцию нужно применить и к остальным элементам. Это легко сделать, снова рекурсивно вызвав `Reverse`:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

Но вызов `Reverse` даёт кортеж внутри кортежа, и чем больше вызовов, тем глубже вложенность. Это не то, что нам нужно: кортеж должен быть плоским. Его можно развернуть, применив оператор расширения к результату типа `Reverse`:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

А если параметр типа `T` не соответствует шаблону с головой и хвостом? Тогда возвращаем пустой кортеж, чтобы не сломать расширение:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
