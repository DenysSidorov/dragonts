---
id: 296
title: Permutation
lang: fr
level: medium
tags: union
origin: ghaiklor
---

## Défi

Implémentez un type de permutation qui transforme une union en un tableau contenant les permutations de ses membres.

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## Solution

L’un de mes défis préférés. Il paraît très complexe à première vue, mais il ne l’est pas.

Pour comprendre la solution, je vais vous parler de l’[algorithme « diviser pour régner »](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm). Si vous ne trouvez pas la solution d’une tâche, essayez d’en résoudre une partie. Au lieu de chercher les permutations de tous les éléments, commençons avec 0 ou 1 élément.

Si `T` reçoit `never`, nous renvoyons simplement le tableau vide. Il n’y a pas d’éléments, donc pas de permutations : un tableau vide. Sinon, `T` contient un seul élément et, comme on le sait, la permutation d’un seul élément est cet élément. Modélisons cela avec des types conditionnels :

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

Avec la solution ci-dessus, un test passe déjà : celui qui valide la permutation d’une union à un seul élément. Exactement comme prévu.

Mais comment trouver la permutation de deux éléments ? Toujours avec « diviser pour régner ». Par exemple, nous cherchons `Permutation<‘A’ | ‘B’>` : que faire ? Il faut prendre le premier élément, `A`, et chercher la permutation du reste de l’union, ici `Permutation<‘B’>`. De même pour le second élément, `B` : nous prenons `B` et cherchons `Permutation<‘A’>`. Et cela, nous savons déjà le faire !

Essayons de le visualiser :

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

Quelle que soit la profondeur de la récursion, nous finirons par nous arrêter à son cas de base : celui où il faut trouver la permutation d’un seul élément. Le cas dont la réponse est déjà connue.

Comment modéliser cela dans un système de types ? Les types conditionnels de TypeScript sont distributifs sur les unions. Quand nous écrivons `T extends Some<T>`, où `T` est une union, TypeScript prend en réalité chaque élément de l’union `T` et lui applique la condition. Nous pouvons nous en servir pour parcourir l’union et en tirer chaque élément avec la construction `T extends infer U ? U : never`. Nous pourrons ainsi exclure les éléments de nos appels récursifs.

Connaissant les éléments de l’union et ce qu’il faut exclure de la récursion, nous pouvons implémenter notre « diviser pour régner ». Remplaçons le cas `[T]` par notre algorithme :

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

Nous sommes proches de la solution. En théorie, cela devrait même fonctionner, mais non. Qu’est-ce qui ne va pas ? Nous obtenons `never` au lieu des permutations. Après quelques recherches, j’ai découvert qu’il faut envelopper `T` dans des tableaux :

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

Il reste le plus contre-intuitif, et honnêtement je ne comprends toujours pas ce qui se passe là. Dans notre cas, la construction `T extends infer U` ne fonctionne pas comme je m’y attendais. J’ai été stupéfait de voir qu’il suffit de copier le paramètre de type `T` dans un autre pour résoudre le problème :

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
