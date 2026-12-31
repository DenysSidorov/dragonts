---
id: 9
title: Deep Readonly
lang: fr
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## Défi

Implémentez un générique `DeepReadonly<T>` qui met en readonly toutes les propriétés d’un objet et, récursivement, celles de ses sous-objets.

Vous pouvez supposer que ce défi ne concerne que les objets. Les tableaux, fonctions, classes, etc. n’ont pas à être pris en compte. Vous pouvez néanmoins vous mettre au défi en couvrant autant de cas que possible.

Par exemple :

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## Solution

Dans ce défi, nous devons créer le même type [`Readonly<T>`](./easy-readonly.md). La seule différence est qu’il doit être récursif.

Commençons par le classique et implémentons le type [`Readonly<T>`](./easy-readonly.md) habituel :

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

Mais, comme vous le savez déjà, ce type ne met pas tout en lecture seule, seulement les champs du premier niveau. En effet, quand `T[P]` n’est pas un type primitif mais un objet, il est passé tel quel, sans que ses propriétés soient mises en lecture seule.

Il faut donc remplacer `T[P]` par un usage récursif de `DeepReadonly<T>`. N’oubliez toutefois pas le cas de base quand vous utilisez la récursion.

L’algorithme est simple. Si `T[P]` est un objet, nous descendons d’un niveau avec `DeepReadonly` ; sinon, nous renvoyons `T[P]` :

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## Références

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
