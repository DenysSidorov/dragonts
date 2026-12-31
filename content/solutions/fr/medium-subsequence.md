---
id: 8987
title: Subsequence
lang: fr
level: medium
tags: union
origin: ghaiklor
---

## Défi

À partir d’un tableau d’éléments uniques, renvoyez toutes les sous-suites possibles.

Une sous-suite est une suite que l’on peut obtenir à partir d’un tableau en supprimant certains éléments, ou aucun, sans changer l’ordre des éléments restants.

Par exemple :

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## Solution

Celui-ci était vraiment difficile. En le résolvant, je me suis souvenu d’un autre défi assez semblable, [Permutation](./medium-permutation.md). Nous y utilisions la récursion avec les types tuple variadiques pour découper un tuple. Mais restons sur ce défi et résolvons-le pas à pas.

Comme d’habitude, commençons par le type vide à implémenter :

```typescript
type Subsequence<T extends any[]> = any;
```

Le défi paraît assez gros, je propose donc de le diviser d’abord en tâches plus petites. Avec la méthode « diviser pour régner », le type sera plus facile à implémenter.

Supposons un tuple contenant un seul élément. Pour inférer sa valeur, nous pouvons utiliser un type conditionnel :

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

Quand le paramètre de type `T` contient un tuple à un seul élément, celui-ci est inféré dans le paramètre de type `I`. Nous obtenons ainsi l’élément du tuple et pouvons le renvoyer :

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

Et quand le tuple ne contient aucun élément, nous pouvons renvoyer un tuple vide :

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

Avec ce type, nous gérons les tuples vides ou à un seul élément. Mais dès qu’on ajoute un autre élément au tuple d’entrée, cela se complique. Notre type conditionnel ne gère pas plus d’un élément ; inférons donc le reste du tuple dans le paramètre de type `R` :

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

À ce stade, nous avons divisé le tuple d’entrée en un seul élément, dans le paramètre de type `I`, et le reste, dans le paramètre de type `R`.

Selon l’énoncé, il faut renvoyer les sous-suites sous forme de tuples. Enveloppons donc le type renvoyé `I` dans un tuple :

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

Sans récursion, nous avons une seule sous-suite, mais il faut aussi inclure celles du reste du tuple. Pour cela, nous appelons le même type récursivement avec le reste, sans l’élément de `I` :

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

Il reste à ajouter les autres suites à l’union, afin d’obtenir toutes les possibilités :

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

Résumons les différents cas :

- Quand `T` est un tuple vide, notre type conditionnel n’est pas satisfait et un tuple vide est renvoyé.
- Quand `T` est un tuple à un seul élément, notre type conditionnel est satisfait. L’unique élément est inféré dans le paramètre de type `I`, tandis que `R` est un tuple vide. Appeler le type récursivement avec le tuple vide renvoie un tuple vide, comme expliqué au point précédent.
- Quand `T` a plus d’un élément, le type divise le tuple en sous-tuples et les passe récursivement jusqu’aux deux cas de base ci-dessus. Les résultats sont réunis dans une union.

Nous avons ainsi implémenté un type qui donne les sous-suites d’un tuple.

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
