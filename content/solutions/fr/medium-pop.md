---
id: 16
title: Pop
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

> TypeScript 4.0 est recommandé pour ce défi

Implémentez un générique `Pop<T>` qui prend un tableau `T` et renvoie un tableau sans son dernier élément.

Par exemple

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**Bonus** : de la même façon, pouvez-vous implémenter aussi `Shift`, `Push` et `Unshift` ?

## Solution

Il faut diviser le tableau en deux parties : tout ce qui va de la tête jusqu’au dernier élément, et le dernier élément lui-même. Nous pouvons ensuite nous débarrasser du dernier élément et renvoyer l’autre partie.

Pour cela, nous pouvons utiliser les [types tuple variadiques](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types). Combinés à l’[inférence de types dans les types conditionnels](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types), ils permettent d’inférer les parties voulues :

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

Si `T` est assignable à un type de tableau que l’on peut diviser en deux parties, nous renvoyons tout sauf le dernier élément, sinon `never`.

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
