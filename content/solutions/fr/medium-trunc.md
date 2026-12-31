---
id: 5140
title: Trunc
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```Math.trunc```, qui prend une chaîne ou un nombre et renvoie sa partie entière en supprimant les chiffres après la virgule.

Par exemple :

```typescript
type A = Trunc<12.34> // 12
```

## Solution

Il est facile d’obtenir la partie d’un nombre qui précède le point si ce nombre est une chaîne. Il suffit alors de couper la chaîne au point et de prendre la première partie.

Grâce aux types littéraux de gabarit de TypeScript, c’est facile. Commençons par le type initial à implémenter :

```typescript
type Trunc<T> = any;
```

Nous avons un seul paramètre de type, qui reçoit le nombre. Comme dit plus haut, il sera facile d’obtenir la première partie en coupant la chaîne ; il faut donc convertir le nombre en chaîne :

```typescript
type Trunc<T> = `${T}`;
```

Nous obtenons l’erreur « Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined ». Pour la corriger, ajoutons au paramètre de type `T` une contrainte générique qui limite les entrées aux nombres et aux chaînes :

```typescript
type Trunc<T extends number | string> = `${T}`;
```

Nous avons maintenant notre nombre sous forme de chaîne. Nous pouvons ensuite vérifier avec un type conditionnel si la chaîne contient un point. Si oui, nous inférons ses parties :

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

Cette vérification permet de distinguer les cas où le point existe et ceux où il n’existe pas.

Quand le point existe, nous obtenons la partie qui le précède dans le paramètre de type `R` et pouvons la renvoyer, en ignorant ce qui le suit :

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

Mais que renvoyer s’il n’y a pas de point dans la chaîne ? Il n’y a alors rien à tronquer, nous renvoyons donc le type d’entrée sans modification :

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

Tous les tests passent ainsi au moment où j’écris cette solution !

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
