---
id: 27958
title: CheckRepeatedTuple
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez le type `CheckRepeatedChars<T>`, qui indique si le type `T` contient des membres en double

Par exemple :

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## Solution

L’idée de ce défi est de vérifier si le tuple contient des éléments répétés. Il faut en extraire chaque élément et vérifier s’il se répète.

On peut le faire en inférant le premier élément et en vérifiant s’il existe dans le reste du tuple. Nous inférons donc le premier élément, `F`, et regardons s’il étend l’union `Rest[number]`.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

Si le premier élément `F` existe dans `Rest[number]`, il est répété, et nous renvoyons `true`. Sinon, nous rappelons `CheckRepeatedTuple` récursivement avec le reste du tuple, `Rest`, afin de recommencer l’inférence du premier élément du tuple passé.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
