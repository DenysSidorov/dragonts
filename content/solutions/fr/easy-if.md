---
id: 268
title: If
lang: fr
level: easy
tags: utils
origin: ghaiklor
---

## Défi

Implémentez le type utilitaire `If<C, T, F>`, qui accepte une condition `C`, une valeur `T` pour le cas vrai et une valeur `F` pour le cas faux. `C` doit être `true` ou `false`, tandis que `T` et `F` peuvent être de n’importe quel type.

Par exemple :

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## Solution

Si vous vous demandez quand utiliser les [types conditionnels](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) de TypeScript, c’est quand vous avez besoin d’une instruction « if » sur les types. C’est exactement ce qui est demandé ici.

Si le type de la condition s’évalue en `true`, il faut prendre la branche « true », sinon la branche « false » :

```ts
type If<C, T, F> = C extends true ? T : F;
```

Nous obtenons alors une erreur de compilation, car nous essayons d’assigner `C` au type booléen sans contrainte qui l’indique. Corrigeons cela en ajoutant `extends boolean` au paramètre de type `C` :

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
