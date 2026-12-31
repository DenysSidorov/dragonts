---
id: 3057
title: Push
lang: fr
level: easy
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version générique de ```Array.push```

Par exemple :

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## Solution

Voilà un défi facile. Pour implémenter un type qui ajoute un élément à un tableau, il faut faire deux choses : obtenir tous les éléments du tableau, puis leur ajouter un élément supplémentaire.

Pour obtenir tous les éléments d’un tableau, nous pouvons utiliser les types tuple variadiques. Renvoyons donc un tableau avec les mêmes éléments que le type d’entrée `T` :

```typescript
type Push<T, U> = [...T];
```

Nous obtenons l’erreur de compilation « A rest element type must be an array type ». Elle signifie que l’on ne peut pas utiliser un type tuple variadique avec autre chose qu’un tableau. Ajoutons une contrainte générique pour montrer que nous ne travaillons qu’avec des tableaux :

```typescript
type Push<T extends unknown[], U> = [...T];
```

Nous avons maintenant une copie du tableau reçu dans le paramètre de type `T`. Il ne reste plus qu’à ajouter un élément de `U` :

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

Nous avons ainsi implémenté l’opération push dans le système de types.

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
