---
id: 645
title: Diff
lang: fr
level: medium
tags: object
origin: ghaiklor
---

## Défi

Obtenez un `Object` qui est la différence entre `O` et `O1`

## Solution

Ce défi demande de manipuler des objets. Il y a donc de fortes chances que les types mappés viennent à la rescousse.

Commençons par un type mappé qui parcourt l’union des propriétés des deux objets. Après tout, avant de calculer la différence, il faut réunir toutes les propriétés des deux.

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

En parcourant les propriétés, il faut vérifier si la propriété existe dans `O` ou dans `O1`. Nous ajoutons donc un type conditionnel pour savoir d’où prendre le type de la valeur.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

Parfait ! Nous avons un objet qui est l’union de toutes les propriétés des deux objets. Il reste à filtrer celles qui existent dans les deux.

Comment obtenir toutes les propriétés présentes dans les deux objets ? Avec les types intersection ! Nous prenons le type intersection et l’excluons de notre type mappé `P`.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
