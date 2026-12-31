---
id: 3062
title: Shift
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```Array.shift```

Par exemple

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## Solution

Encore un défi consacré à la manipulation des tuples. Il faut cette fois séparer l’élément du début du tuple et l’« autre » partie, la queue. Commençons par le type initial :

```typescript
type Shift<T> = any;
```

Pour obtenir le premier élément du tuple et le reste, nous pouvons utiliser l’inférence dans les types conditionnels :

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

Le premier élément s’appelle `_`, car il ne nous intéresse pas. C’est le reste du tuple qui nous intéresse : c’est exactement le tuple sans son premier élément. Nous le renvoyons donc depuis la branche vraie du type conditionnel :

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

Quand le paramètre de type `T` ne correspond pas au motif tête et queue, renvoyons le tuple vide, car il n’y a rien à retirer :

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
