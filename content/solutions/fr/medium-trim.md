---
id: 108
title: Trim
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `Trim<T>`, qui prend un type chaîne exact et renvoie une nouvelle chaîne sans les espaces des deux extrémités.

Par exemple

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## Solution

La même tâche que dans [`TrimLeft<T>`](./medium-trimleft.md) (presque). Nous y avons utilisé les [types littéraux de gabarit](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) pour modéliser la chaîne dans le système de types.

Il y a maintenant trois cas : un espace à gauche, un espace à droite, et une chaîne sans espace d’aucun côté.

Commençons par modéliser le cas de l’espace à gauche. En combinant un type littéral de gabarit et un type conditionnel, nous pouvons inférer le reste de la chaîne sans l’espace. Dans ce cas, nous continuons récursivement à retirer les espaces de gauche jusqu’au dernier, puis nous renvoyons la chaîne sans changement :

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

Une fois qu’il n’y a plus d’espaces à gauche, il faut vérifier s’il y en a à droite et faire de même :

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

Nous retirons ainsi les espaces à gauche, puis à droite, jusqu’à ce qu’il n’y en ait plus, et nous renvoyons simplement la chaîne elle-même.

Mais des tests échouent maintenant. C’est parce que nous ne gérons pas les sauts de ligne et les tabulations.

Je ne veux pas répéter l’union, j’ai donc créé un type séparé et remplacé l’espace par ce type :

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## Références

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
