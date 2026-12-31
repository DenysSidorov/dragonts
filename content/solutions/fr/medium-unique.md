---
id: 5360
title: Unique
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version typée de Lodash.uniq : Unique<T> prend un tableau T et renvoie le tableau T sans valeurs répétées.

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## Solution

Dans ce défi, il faut implémenter dans le système de types la fonction `.uniq()` de lodash. Notre type doit accepter un seul paramètre de type : un tuple d’éléments. Il faut en retirer les doublons et ne laisser qu’un ensemble d’éléments uniques.

Commençons par le type initial :

```typescript
type Unique<T> = any;
```

Pour vérifier si un élément est unique dans le tuple, il faut d’abord l’obtenir. Pour cela, nous utilisons l’inférence dans les types conditionnels.

Mais nous le ferons dans l’ordre inverse. Remarquez l’ordre des éléments uniques dans le résultat attendu. Avec `[infer H, ...infer T]`, le résultat final ne serait pas dans le bon ordre. Je prends donc le dernier élément du tuple, et le reste va dans la tête :

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

Avec l’élément dans le paramètre de type `T`, que faut-il vérifier ? Si l’élément `T` est présent dans l’autre partie du tuple, sa tête :

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

Avec le type conditionnel `T extends H[number]`, nous pouvons vérifier si le type `T` est présent dans l’union des éléments de `H`. Si oui, `T` est un doublon et il faut l’ignorer. Nous renvoyons donc simplement ce qui reste dans la tête :

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

Mais s’il n’est pas dans la tête, c’est un élément unique ! Dans ce cas, nous incluons `T` dans le tuple :

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

Le dernier cas est celui où le paramètre de type `T` ne correspond pas au tuple. Nous renvoyons alors un tuple vide pour ne pas casser la décomposition dans l’appel récursif :

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

Nous avons ainsi implémenté un type qui renvoie un tuple d’éléments uniques.

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
