---
id: 3060
title: Unshift
lang: fr
level: easy
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```Array.unshift```

Par exemple :

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## Solution

Celui-ci a beaucoup en commun avec le [défi Push](./easy-push.md). Nous y utilisions les types tuple variadiques pour obtenir tous les éléments d’un tableau.

Ici, nous faisons à peu près la même chose, mais dans un autre ordre. Prenons d’abord tous les éléments du tableau reçu :

```typescript
type Unshift<T, U> = [...T];
```

Avec cet extrait, nous obtenons l’erreur de compilation « A rest element type must be an array type ». Corrigeons-la en ajoutant une contrainte au paramètre de type :

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

Nous avons maintenant le même tableau que celui reçu. Il suffit d’ajouter un élément au début du tuple. Faisons-le :

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

Nous avons ainsi créé une fonction « unshift » dans le système de types !

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
