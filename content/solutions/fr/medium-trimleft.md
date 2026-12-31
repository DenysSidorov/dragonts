---
id: 106
title: Trim Left
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `TrimLeft<T>`, qui prend un type chaîne exact et renvoie une nouvelle chaîne sans les espaces de début.

Par exemple

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## Solution

Pour travailler avec des chaînes de gabarit dans les types, il faut utiliser les [types littéraux de gabarit](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types). Ils permettent de modéliser les chaînes dans le système de types.

Il y a deux cas ici : la chaîne avec un espace à gauche et la chaîne sans espace. S’il y a un espace, il faut inférer l’autre partie de la chaîne et vérifier de nouveau si elle commence par un espace. Sinon, nous renvoyons la partie inférée sans changement.

Écrivons un type conditionnel afin d’utiliser l’inférence de types et de la combiner avec un type littéral de gabarit :

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

Il se trouve que ce n’est pas la solution. Certains tests ne passent pas, car nous ne gérons pas les sauts de ligne et les tabulations. Corrigeons cela en remplaçant l’espace par une union des trois :

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
