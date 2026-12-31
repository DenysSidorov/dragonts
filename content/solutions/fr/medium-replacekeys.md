---
id: 1130
title: ReplaceKeys
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez un type ReplaceKeys qui remplace des clés dans les types d’une union ; si un type n’a pas cette clé, ignorez le remplacement. Le type prend trois arguments.

Par exemple :

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## Solution

Nous avons une union d’interfaces ; il faut les parcourir et y remplacer des clés. La distributivité et les types mappés vont nous aider.

Commençons par le fait que les types mappés de TypeScript sont eux aussi distributifs. Nous pouvons donc écrire un type mappé qui parcourt les clés de l’interface tout en se distribuant sur l’union. Mais n’allons pas trop vite, j’explique un peu.

Vous savez déjà qu’on peut écrire un type conditionnel qui accepte une union et en parcourt les éléments. Cela nous a beaucoup aidés dans d’autres défis. Chaque fois que vous écrivez quelque chose comme `U extends any ? U[] : never`, `U` devient en réalité, à chaque itération, un élément de l’union `U` dans la branche vraie.

Il en va de même pour les types mappés. Nous pouvons écrire un type mappé qui parcourt les clés du paramètre de type, et c’est en réalité chaque élément de l’union qui est traité, pas l’union entière.

Commençons donc par le plus simple. Prenons tous les éléments de l’union `U` (grâce à la distributivité), parcourons les clés de chacun et renvoyons une copie.

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

Nous obtenons ainsi une simple copie de ce qui entre par le paramètre de type `U`. Il faut maintenant repérer les clés qui se trouvent dans `T` et `Y`.

Vérifions d’abord si la propriété courante figure dans la liste des clés à mettre à jour (dans le paramètre de type `T`).

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

Si oui, on a demandé de mettre à jour la clé et fourni un type de remplacement. Mais nous ne pouvons pas être sûrs que la clé y figure vraiment. Il faut donc vérifier si la même propriété existe dans les clés de `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

Si les deux conditions sont vraies, nous connaissons la clé et le type de remplacement. Nous renvoyons donc le type indiqué dans `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

En revanche, si la clé à mettre à jour est dans le paramètre de type `T` mais absente de `Y`, il faut renvoyer `never` (selon l’énoncé). Le dernier cas est celui où la clé n’est ni dans `T` ni dans `Y`. Nous ignorons alors le remplacement et gardons le type de l’interface d’origine.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

Les types mappés distributifs ont permis une solution plus lisible. Sans eux, il aurait fallu des types conditionnels pour parcourir `U`, avec les types mappés à l’intérieur de la branche vraie.

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
