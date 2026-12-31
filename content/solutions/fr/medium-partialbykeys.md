---
id: 2757
title: PartialByKeys
lang: fr
level: medium
tags: object-keys union
origin: ghaiklor
---

## Défi

Implémentez un générique `PartialByKeys<T, K>` qui prend deux arguments de type, `T` et `K`.

`K` indique l’ensemble des propriétés de `T` qui doivent devenir facultatives. Si `K` n’est pas fourni, toutes les propriétés doivent être facultatives, comme avec le `Partial<T>` normal.

Par exemple

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## Solution

Bien, divisons le défi en trois parties.

- Extraire toutes les propriétés de `T` présentes dans `K` et les rendre facultatives.
- Extraire toutes les propriétés de `T` absentes de `K` et les garder telles quelles.
- Fusionner les deux types ci-dessus pour obtenir la réponse.

Bien, comment créer un nouveau type en prenant toutes les propriétés de `T` sauf `K` ?

Exactement. Nous pouvons utiliser le type utilitaire `Omit` fourni par TypeScript ou créer notre propre Omit.

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Extrayons maintenant toutes les propriétés de `K` présentes dans `T` et rendons-les facultatives. Nous pouvons le faire avec des [types mappés](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

Plutôt incroyable, non ? Nous avons les deux parties de la solution, fusionnons-les.

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

Notez que cela ne résout pas encore notre problème. En regardant de plus près le type généré, on voit que `PartialByKeys` donne `{...properties} & {...some other properties}`. Pour arriver à la réponse finale, il faut donc fusionner les deux types en un seul.

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
