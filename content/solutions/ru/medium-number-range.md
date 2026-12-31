---
id: 8640
title: Number Range
lang: ru
level: medium
tags: union number
origin: ghaiklor
---

## Проблема

Иногда нужно ограничить диапазон чисел... Например.

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## Решение

Я люблю задачи на арифметику и одновременно ненавижу их. Они сложные и построены на обходных путях. За сложность люблю, а за обходные пути ненавижу.

В общем, начнём с чисел. Нам нужно объединение конкретных чисел. Чтобы его получить, можно использовать типы поиска. Например, взяв кортеж с диапазоном 0-5 и тип поиска с типом `number`, получим объединение:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

Значит, задачу можно решить, если у нас есть кортеж с нужными числами. Как его создать?

Начнём с создания кортежа определённой длины. Назовём тип, который его создаёт, `Tuple`. У него будет один параметр типа `L`, которым мы задаём длину кортежа:

```typescript
type Tuple<L extends number> = any;
```

Например, мы хотим создать кортеж длины 2. Тогда параметр типа `L` равен 2. С чем его сравнивать?

У кортежа можно с помощью типов поиска получить свойство `length`. Оно вернёт длину кортежа в виде числа. И если длина кортежа равна параметру типа `L`, кортеж готов:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

Добавим в определение параметр типа `A` (накопитель), по умолчанию пустой, чтобы исправить ошибку компиляции о том, что `A` не определён:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

Когда длина накопителя 0, а нужна 2, условие не выполняется. Тогда рекурсивно вызываем себя, добавляя элемент в накопитель, пока его длина не совпадёт с нужной:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

Как только накопитель достигнет нужной длины, условие выполнится, и мы можем его вернуть:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

Пользоваться типом просто. Например, передав 5 как длину кортежа, получаем 5 never:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

У нас есть тип, который создаёт кортеж нужной длины, заполненный типом `never`. Вернёмся к задаче.

Есть нижний (L) и верхний (H) параметры, которые задают минимум и максимум диапазона:

```typescript
type NumberRange<L, H> = any;
```

Кортеж длины `L`, заполненный `never`, даёт нам диапазон 0-L, который по умолчанию помещаем в другой накопитель `A`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

Мы на позиции `L`, и теперь нужно заполнять кортеж настоящими числами, которые потом пойдут в объединение. Значения в кортеже совпадают с их индексами, поэтому значением может быть просто свойство `length`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

До `L` у нас стоят `never`, а начиная с `L` — настоящие числа. Это нужно рекурсивно повторять, пока не дойдём до позиции `H`. Поэтому проверяем, равна ли длина накопителя `H`, и если нет — рекурсия:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

Теперь у нас есть кортеж с типами `never` до позиции `L` и настоящими числами до позиции `H`. Осталось вернуть построенный накопитель, когда его длина совпадёт с `H`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

Но в накопитель не попадает последний элемент. Поэтому добавим в кортеж ещё и значение `length`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Нужный кортеж готов. В нём тип `never` на участке от `0` до `L` и числа от `L` до `H`. В объединении тип `never` игнорируется, так что он нам не мешает. Осталось применить тип поиска с типом `number` и получить объединение:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Полное решение вместе с типом `Tuple`:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Знаю, сразу всё это понять трудно. Не торопитесь, перечитайте несколько раз, проследите за кодом, и всё станет ясно.

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
