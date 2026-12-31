---
id: 14
title: First of Array
lang: fr
level: easy
tags: array
origin: ghaiklor
---

## Défi

Implémentez un générique `First<T>` qui prend un tableau `T` et renvoie le type de son premier élément.

Par exemple :

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## Solution

La première idée qui vient est d’utiliser les types de recherche et d’écrire simplement `T[0]` :

```ts
type First<T extends any[]> = T[0];
```

Mais il y a un cas limite à traiter. Si nous passons un tableau vide, `T[0]` ne fonctionnera pas, car il n’y a aucun élément.

Avant d’accéder au premier élément du tableau, il faut donc vérifier si celui-ci est vide. Pour cela, nous pouvons utiliser les [types conditionnels](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) de TypeScript.

L’idée est assez simple. Si le type peut être assigné au type de la condition, on prend la branche « true », sinon la branche « false ».

Nous vérifions donc si le tableau est vide : si oui, nous ne renvoyons rien ; sinon, nous renvoyons son premier élément :

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## Références

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
