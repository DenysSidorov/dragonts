---
id: 43
title: Exclude
lang: fr
level: easy
tags: built-in
origin: ghaiklor
---

## Défi

Implémentez le type intégré `Exclude<T, U>`

> Exclure de `T` les types assignables à `U`

Par exemple :

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## Solution

Le détail important ici est de savoir que les types conditionnels de TypeScript sont [distributifs](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

Ainsi, quand vous écrivez la construction `T extends U`, où `T` est une union, TypeScript parcourt en réalité l’union `T` et applique la condition à chaque élément.

La solution est donc assez directe. Nous vérifions si `T` peut être assigné à `U` et, si c’est le cas, nous l’ignorons :

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## Références

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
