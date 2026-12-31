---
id: 4499
title: Chunk
lang: ru
level: medium
tags: tuple
origin: ghaiklor
---

## Проблема

Знаете `lodash`? `Chunk` — очень полезная функция из него, давайте её реализуем. `Chunk<T, N>` принимает два обязательных параметра типа: `T` должен быть `кортежем`, а `N` — `целым числом >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## Решение

Эта задача оказалась крепким орешком. Но в итоге я пришёл к решению, которое, на мой взгляд, легко понять. Начнём с исходного типа, который объявляет контракт:

```typescript
type Chunk<T, N> = any;
```

Нам нужно накапливать куски кортежа, поэтому логично завести необязательный параметр типа `A`, который накапливает кусок размера `N`. По умолчанию параметр типа `A` — пустой кортеж:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

С пустым накопителем для временного куска можно начать делить `T` на части: первый элемент кортежа и остаток:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

Имея части кортежа `T`, можно проверить, достиг ли накопитель нужного размера. Для этого смотрим на свойство `length` его типа. Это работает, потому что ограничение на параметр типа `A` говорит, что это кортеж.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

Если накопитель пуст или в нём недостаточно элементов, нужно продолжать нарезать `T`, пока он не достигнет нужного размера. Для этого рекурсивно вызываем тип `Chunk` с новым накопителем, куда кладём предыдущий `A` и элемент `H` из `T`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

Рекурсивный вызов продолжается, пока размер накопителя не станет равен `N`. Именно тогда накопитель `A` содержит все элементы и имеет нужный размер. Это наш первый кусок, его нужно сохранить в результате. Поэтому возвращаем новый кортеж с накопителем внутри:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

При этом мы игнорируем остаток кортежа `T`. Поэтому к результату `[A]` нужно добавить ещё один рекурсивный вызов, который очистит накопитель и начнёт тот же процесс заново:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

Эта рекурсивная магия продолжается, пока в кортеже `T` не закончатся элементы. Тогда просто возвращаем то, что осталось в накопителе. Дело в том, что его размер может быть меньше `N`, и если его не вернуть, мы потеряем элементы.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Есть и другой случай, когда теряется элемент `H`: накопитель уже нужного размера, но выведенный `H` мы игнорируем. Наши куски теряют элементы, и так не годится. Чтобы это исправить, нельзя забывать об элементе `H`, когда размер накопителя равен `N`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Решение справляется с некоторыми случаями, и это отлично. Но рекурсивный вызов типа `Chunk` возвращает кортежи в кортежах в кортежах (из-за рекурсии). Чтобы этого избежать, добавим оператор расширения (spread) к `Chunk<[H, ...T], N>`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Все тесты пройдены! Ура... кроме граничного случая с пустым кортежем. Для него можно добавить проверку условным типом. Если в базовом случае накопитель оказался пустым, возвращаем пустой кортеж. Иначе, как и раньше, возвращаем сам накопитель:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

Это всё, что нужно, чтобы реализовать функцию `.chunk()` из lodash в системе типов!

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
