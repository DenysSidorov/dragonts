---
id: 3188
title: Tuple to Nested Object
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

À partir d’un type tuple ```T``` ne contenant que des chaînes et d’un type ```U```, construisez récursivement un objet.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## Solution

Commençons par parcourir le tuple en inférant son contenu.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

Et si `T` est vide ? Dans ce cas, nous renvoyons le type `U` tel quel.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

Comme les clés d’un `object` ne peuvent être que de type `string`, il faut vérifier si `F` est une chaîne.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

Si `F` est de type `string`, nous créons un `object` et parcourons récursivement le reste du tuple. Nous parcourons ainsi tout le tuple en créant des objets imbriqués, jusqu’à la dernière entrée, où nous renvoyons simplement `U` comme type.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
