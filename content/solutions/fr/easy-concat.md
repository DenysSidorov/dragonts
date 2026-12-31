---
id: 533
title: Concat
lang: fr
level: easy
tags: array
origin: ghaiklor
---

## Défi

Implémentez la fonction JavaScript `Array.concat` dans le système de types. Le type prend deux arguments. Le résultat doit être un nouveau tableau contenant les entrées dans l’ordre, de gauche à droite

Par exemple :

```ts
type Result = Concat<[1], [2]> // expected to be [1, 2]
```

## Solution

Quand on travaille avec des tableaux en TypeScript, les types tuple variadiques viennent souvent à la rescousse. Ils permettent une décomposition (spread) générique. Je vais essayer de vous expliquer.

Voici l’implémentation de la concaténation de deux tableaux en JavaScript :

```js
function concat(arr1, arr2) {
  return [...arr1, ...arr2];
}
```

Nous pouvons utiliser l’opérateur de décomposition : prendre tout ce qui se trouve dans `arr1` et le coller dans un autre tableau. On fait de même avec `arr2`. L’idée clé est qu’il parcourt les éléments du tableau ou du tuple et les colle à l’endroit où l’opérateur est utilisé.

Les types tuple variadiques permettent de modéliser le même comportement dans le système de types. Pour concaténer deux tableaux génériques, nous pouvons renvoyer un nouveau tableau où les deux sont précédés de l’opérateur de décomposition :

```ts
type Concat<T, U> = [...T, ...U];
```

Mais nous obtenons l’erreur « A rest element type must be an array type. ». Corrigeons-la en indiquant au compilateur que ces types sont des tableaux :

```ts
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];
```

## Références

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
