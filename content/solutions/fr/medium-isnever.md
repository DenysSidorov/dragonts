---
id: 1042
title: IsNever
lang: fr
level: medium
tags: union utils
origin: ghaiklor
---

## Défi

Implémentez un type IsNever qui prend un type `T`. Si le type se résout en `never`, renvoyez `true`, sinon `false`.

Par exemple :

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## Solution

La solution la plus évidente est de vérifier si le type est assignable à `never` à l’aide des types conditionnels. Si nous pouvons assigner le type `T` à `never`, nous renvoyons `true`, sinon `false`.

```typescript
type IsNever<T> = T extends never ? true : false;
```

Malheureusement, le test pour `never` lui-même ne passe pas. Pourquoi ?

`extends` devient distributif quand son côté gauche est un générique auquel on fournit une union. `never` représente une union vide : quand `never` est fourni _à travers un générique_, rien n’est distribué vers le côté droit de `extends`, et le tout se résout en `never`, c’est-à-dire une union vide.

Pour éviter cette distributivité, nous pouvons entourer chaque côté de `extends` de crochets. Ainsi, le côté gauche de `extends` devient un tuple contenant un générique, et non le générique lui-même.

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

Avec ce contournement, cette astuce, cette vraie solution, appelez-la comme vous voulez, le test passe et nous avons implémenté un type générique qui vérifie si le type est `never`.

## Références

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
