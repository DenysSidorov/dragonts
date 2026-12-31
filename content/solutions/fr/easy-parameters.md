---
id: 3312
title: Parameters
lang: fr
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## Défi

Implémentez le générique intégré Parameters<T> sans l’utiliser.

Par exemple :

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## Solution

Ce défi demande d’obtenir une partie des informations d’une fonction, plus précisément ses paramètres. Commençons par déclarer un type qui accepte un type générique `T`, dont nous tirerons les paramètres :

```typescript
type MyParameters<T> = any;
```

Quelle est la bonne façon d’« obtenir un type que nous ne connaissons pas encore » ? L’inférence ! Mais avant de l’utiliser, commençons par un type conditionnel simple qui reconnaît la fonction :

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

Ici, nous vérifions si le type `T` correspond à une fonction avec des arguments et un type de retour quelconques. Nous pouvons maintenant remplacer `any[]` dans la liste des paramètres par l’inférence :

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

Ainsi, le compilateur TypeScript infère la liste des paramètres de la fonction et l’assigne au type `P`. Il ne reste plus qu’à renvoyer le type depuis la branche :

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
