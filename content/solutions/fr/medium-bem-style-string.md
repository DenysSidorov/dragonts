---
id: 3326
title: BEM Style String
lang: fr
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## Défi

La méthodologie Bloc, Élément, Modificateur (BEM) est une convention de nommage populaire pour les classes CSS.

Par exemple, le composant bloc s’écrit `btn`, un élément qui dépend du bloc s’écrit `btn__price`, et un modificateur qui change le style du bloc s’écrit `btn--big` ou `btn__price--warning`.

Implémentez `BEM<B, E, M>`, qui génère une union de chaînes à partir de ces trois paramètres, où `B` est un littéral de chaîne et `E` et `M` sont des tableaux de chaînes (éventuellement vides).

## Solution

Dans ce défi, il faut construire une chaîne précise selon des règles. Il y en a 3 : bloc, élément et modificateur. Pour simplifier l’aspect général de la solution, je propose de les répartir en trois types distincts.

Commençons par le premier, Block :

```typescript
type Block<B extends string> = any;
```

Celui-ci est assez simple, car il suffit de renvoyer un type littéral de gabarit composé d’un paramètre de type d’entrée :

```typescript
type Block<B extends string> = `${B}`;
```

Le suivant est Element. Ce n’est pas un simple type littéral de gabarit comme Block, car le tableau d’éléments peut être vide. Il faut donc vérifier que le tableau n’est pas vide et, le cas échéant, construire la chaîne. Sachant qu’un tableau vide donne le type `never` quand on y accède par `T[number]`, nous pouvons le vérifier avec un type conditionnel :

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

Si le tableau d’éléments est vide, nous renvoyons un type littéral vide (inutile d’avoir une chaîne avec le préfixe `__`) :

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

Une fois certains que le tableau n’est pas vide, il faut ajouter le préfixe `__` et combiner ces éléments dans un type littéral de gabarit :

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

Nous appliquons la même logique au dernier, Modifier. Si le tableau des modificateurs est vide, nous renvoyons un type littéral vide. Sinon, nous renvoyons le préfixe avec l’union des modificateurs :

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

Il ne reste plus qu’à combiner ces 3 types dans notre type initial :

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

La solution complète, avec les 4 types, ressemble à ceci :

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
