---
id: 599
title: Merge
lang: fr
level: medium
tags: object
origin: ghaiklor
---

## Défi

Fusionnez deux types en un nouveau. Les clés du second type remplacent celles du premier.

Par exemple

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## Solution

Ce défi me rappelle le défi [« append to object »](./medium-append-to-object.md). Nous y utilisions l’opérateur d’union pour réunir toutes les propriétés de l’objet et une chaîne.

Nous pouvons utiliser la même astuce ici pour réunir les noms de toutes les propriétés des deux objets. Notre type mappé contient ainsi les propriétés des deux :

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

Avec les noms des propriétés des deux objets, nous pouvons chercher les types de leurs valeurs. Nous commençons par `S`, car il est prioritaire et peut remplacer le type de valeur de `F`. Mais il faut aussi vérifier que la propriété existe dans `S` :

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

Si la propriété n’est pas dans `S`, nous vérifions si elle existe dans `F` et, si oui, nous y prenons le type de la valeur :

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

Nous fusionnons ainsi deux objets en donnant la priorité à `S`.

## Références

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
