---
id: 62
title: Type Lookup
lang: fr
level: medium
tags: union map
origin: ghaiklor
---

## Défi

On peut vouloir rechercher un type dans une union d’après ses attributs.

Dans ce défi, nous voulons obtenir le type correspondant en cherchant d’après le champ commun `type` dans l’union `Cat | Dog`. Autrement dit, dans l’exemple suivant, nous attendons `Dog` pour `LookUp<Dog | Cat, 'dog'>` et `Cat` pour `LookUp<Dog | Cat, 'cat'>`.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## Solution

Au début, je pensais que ce serait une énorme solution avec beaucoup d’explications, mais il n’y a finalement rien d’extraordinaire.

Nous connaissons les [types conditionnels](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) de TypeScript et savons qu’ils permettent de vérifier si un type est assignable à une certaine structure (si je puis dire).

Vérifions donc si `U` est assignable à `{ type: T }` :

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

Au passage, notons que les types conditionnels de TypeScript sont [distributifs](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types). Chaque élément de l’union sera donc comparé à notre condition.

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
