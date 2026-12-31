---
id: 15
title: Last of Array
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

> TypeScript 4.0 est recommandé pour ce défi

Implémentez un générique `Last<T>` qui prend un tableau `T` et renvoie son dernier élément.

Par exemple

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## Solution

Pour obtenir le dernier élément d’un tableau, il faut parcourir tous les éléments depuis la tête jusqu’à trouver le dernier. C’est un indice en faveur des [types tuple variadiques](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) : nous avons un tableau et devons travailler avec ses éléments.

Connaissant les types tuple variadiques, la solution est assez évidente. Il faut prendre n’importe quoi en tête, puis le dernier élément. Combinés à l’[inférence de types dans les types conditionnels](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types), ils permettent d’inférer facilement le dernier élément :

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
