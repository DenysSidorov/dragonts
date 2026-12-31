---
id: 25170
title: Replace First
lang: fr
level: medium
tags: infer array
origin: ghaiklor
---

## Défi

Implémentez le type ReplaceFirst<T, S, R>, qui remplace par R la première occurrence de S dans un tuple T. Si S n’existe pas dans T, le résultat doit être T.

## Solution

Un défi intéressant. Je vous l’explique pas à pas.

Commençons par diviser `T` : nous inférons le premier élément de la liste et le reste, puis vérifions si le premier `extends` ce que nous voulons remplacer, c’est-à-dire `S`. Si l’élément recherché est au début de la liste, nous l’appelons `First` et renvoyons `[First, ...Rest]`.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

Cette solution remplace la première correspondance, mais si l’élément recherché est au milieu ou à la fin ? Il faut alors parcourir récursivement chaque élément. Quand il n’est pas au début, nous passons dans l’autre branche, celle de l’appel récursif, et donnons à `ReplaceFirst` les paramètres `Rest, S, R`, pour vérifier chaque élément jusqu’à trouver la correspondance.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
