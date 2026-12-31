---
id: 459
title: Flatten
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Dans ce défi, vous devez écrire un type qui prend un tableau et produit le type du tableau aplati.

Par exemple :

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## Solution

Le cas de base de ce défi est un tableau vide. Quand nous recevons un tableau vide, nous renvoyons un tableau vide ; il est déjà aplati de toute façon. Sinon, `T` lui-même :

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

Mais si `T` n’est pas un tableau vide, nous avons soit un tableau avec des éléments, soit l’élément lui-même. Que faire quand c’est un tableau avec des éléments ? Il faut en inférer un élément et la queue. Pour l’instant, contentons-nous de renvoyer ce qui est inféré :

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

Au passage, remarquez le cas où ce n’est pas un tableau avec des éléments. Cela signifie que ce n’est pas un tableau du tout : nous le traitons comme l’élément lui-même et le renvoyons enveloppé dans un tuple.

Connaissant la tête et la queue du tableau, nous pouvons rappeler `Flatten` récursivement en lui passant ces éléments inférés. Nous aplatissons ainsi l’élément jusqu’à ce qu’il ne soit plus un tableau, puis renvoyons l’élément lui-même, `[T]` :

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
