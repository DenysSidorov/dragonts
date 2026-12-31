---
id: 4471
title: Zip
lang: fr
level: medium
tags: tuple
origin: ghaiklor
---

## Défi

Dans ce défi, vous devez implémenter un type `Zip<T, U>` ; T et U doivent être des `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## Solution

Commençons par déclarer le type initial qui servira à implémenter la solution. Le paramètre de type `T` reçoit le premier tuple à assembler et `U` le second :

```typescript
type Zip<T, U> = any;
```

Avant de passer à l’implémentation, voici un exemple de ce que signifie « zip » ici. Si vous avez un tuple `[1, 2]` et un tuple `[true, false]`, il faut combiner leurs premiers éléments dans un nouveau tuple : `[1, true]`. Puis faire de même avec les seconds : `[2, false]`. Enfin, placer ces tuples dans un autre tuple : `[[1, true], [2, false]]`. Voilà ce que fait zip.

Comme vous le voyez, il faut pouvoir obtenir le premier élément d’un tuple. L’inférence le permet ! Prenons le premier tuple `T` et inférons-en l’élément (`TI`) et la queue (`TT`) :

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

Mais il y a un autre tuple que nous n’avons pas pris en compte. Prenons le tuple `U` et faisons de même : inférons l’élément (`UI`) et la queue (`UT`) :

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

Si les deux tuples ont un élément et une queue, nous pouvons les assembler. Pour cela, nous renvoyons un tuple avec `TI` et `UI` :

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

Le problème est que nous ne traitons pas les autres éléments. Nous obtenons un seul tuple, et c’est tout. Pour y remédier, nous pouvons rappeler `Zip` en lui fournissant les queues. N’oubliez pas non plus qu’il faut un tuple de tuples, nous l’entourons donc une fois de plus de crochets :

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

C’est très bien d’assembler la queue récursivement jusqu’à épuisement. Mais le type `Zip` donne au final un tuple de tuples, qui se retrouve dans le nôtre, et ce n’est pas ce que nous voulons. Il faut le déplier : utilisons le type tuple variadique lors de l’appel à `Zip` :

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

Dernière question : que faire quand il n’y a plus de queue ? Au lieu de renvoyer le type `never`, nous pouvons renvoyer un tuple vide. Ainsi, la décomposition n’ajoute rien au tuple.

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
