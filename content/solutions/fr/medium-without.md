---
id: 5117
title: Without
lang: fr
level: medium
tags: union array
origin: ghaiklor
---

## Défi

Implémentez la version typée de Lodash.without : Without<T, U> prend un tableau T et un nombre ou un tableau U, et renvoie un tableau sans les éléments de U.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## Solution

Ce défi était vraiment intéressant. Il faut implémenter un type qui retire des éléments d’un tuple. Commençons par le type initial :

```typescript
type Without<T, U> = any;
```

Comme il faut travailler avec des éléments précis du tuple, j’utilise l’inférence pour obtenir un élément et le reste :

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

Avec un élément du tuple, nous pouvons vérifier s’il est du type `U`. Cette vérification permet de décider s’il faut l’ajouter au résultat ou non :

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

S’il étend le type d’entrée `U`, nous n’en avons pas besoin dans le type obtenu. Nous l’ignorons donc et renvoyons un tuple sans lui. Mais comme il faut aussi traiter les autres éléments, nous ne renvoyons pas un tuple vide, mais un tuple avec un nouvel appel récursif à `Without` :

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

Nous ignorons ainsi dans `T` tout ce qui est indiqué dans `U`. Mais quand la vérification dit qu’il ne faut pas ignorer l’élément, nous renvoyons un tuple qui le contient :

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

Il reste un dernier type `never` à traiter. Comme nous travaillons avec des types tuple variadiques et les décomposons, il faut renvoyer un tuple vide au lieu de `never` :

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Notre solution fonctionne quand `U` est un type primitif. Mais dans le défi, `U` peut aussi être un tuple de nombres. Pour le prendre en charge, nous pouvons étendre le type `U` dans `H extends U` avec un type conditionnel qui vérifie ce cas.

Si `U` est un tuple de nombres, nous renvoyons tous ses éléments sous forme d’union, sinon simplement `U` :

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Félicitations ! Nous avons implémenté dans le système de types la méthode `.without()` de lodash.

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
