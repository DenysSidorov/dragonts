---
id: 2759
title: RequiredByKeys
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez un générique `RequiredByKeys<T,  K>` qui prend deux arguments de type, `T` et `K`.

`K` indique l’ensemble des propriétés de `T` qui doivent devenir obligatoires. Si `K` n’est pas fourni, toutes les propriétés doivent être obligatoires, comme avec le `Required<T>` normal.

Par exemple

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## Solution

Le défi demande de rendre obligatoires toutes les propriétés présentes dans `K`. Commençons donc par extraire ces propriétés.

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

Remarquez l’usage de `-?` dans l’expression ci-dessus. C’est ce qu’on appelle un [modificateur de mapping](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers). Il indique à TypeScript que nous ne voulons du modificateur facultatif `?` sur aucune des propriétés.

Maintenant que nous avons les propriétés **obligatoires**, extrayons celles qui doivent rester intactes. Ce sont les propriétés absentes de `K`.

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Nous avons les deux parties de la solution, fusionnons-les en un seul type.

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
