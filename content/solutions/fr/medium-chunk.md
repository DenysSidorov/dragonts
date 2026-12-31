---
id: 4499
title: Chunk
lang: fr
level: medium
tags: tuple
origin: ghaiklor
---

## Défi

Connaissez-vous `lodash` ? `Chunk` est l’une de ses fonctions très utiles ; implémentons-la. `Chunk<T, N>` accepte deux paramètres de type obligatoires : `T` doit être un `tuple` et `N` doit être un `entier >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## Solution

Ce défi a été un os dur à ronger. Mais j’ai fini par trouver une solution facile à comprendre, à mon humble avis. Commençons par un type initial qui déclare le contrat :

```typescript
type Chunk<T, N> = any;
```

Comme il faut accumuler des morceaux du tuple, il semble raisonnable d’avoir un paramètre de type facultatif `A` qui accumule le morceau de taille `N`. Par défaut, le paramètre de type `A` est un tuple vide :

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

Avec un accumulateur vide pour le morceau temporaire, nous pouvons commencer à diviser `T` en parties : le premier élément du tuple et le reste :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

Avec les parties du tuple `T`, nous pouvons vérifier si notre accumulateur a la taille requise. Pour cela, nous consultons la propriété `length` de son type. Cela fonctionne, car une contrainte générique sur le paramètre de type `A` indique que c’est un tuple.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

Si l’accumulateur est vide ou ne contient pas assez d’éléments, il faut continuer à découper `T` jusqu’à atteindre la taille requise. Pour cela, nous rappelons récursivement le type `Chunk` avec un nouvel accumulateur, où nous plaçons le précédent, `A`, et l’élément `H` de `T` :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

L’appel récursif continue jusqu’à ce que l’accumulateur atteigne la taille `N`. C’est exactement le moment où l’accumulateur `A` contient tous les éléments et a la bonne taille. C’est notre premier morceau, à placer dans le résultat. Nous renvoyons donc un nouveau tuple contenant l’accumulateur :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

Ce faisant, nous ignorons le reste du tuple `T`. Il faut donc ajouter à notre résultat `[A]` un autre appel récursif qui vide l’accumulateur et recommence le même processus :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

Cette magie récursive continue jusqu’à ce qu’il n’y ait plus d’éléments dans le tuple `T`. Dans ce cas, nous renvoyons simplement ce qui reste dans l’accumulateur. En effet, sa taille peut être inférieure à `N`, et ne pas le renvoyer reviendrait à perdre des éléments.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Il y a un autre cas où nous perdons l’élément `H` : quand l’accumulateur a la taille requise mais que nous ignorons le `H` inféré. Nos morceaux perdent alors des éléments, ce qui ne va pas. Pour corriger cela, il ne faut pas oublier l’élément `H` quand l’accumulateur est de taille `N` :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

La solution règle certains cas, c’est très bien. Mais l’appel récursif au type `Chunk` renvoie des tuples dans des tuples dans des tuples (à cause de la récursion). Pour l’éviter, ajoutons l’opérateur de décomposition à `Chunk<[H, ...T], N>` :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Tous les tests passent ! Hourra... sauf le cas limite du tuple vide. Nous pouvons ajouter un type conditionnel pour le vérifier. Si l’accumulateur est vide dans le cas de base, nous renvoyons un tuple vide. Sinon, nous renvoyons l’accumulateur, comme avant :

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

C’est tout ce qu’il faut pour implémenter dans le système de types la fonction `.chunk()` de lodash !

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
