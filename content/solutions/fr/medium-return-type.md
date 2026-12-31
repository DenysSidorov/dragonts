---
id: 2
title: Get Return Type
lang: fr
level: medium
tags: infer built-in
origin: ghaiklor
---

## Défi

Implémentez le générique intégré `ReturnType<T>` sans l’utiliser.

Par exemple

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## Solution

La règle générale pour l’[inférence de types dans les types conditionnels](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) est de l’utiliser quand on ne sait pas quel type doit se trouver à un endroit. C’est exactement le cas ici : nous ne connaissons pas le type de retour de la fonction, mais on nous demande de l’obtenir.

Dans le système de types, notre fonction ressemble à `() => void`. Mais nous ne savons pas ce qui doit remplacer `void`. Mettons donc `infer R` à sa place, ce sera notre première version de la solution :

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

Si notre type `T` est assignable à la fonction, nous inférons son type de retour et le renvoyons ; sinon, nous renvoyons `T` lui-même. Assez direct.

Le problème est que si nous passons une fonction avec des paramètres, elle ne sera pas assignable à notre type `() => infer R`.

Montrons que nous acceptons n’importe quels paramètres, sans nous en soucier, en ajoutant `...args: any[]` :

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
