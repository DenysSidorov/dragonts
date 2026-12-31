---
id: 949
title: AnyOf
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez dans le système de types une fonction `any` à la Python. Le type prend un tableau et renvoie `true` si l’un de ses éléments est vrai. Si le tableau est vide, renvoyez `false`.

Par exemple :

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## Solution

En voyant ce défi, ma première idée a été d’utiliser les [types conditionnels distributifs](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

La syntaxe `T[number]` donne l’union de tous les éléments du tuple. À partir de cette union, nous parcourons les éléments et obtenons une union de types `false` ou `true`. Si tous les éléments ont donné `false`, nous obtenons le type littéral `false`. Mais il suffit d’un seul élément équivalent à `true` pour faire apparaître le type littéral `true`. Notre union contient alors les types littéraux `false` et `true`, dont le résultat est `boolean`. Comparer ce résultat au type littéral `false` indique s’il y avait un élément `true`.

Mais l’implémentation s’est révélée vraiment tordue. Je ne l’aime pas, voyez vous-même :

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

Je me suis donc demandé si l’on pouvait la rendre plus facile à maintenir. Il se trouve que oui. Souvenons-nous de l’inférence à partir de types tuple combinée aux types tuple variadiques. Nous les avons utilisés pour résoudre le défi [Last](./medium-last.md), le défi [Pop](./medium-pop.md) et d’autres du même genre.

Commençons par inférer un seul élément du tuple et le reste de la famille :

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

Comment vérifier si l’élément inféré `H` équivaut à faux ? Nous pouvons d’abord construire un type qui représente les types équivalents à faux. Appelons-le `Falsy` :

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

Avec ce type, un simple type conditionnel permet de vérifier si `H` l’étend :

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

Que faire si l’élément équivaut à faux ? Nous cherchons toujours au moins un élément équivalent à vrai. Nous pouvons donc continuer récursivement :

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

Enfin, dès que l’élément n’équivaut pas à faux, il équivaut à vrai. Inutile de poursuivre la récursion, puisque nous savons déjà qu’un tel élément existe. Nous en sortons en renvoyant le type littéral `true` :

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

Le dernier état est le tuple vide. Dans ce cas, l’inférence ne fonctionne pas, ce qui signifie qu’aucun élément n’équivaut à vrai. Nous pouvons renvoyer `false` :

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

Voilà comment nous avons implémenté la fonction `AnyOf` dans le système de types. Pour référence, voici l’implémentation complète :

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## Références

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
