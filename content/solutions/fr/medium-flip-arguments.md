---
id: 3196
title: Flip Arguments
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```_.flip``` de lodash.

Le type ```FlipArguments<T>``` exige un type de fonction ```T``` et renvoie un nouveau type de fonction ayant le même type de retour que T, mais des paramètres inversés.

Par exemple :

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## Solution

La solution de ce défi est très directe. Vérifiez si le type `T` est un type de fonction et, si oui, inversez ses arguments.

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

Après avoir capturé les arguments de la fonction dans `P` et son type de retour dans `R`, inversons les arguments et renvoyons la même chose que dans l’expression ci-dessus.

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
