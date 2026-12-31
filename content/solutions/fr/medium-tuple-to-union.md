---
id: 10
title: Tuple to Union
lang: fr
level: medium
tags: infer tuple union
origin: ghaiklor
---

## Défi

Implémentez un générique `TupleToUnion<T>` qui convertit les valeurs d’un tuple en une union de ces valeurs.

Par exemple

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## Solution

Il faut prendre tous les éléments d’un tableau et les convertir en union. Heureusement, TypeScript a déjà cela dans son système de types : les [types de recherche](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types).

La construction `T[number]` donne l’union de tous les éléments de `T` :

```ts
type TupleToUnion<T> = T[number];
```

Mais nous obtenons l’erreur « Type ‘number’ cannot be used to index type ‘T’ ». C’est parce qu’aucune contrainte sur `T` n’indique au compilateur que c’est un tableau indexable. Corrigeons cela en ajoutant `extends unknown[]` :

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## Références

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
