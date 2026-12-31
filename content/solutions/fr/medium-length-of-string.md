---
id: 298
title: Length of String
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Calculez la longueur d’un littéral de chaîne, avec le même comportement que `String#length`.

## Solution

J’ai d’abord essayé une solution triviale : accéder à la propriété `length` via un type indexé. Je me disais que TypeScript était peut-être assez malin pour obtenir la valeur :

```typescript
type LengthOfString<S extends string> = S["length"];
```

Malheureusement non. Le type évalué est `number`, pas le type littéral numérique. Il faut donc penser à autre chose.

Et si nous inférions récursivement le premier caractère et la queue de la chaîne jusqu’à épuisement des caractères ? La récursion elle-même serait notre compteur. Commençons par écrire un type qui infère le premier caractère et la queue de la chaîne :

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

Le paramètre de type `C` reçoit le premier caractère de la chaîne et `T` reçoit la queue. En rappelant le type récursivement avec la queue, nous finirons par arriver au cas où il n’y a plus de caractères :

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

Le problème est que nous ne savons pas où stocker le compteur. Nous pourrions bien sûr ajouter un paramètre de type qui accumule le compte, mais TypeScript n’offre aucun moyen de manipuler des nombres dans le système de types. Ce serait formidable d’ajouter un paramètre de type et d’incrémenter sa valeur.

À la place, nous pouvons faire de ce paramètre de type un tuple de caractères et y ajouter le premier caractère à chaque appel récursif :

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

Nous « convertissons » le type littéral de chaîne en un tuple de ses caractères, stocké dans notre nouveau paramètre de type. Quand il n’y a plus de caractères (le cas de base de la récursion), nous renvoyons simplement la longueur du tuple :

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

En ajoutant un paramètre de type, nous avons cassé les tests, car notre type en exige maintenant deux au lieu d’un. Corrigeons cela en lui donnant par défaut un tuple vide :

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
