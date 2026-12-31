---
id: 4260
title: AllCombinations
lang: ru
level: medium
tags: union
origin: ghaiklor
---

## Проблема

Реализуйте тип ```AllCombinations<S>```, который возвращает все комбинации строк, использующие каждый символ из ```S``` не более одного раза.

Например:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## Решение

На эту задачу у меня ушло время, и понадобились подсказки. Местами она довольно сложная. Постараюсь объяснить как можно постепеннее, но не обещаю, что всё получится понятно, извините. Обсуждайте в комментариях и предлагайте свои объяснения и решения, спасибо!

Нам нужно строить комбинации букв. Первое, что приходит в голову, — взять объединение символов, чтобы перебирать их в сопоставляющих типах. Как получить объединение символов из строки, можно подсмотреть в другом решении: [StringToUnion](./medium-string-to-union.md). Подробно останавливаться не буду. Если что-то непонятно, загляните в решение [StringToUnion](./medium-string-to-union.md).

Вот тип, который получает объединение символов из строки:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

В двух словах: мы делим строку на первый символ и остаток. Первый символ становится элементом объединения, а остаток рекурсивно идёт в тот же тип. Так получается объединение символов, именно то, что нужно.

С объединением символов перебирать их будет проще. Начнём с пустого типа, который нужно реализовать:

```typescript
type AllCombinations<S> = any;
```

Здесь параметр типа `S` содержит строку, с которой мы работаем. Добавим ещё один параметр типа для объединения символов и назовём его `U`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

Теперь, когда наш тип вызывают со строкой в `S`, в параметре типа `U` окажется объединение символов `S`. Посмотрим на это в действии:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

Чтобы составить комбинацию, нужно взять один символ из объединения и добавить к нему остальные комбинации. И так, пока символы не закончатся. Поэтому начнём с условного типа, который проверяет, пусто ли объединение. Помните, что тип `StringToUnion` возвращает `never`, когда символов нет? Значит, здесь мы проверяем именно тип `never`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

Если объединение пусто, символов не осталось, и можно вернуть пустую строку:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

Иначе нужно взять символ из объединения и остальные символы. Это легко сделать с помощью сопоставляющих типов. Но чтобы не перегружать вас, пока добавим сопоставляющий тип, который просто возвращает символ:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

С этим типом получаем объект, ключи и значения которого — символы строки. Например:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

Компилятор жалуется: «Type 'U' is not assignable to type 'string | number | symbol'». Это исправит ограничение на параметр типа `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Теперь, когда для каждого символа есть своё свойство, можно заменять одиночный символ комбинациями. Вместо `C` в качестве значения нужна строка, которая начинается с `C` и продолжается другими комбинациями:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

Но при рекурсивном вызове типа `AllCombinations` я подставил в параметры два типа `never`. Подумаем, что нужно поставить вместо них.

Первый параметр типа, `S`, — это входная строка, и на этом шаге он нам не важен, ведь у нас уже есть объединение её символов. Второй параметр типа — символы, с которыми нужно работать. Один из них уже на месте (`C`), поэтому передаём остальные без него. Исключаем `C` из объединения:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

Поскольку `U` — объединение, нужно позаботиться, чтобы условный тип не распределялся по нему при сравнении с типом `never`. Для этого берём их в квадратные скобки. Иначе проверка на `never` не сработает. Подробнее об этом можно прочитать в другом решении: [IsNever](./medium-isnever.md).

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

Теперь у нас есть комбинации символов в виде объекта. Чтобы превратить их обратно в объединение, можно обратиться к объекту по индексу и получить всё, что лежит под ключами из `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

Так мы получаем не объект с ключами и значениями, а объединение всех его значений, то есть наши комбинации.

Последний кусочек головоломки — пустая строка, добавленная к объединению:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

Полное решение с обоими типами:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
