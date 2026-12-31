---
id: 1097
title: IsUnion
lang: fr
level: medium
tags: union
origin: ghaiklor
---

## Défi

Implémentez un type `IsUnion` qui prend un type `T` et indique si `T` se résout en un type union.

Par exemple :

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## Solution

Quand je vois des défis comme celui-ci, je suis toujours frustré. Il n’existe pas de solution générale pour implémenter un tel type, ni de type intégré ou intrinsèque utilisable.

Il faut donc être créatif et utiliser ce dont on dispose. Commençons par réfléchir aux unions et à ce qu’elles représentent.

Quand vous indiquez un type simple, par exemple `string`, il ne sera jamais autre chose que `string`. Mais quand vous indiquez une union, par exemple `string | number`, vous obtenez un ensemble de valeurs possibles de `string` et de `number`.

Les types simples ne représentent pas un ensemble d’alternatives, contrairement aux unions. Une itération distributive n’a pas de sens sur les types simples, mais elle en a sur les unions.

Et voilà la différence clé qui permet de détecter si le type est une union. Itérer distributivement sur un type `T` qui n’est pas une union ne change rien. Mais cela change beaucoup si c’en est une.

TypeScript possède une merveilleuse fonctionnalité : les types conditionnels distributifs. Quand vous écrivez la construction `T extends string ? true : false`, où `T` est une union, la condition est appliquée de façon distributive. En gros, c’est comme un type conditionnel différent pour chaque élément de l’union.

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

Voyez-vous où je veux en venir ? Si le type `T` est une union, les types conditionnels distributifs permettent de la diviser et de la comparer au type d’entrée `T`. S’ils sont identiques, ce n’est pas une union. Mais si c’en est une, ils ne le seront pas, car `string` n’étend pas `string | number` et `number` n’étend pas `string | number`.

Passons à l’implémentation ! D’abord, nous faisons une copie du type d’entrée `T`, afin de conserver le type `T` sans modification. Nous les comparerons plus tard.

```typescript
type IsUnion<T, C = T> = never;
```

En appliquant le type conditionnel, nous obtenons la sémantique distributive. Dans la branche « true » du type conditionnel, nous aurons chaque élément de l’union.

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

Voici la partie la plus importante : comparer l’élément au type d’entrée d’origine `T`. Si ces types sont identiques, aucune itération distributive n’a eu lieu : ce n’est pas une union, donc `false`. Sinon, l’itération a eu lieu et nous comparons un seul élément de l’union à l’union elle-même : c’est une union, donc `true`.

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

Terminé ! Pour clarifier, voici ce que contiennent `[C]` et `[T]` dans la branche « true » du type conditionnel distributif.

Quand nous passons autre chose qu’une union, par exemple `string`, ils contiennent les mêmes types. Ce n’est donc pas une union, et nous renvoyons `false`.

```typescript
[T] = [string][C] = [string];
```

Mais si nous passons une union, par exemple `string | number`, ils contiennent des types différents. Notre copie `C` contient un tuple avec une union à l’intérieur, tandis que `T` contient une union de tuples, grâce aux types conditionnels distributifs : c’est donc une union.

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## Références

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)
